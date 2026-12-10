
"""Model registry, upload, and inference API routes."""

import asyncio
import shutil
import tempfile
import time
import tracemalloc
from pathlib import Path

import numpy as np
import onnxruntime as ort

from fastapi import (
    APIRouter,
    File,
    Form,
    HTTPException,
    Query,
    UploadFile,
    status,
)
from PIL import Image, UnidentifiedImageError

from app.schemas.model import (
    ModelCreate,
    ModelListResponse,
    ModelResponse,
)
from app.schemas.inference import InferenceResponse
from app.services.model_registry_service import ModelRegistryService
from app.services.model_upload_service import ModelUploadService
from app.services.model_inference_service import ModelInferenceService
from app.services.model_compression_service import (
    COMPRESSED_MODEL_DIRECTORY,
    MODEL_STORAGE_DIRECTORY,
    ModelCompressionService,
)

router = APIRouter(prefix="/models", tags=["models"])

MAX_IMAGE_SIZE = 20 * 1024 * 1024


@router.post(
    "",
    response_model=ModelResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register model metadata",
)
def register_model(model_data: ModelCreate) -> ModelResponse:
    return ModelRegistryService.register_model(model_data)


@router.get(
    "",
    response_model=ModelListResponse,
    summary="List registered models",
)
def list_models() -> ModelListResponse:
    models = ModelRegistryService.list_models()
    return ModelListResponse(total=len(models), models=models)


@router.post(
    "/upload",
    response_model=ModelResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Upload and register a model",
)
async def upload_model(
    name: str = Form(...),
    version: str = Form(...),
    description: str = Form(""),
    task: str = Form("image_classification"),
    file: UploadFile = File(...),
) -> ModelResponse:
    stored_name, file_size = await ModelUploadService.save_model_file(file)

    model_data = ModelCreate(
        name=name,
        version=version,
        description=description,
        task=task,
        format=stored_name.rsplit(".", 1)[-1],
        file_name=file.filename or stored_name,
        file_size_bytes=file_size,
        storage_key=stored_name,
    )

    return ModelRegistryService.register_model(model_data)


@router.post(
    "/{model_id}/predict",
    response_model=InferenceResponse,
    summary="Run image classification inference",
)
async def predict(
    model_id: str,
    file: UploadFile = File(...),
    top_k: int = Query(default=5, ge=1, le=1000),
) -> InferenceResponse:
    model = ModelRegistryService.get_model(model_id)

    if model is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Model not found",
        )

    if model.format.lower() != "onnx" or not model.storage_key:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This model does not have a supported ONNX artifact.",
        )

    temporary_path = None
    total_size = 0

    try:
        with tempfile.NamedTemporaryFile(
            suffix=".image",
            delete=False,
        ) as temporary_file:
            temporary_path = Path(temporary_file.name)

            while chunk := await file.read(1024 * 1024):
                total_size += len(chunk)

                if total_size > MAX_IMAGE_SIZE:
                    raise HTTPException(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        detail="Image exceeds the 20 MB upload limit.",
                    )

                temporary_file.write(chunk)

        if total_size == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded image is empty.",
            )

        try:
            with Image.open(temporary_path) as image:
                image.verify()
        except (UnidentifiedImageError, OSError) as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded file is not a valid image.",
            ) from exc

        result = await asyncio.to_thread(
            ModelInferenceService.predict,
            model.storage_key,
            temporary_path,
            top_k,
        )

        return InferenceResponse(
            model_id=model.id,
            model_name=model.name,
            model_version=model.version,
            model_storage_key=result["model_storage_key"],
            input_name=result["input_name"],
            input_shape=result["input_shape"],
            output_name=result["output_name"],
            predictions=result["predictions"],
        )

    finally:
        await file.close()

        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


@router.get(
    "/{model_id}",
    response_model=ModelResponse,
    summary="Get model details",
)
def get_model(model_id: str) -> ModelResponse:
    model = ModelRegistryService.get_model(model_id)

    if model is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Model not found",
        )

    return model


@router.post(
    "/{model_id}/compress",
    response_model=ModelResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Compress an ONNX model using static INT8 quantization",
)
async def compress_model(model_id: str) -> ModelResponse:
    model = ModelRegistryService.get_model(model_id)
    if model is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Model not found",
        )

    # Use synthetic normalized calibration tensors when no calibration dataset is provided
    calibration_images = [
        np.random.randn(1, 3, 224, 224).astype(np.float32) for _ in range(4)
    ]

    result = await asyncio.to_thread(
        ModelCompressionService.compress_onnx_model,
        model.storage_key,
        calibration_images,
    )

    compressed_file = result["compressed_file"]
    compressed_src = COMPRESSED_MODEL_DIRECTORY / compressed_file
    compressed_dst = MODEL_STORAGE_DIRECTORY / compressed_file
    MODEL_STORAGE_DIRECTORY.mkdir(parents=True, exist_ok=True)
    shutil.copy2(compressed_src, compressed_dst)

    compressed_data = ModelCreate(
        name=f"{model.name}-int8",
        version=model.version,
        description=f"INT8 QDQ quantized from {model.name} ({model.id})",
        task=model.task,
        format="onnx",
        file_name=compressed_file,
        file_size_bytes=result["compressed_size_bytes"],
        storage_key=compressed_file,
    )

    return ModelRegistryService.register_model(compressed_data)


