
"""Pydantic schemas for model inference."""

from pydantic import BaseModel, Field


class PredictionItem(BaseModel):
    """Individual classification prediction."""

    class_index: int
    score: float


class InferenceResponse(BaseModel):
    """Response returned after model inference."""

    model_id: str
    model_name: str
    model_version: str
    model_storage_key: str
    input_name: str
    input_shape: list[int]
    output_name: str
    predictions: list[PredictionItem]
