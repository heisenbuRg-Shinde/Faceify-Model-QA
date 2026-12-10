
"""Service for validating and storing uploaded model files."""

import uuid
from pathlib import Path

import onnx
import onnxruntime as ort
from fastapi import HTTPException, UploadFile, status


PROJECT_ROOT = Path(__file__).resolve().parents[3]
MODEL_STORAGE_DIRECTORY = PROJECT_ROOT / "storage" / "models"

MAX_FILE_SIZE = 500 * 1024 * 1024

SUPPORTED_EXTENSIONS = {".onnx", ".pt", ".pth"}


class ModelUploadService:
    """Validate and store model artifacts."""

    @staticmethod
    def validate_onnx_model(file_path: Path) -> None:
        """Validate ONNX model structure."""
        try:
            model = onnx.load(str(file_path))
            onnx.checker.check_model(model, full_check=True)

        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid ONNX model: {str(exc)}",
            ) from exc

    @staticmethod
    def validate_onnx_runtime(file_path: Path) -> None:
        """Verify that ONNX Runtime can load the model on CPU."""
        try:
            session = ort.InferenceSession(
                str(file_path),
                providers=["CPUExecutionProvider"],
            )

            if not session.get_inputs() or not session.get_outputs():
                raise ValueError("Model has no input or output tensors.")

        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"ONNX Runtime could not load this model: {str(exc)}",
            ) from exc

    @staticmethod
    async def save_model_file(file: UploadFile) -> tuple[str, int]:
        original_name = Path(file.filename or "").name
        extension = Path(original_name).suffix.lower()

        if not original_name or extension not in SUPPORTED_EXTENSIONS:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Unsupported model format. Supported formats: .onnx, .pt, .pth",
            )

        MODEL_STORAGE_DIRECTORY.mkdir(parents=True, exist_ok=True)

        stored_name = f"{uuid.uuid4().hex}{extension}"
        destination = MODEL_STORAGE_DIRECTORY / stored_name

        total_size = 0

        try:
            with destination.open("wb") as output:
                while chunk := await file.read(1024 * 1024):
                    total_size += len(chunk)

                    if total_size > MAX_FILE_SIZE:
                        raise HTTPException(
                            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                            detail="Model file exceeds the 500 MB upload limit.",
                        )

                    output.write(chunk)

            if total_size == 0:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Uploaded model file is empty.",
                )

            if extension == ".onnx":
                ModelUploadService.validate_onnx_model(destination)
                ModelUploadService.validate_onnx_runtime(destination)

            return stored_name, total_size

        except Exception:
            destination.unlink(missing_ok=True)
            raise

        finally:
            await file.close()
