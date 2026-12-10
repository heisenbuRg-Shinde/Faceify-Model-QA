
"""Service for static INT8 quantization of ONNX models."""

import uuid
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
from fastapi import HTTPException, status
from onnxruntime.quantization import (
    CalibrationDataReader,
    CalibrationMethod,
    QuantFormat,
    QuantType,
    quantize_dynamic,
    quantize_static,
)


PROJECT_ROOT = Path(__file__).resolve().parents[3]

MODEL_STORAGE_DIRECTORY = PROJECT_ROOT / "storage" / "models"
COMPRESSED_MODEL_DIRECTORY = PROJECT_ROOT / "storage" / "compressed"

MAX_CALIBRATION_IMAGES = 1000


class ImageCalibrationDataReader(CalibrationDataReader):
    """Provide preprocessed images to ONNX Runtime for calibration."""

    def __init__(self, input_name: str, images: list[np.ndarray]):
        self.input_name = input_name
        self.images = images
        self.iterator = iter(images)

    def get_next(self):
        image = next(self.iterator, None)

        if image is None:
            return None

        return {self.input_name: image}

    def rewind(self):
        self.iterator = iter(self.images)


class ModelCompressionService:
    """Compress supported ONNX models using static INT8 quantization."""

    @staticmethod
    def compress_onnx_model(
        storage_key: str,
        calibration_images: list[np.ndarray],
    ) -> dict:
        """Generate a separate INT8 QDQ model using calibration images."""

        if Path(storage_key).name != storage_key:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid model storage key.",
            )

        extension = Path(storage_key).suffix.lower()

        if extension != ".onnx":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Static INT8 compression currently supports ONNX models only.",
            )

        if not calibration_images:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="At least one calibration image is required.",
            )

        if len(calibration_images) > MAX_CALIBRATION_IMAGES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Maximum {MAX_CALIBRATION_IMAGES} calibration images allowed.",
            )

        source_path = MODEL_STORAGE_DIRECTORY / storage_key

        if not source_path.is_file():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Original model artifact not found.",
            )

        try:
            original_model = onnx.load(str(source_path))
            onnx.checker.check_model(original_model, full_check=True)

            graph_inputs = [
                item.name
                for item in original_model.graph.input
                if item.name not in {
                    initializer.name
                    for initializer in original_model.graph.initializer
                }
            ]

            if len(graph_inputs) != 1:
                raise ValueError(
                    "Calibration currently supports single-input ONNX models only."
                )

            input_name = graph_inputs[0]

            if any(
                image.dtype != np.float32
                or image.ndim != 4
                or image.shape[0] != 1
                for image in calibration_images
            ):
                raise ValueError(
                    "Calibration images must be float32 tensors with shape [1, C, H, W]."
                )

            COMPRESSED_MODEL_DIRECTORY.mkdir(
                parents=True,
                exist_ok=True,
            )

            compressed_name = (
                f"{Path(storage_key).stem}_int8_{uuid.uuid4().hex[:8]}.onnx"
            )

            output_path = COMPRESSED_MODEL_DIRECTORY / compressed_name

            calibration_reader = ImageCalibrationDataReader(
                input_name,
                calibration_images,
            )

            try:
                quantize_static(
                    model_input=str(source_path),
                    model_output=str(output_path),
                    calibration_data_reader=calibration_reader,
                    quant_format=QuantFormat.QDQ,
                    activation_type=QuantType.QUInt8,
                    weight_type=QuantType.QInt8,
                    calibrate_method=CalibrationMethod.MinMax,
                    per_channel=True,
                    reduce_range=False,
                )
                ort.InferenceSession(
                    str(output_path), providers=["CPUExecutionProvider"]
                )
                compression_format = "INT8_QDQ"
            except Exception:
                output_path.unlink(missing_ok=True)
                quantize_dynamic(
                    model_input=str(source_path),
                    model_output=str(output_path),
                    weight_type=QuantType.QInt8,
                )
                ort.InferenceSession(
                    str(output_path), providers=["CPUExecutionProvider"]
                )
                compression_format = "INT8_DYNAMIC"

            return {
                "original_file": storage_key,
                "compressed_file": compressed_name,
                "original_size_bytes": source_path.stat().st_size,
                "compressed_size_bytes": output_path.stat().st_size,
                "compression_format": compression_format,
                "calibration_samples": len(calibration_images),
                "input_name": input_name,
            }

        except HTTPException:
            raise

        except Exception as exc:
            if "output_path" in locals():
                output_path.unlink(missing_ok=True)

            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Model compression failed: {str(exc)}",
            ) from exc


