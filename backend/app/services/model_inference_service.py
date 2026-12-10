
"""Service for running image classification inference using ONNX Runtime."""

from pathlib import Path
from functools import lru_cache

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps


PROJECT_ROOT = Path(__file__).resolve().parents[3]
MODEL_STORAGE_DIRECTORY = PROJECT_ROOT / "storage" / "models"

INPUT_SIZE = 224
RESIZE_SIZE = 256

MEAN = np.array(
    [123.675, 116.28, 103.53],
    dtype=np.float32,
).reshape(1, 3, 1, 1)

STD = np.array(
    [58.395, 57.12, 57.375],
    dtype=np.float32,
).reshape(1, 3, 1, 1)


class ModelInferenceService:
    """Execute image classification using registered ONNX models."""

    @staticmethod
    @lru_cache(maxsize=4)
    def _get_session(storage_key: str) -> ort.InferenceSession:
        """Load and cache an ONNX Runtime session."""

        if Path(storage_key).name != storage_key:
            raise ValueError("Invalid model storage key.")

        model_path = MODEL_STORAGE_DIRECTORY / storage_key

        if not model_path.is_file() or model_path.suffix.lower() != ".onnx":
            raise FileNotFoundError("ONNX model artifact not found.")

        return ort.InferenceSession(
            str(model_path),
            providers=["CPUExecutionProvider"],
        )

    @staticmethod
    def preprocess_image(image_path: Path) -> np.ndarray:
        """Preprocess an image using the ResNet-18 model specifications."""

        with Image.open(image_path) as image:
            image = ImageOps.exif_transpose(image).convert("RGB")

            width, height = image.size

            if width == 0 or height == 0:
                raise ValueError("Invalid image dimensions.")

            scale = RESIZE_SIZE / min(width, height)

            new_width = round(width * scale)
            new_height = round(height * scale)

            image = image.resize(
                (new_width, new_height),
                Image.Resampling.BILINEAR,
            )

            left = (new_width - INPUT_SIZE) // 2
            top = (new_height - INPUT_SIZE) // 2

            image = image.crop(
                (
                    left,
                    top,
                    left + INPUT_SIZE,
                    top + INPUT_SIZE,
                )
            )

            array = np.asarray(image, dtype=np.float32)

        array = np.transpose(array, (2, 0, 1))
        array = np.expand_dims(array, axis=0)

        array = (array - MEAN) / STD

        return np.ascontiguousarray(array, dtype=np.float32)

    @classmethod
    def predict(
        cls,
        storage_key: str,
        image_path: Path,
        top_k: int = 5,
    ) -> dict:
        """Run inference and return the top classification scores."""

        if not 1 <= top_k <= 1000:
            raise ValueError("top_k must be between 1 and 1000.")

        session = cls._get_session(storage_key)

        input_info = session.get_inputs()[0]
        output_info = session.get_outputs()[0]

        input_tensor = cls.preprocess_image(image_path)

        outputs = session.run(
            [output_info.name],
            {input_info.name: input_tensor},
        )

        logits = np.asarray(outputs[0], dtype=np.float32)[0]

        if logits.ndim != 1 or logits.size == 0:
            raise ValueError("Unexpected model output dimensions.")

        # Convert logits into normalized class probabilities.
        shifted = logits - np.max(logits)
        probabilities = np.exp(shifted)
        probabilities /= np.sum(probabilities)

        indices = np.argsort(probabilities)[-top_k:][::-1]

        predictions = [
            {
                "class_index": int(index),
                "score": float(probabilities[index]),
            }
            for index in indices
        ]

        return {
            "model_storage_key": storage_key,
            "input_name": input_info.name,
            "input_shape": list(input_tensor.shape),
            "output_name": output_info.name,
            "predictions": predictions,
        }
