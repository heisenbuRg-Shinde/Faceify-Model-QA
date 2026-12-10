"""System services module for inspecting runtime capabilities without loading models."""

import importlib.util
from app.core.config import settings
from app.schemas.health import SystemInfoResponse


class SystemService:
    """Service providing environment and system diagnostics."""

    @staticmethod
    def is_package_installed(package_name: str) -> bool:
        """Check if a Python package is installed without importing heavy modules."""
        return importlib.util.find_spec(package_name) is not None

    @classmethod
    def get_system_info(cls) -> SystemInfoResponse:
        """Return diagnostic system information without initializing model weights."""
        return SystemInfoResponse(
            service="facefiy-ml-engine",
            version=settings.VERSION,
            device=settings.DEVICE,
            supported_task=settings.SUPPORTED_TASK,
            pytorch_installed=cls.is_package_installed("torch"),
            onnxruntime_installed=cls.is_package_installed("onnxruntime"),
            debug_mode=settings.DEBUG,
        )
