"""Pydantic schemas for health and system information."""

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Schema for root health check response."""

    status: str = Field(default="healthy", description="Service health status")
    service: str = Field(default="facefiy-ml-engine", description="Service identifier")
    version: str = Field(default="1.0.0", description="Backend service version")


class SystemInfoResponse(BaseModel):
    """Schema for system information response."""

    service: str = Field(..., description="Service identifier")
    version: str = Field(..., description="Backend service version")
    device: str = Field(..., description="Configured execution device (e.g., cpu)")
    supported_task: str = Field(..., description="Supported ML task (e.g., image_classification)")
    pytorch_installed: bool = Field(..., description="Whether PyTorch is installed")
    onnxruntime_installed: bool = Field(..., description="Whether ONNX Runtime is installed")
    debug_mode: bool = Field(..., description="Whether debug mode is enabled")
