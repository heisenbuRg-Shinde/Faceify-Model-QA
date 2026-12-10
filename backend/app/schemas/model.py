
"""Pydantic schemas for model registry operations."""

from datetime import datetime
from pydantic import BaseModel, Field


class ModelCreate(BaseModel):
    """Schema for registering a model."""

    name: str = Field(..., min_length=1, max_length=120)
    version: str = Field(..., min_length=1, max_length=50)
    description: str = Field(default="", max_length=1000)
    task: str = Field(default="image_classification")
    format: str = Field(..., description="Model format, e.g. pytorch or onnx")
    file_name: str = Field(..., min_length=1, max_length=255)
    file_size_bytes: int = Field(..., gt=0)
    storage_key: str | None = Field(
        default=None,
        description="Internal filename used to locate the stored model artifact",
    )


class ModelResponse(BaseModel):
    """Schema for a registered model."""

    id: str
    name: str
    version: str
    description: str
    task: str
    format: str
    file_name: str
    file_size_bytes: int
    storage_key: str | None = None
    created_at: datetime


class ModelListResponse(BaseModel):
    """Schema for listing registered models."""

    total: int
    models: list[ModelResponse]