@router.post(
    "/benchmark",
    summary="Benchmark baseline and compressed ONNX models for real KPIs",
)
async def benchmark_models(
    baseline_id: str = Query(...),
    compressed_id: str = Query(...),
    runs: int = Query(10, ge=3, le=50),
) -> dict:
    baseline = ModelRegistryService.get_model(baseline_id)
    compressed = ModelRegistryService.get_model(compressed_id)

    if baseline is None or compressed is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Baseline or compressed model not found.",
        )

    def _run_benchmark() -> dict:
        base_path = MODEL_STORAGE_DIRECTORY / baseline.storage_key
        comp_path = MODEL_STORAGE_DIRECTORY / compressed.storage_key

        if not base_path.exists() or not comp_path.exists():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="One or both models do not have an ONNX artifact on disk.",
            )

        base_sess = ort.InferenceSession(str(base_path), providers=["CPUExecutionProvider"])
        comp_sess = ort.InferenceSession(str(comp_path), providers=["CPUExecutionProvider"])

        base_input = base_sess.get_inputs()[0].name
        comp_input = comp_sess.get_inputs()[0].name

        test_inputs = [
            np.random.randn(1, 3, 224, 224).astype(np.float32) for _ in range(runs)
        ]

        # Warmup
        base_sess.run(None, {base_input: test_inputs[0]})
        comp_sess.run(None, {comp_input: test_inputs[0]})

        base_latencies: list[float] = []
        comp_latencies: list[float] = []
        top1_matches = 0
        cosine_sims: list[float] = []

        tracemalloc.start()
        for x in test_inputs:
            t0 = time.perf_counter()
            base_out = base_sess.run(None, {base_input: x})[0].flatten()
            base_latencies.append((time.perf_counter() - t0) * 1000.0)

            t1 = time.perf_counter()
            comp_out = comp_sess.run(None, {comp_input: x})[0].flatten()
            comp_latencies.append((time.perf_counter() - t1) * 1000.0)

            if int(np.argmax(base_out)) == int(np.argmax(comp_out)):
                top1_matches += 1

            denom = float(np.linalg.norm(base_out) * np.linalg.norm(comp_out))
            if denom > 0:
                cosine_sims.append(float(np.dot(base_out, comp_out) / denom))

        _, peak_bytes = tracemalloc.get_traced_memory()
        tracemalloc.stop()

        base_mean = float(np.mean(base_latencies))
        comp_mean = float(np.mean(comp_latencies))
        base_size_mb = baseline.file_size_bytes / (1024 * 1024)
        comp_size_mb = compressed.file_size_bytes / (1024 * 1024)

        return {
            "runs": runs,
            "baseline": {
                "id": baseline.id,
                "name": baseline.name,
                "latency_ms": round(base_mean, 2),
                "p95_latency_ms": round(float(np.percentile(base_latencies, 95)), 2),
                "throughput_ips": round(1000.0 / base_mean, 2) if base_mean > 0 else 0.0,
                "model_size_mb": round(base_size_mb, 2),
            },
            "compressed": {
                "id": compressed.id,
                "name": compressed.name,
                "latency_ms": round(comp_mean, 2),
                "p95_latency_ms": round(float(np.percentile(comp_latencies, 95)), 2),
                "throughput_ips": round(1000.0 / comp_mean, 2) if comp_mean > 0 else 0.0,
                "model_size_mb": round(comp_size_mb, 2),
            },
            "comparison": {
                "speedup": round(base_mean / comp_mean, 2) if comp_mean > 0 else 0.0,
                "size_reduction_pct": round(
                    ((base_size_mb - comp_size_mb) / base_size_mb) * 100.0, 2
                )
                if base_size_mb > 0
                else 0.0,
                "top1_agreement_pct": round((top1_matches / runs) * 100.0, 1),
                "cosine_similarity_pct": round(float(np.mean(cosine_sims)) * 100.0, 2)
                if cosine_sims
                else 0.0,
                "peak_traced_memory_mb": round(peak_bytes / (1024 * 1024), 2),
            },
        }

    return await asyncio.to_thread(_run_benchmark)
