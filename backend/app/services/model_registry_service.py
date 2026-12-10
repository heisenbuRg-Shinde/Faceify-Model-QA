
"""Service for managing registered model metadata."""

import json
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from app.schemas.model import ModelCreate, ModelResponse


DATA_DIRECTORY = Path(__file__).resolve().parents[2] / "data"
DATA_FILE = DATA_DIRECTORY / "models.json"


class ModelRegistryService:
    """Manage model metadata using local JSON storage."""

    @staticmethod
    def _read_models() -> list[dict]:
        DATA_DIRECTORY.mkdir(parents=True, exist_ok=True)

        if not DATA_FILE.exists():
            DATA_FILE.write_text("[]", encoding="utf-8")

        return json.loads(DATA_FILE.read_text(encoding="utf-8"))

    @staticmethod
    def _write_models(models: list[dict]) -> None:
        DATA_DIRECTORY.mkdir(parents=True, exist_ok=True)
        DATA_FILE.write_text(
            json.dumps(models, indent=2),
            encoding="utf-8",
        )

    @classmethod
    def register_model(cls, model_data: ModelCreate) -> ModelResponse:
        models = cls._read_models()

        model = ModelResponse(
            id=str(uuid4()),
            name=model_data.name,
            version=model_data.version,
            description=model_data.description,
            task=model_data.task,
            format=model_data.format,
            file_name=model_data.file_name,
            file_size_bytes=model_data.file_size_bytes,
            storage_key=model_data.storage_key,
            created_at=datetime.now(timezone.utc),
        )

        models.append(model.model_dump(mode="json"))
        cls._write_models(models)

        return model

    @classmethod
    def list_models(cls) -> list[ModelResponse]:
        return [
            ModelResponse(**model)
            for model in cls._read_models()
        ]

    @classmethod
    def get_model(cls, model_id: str) -> ModelResponse | None:
        for model in cls._read_models():
            if model["id"] == model_id:
                return ModelResponse(**model)

        return None
