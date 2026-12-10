"""Health and system info API route handlers."""

from fastapi import APIRouter, status
from app.core.config import settings
from app.schemas.health import HealthResponse, SystemInfoResponse
from app.services.system_service import SystemService

router = APIRouter(tags=["health"])


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Root service health check",
)
def get_health() -> HealthResponse:
    """Return health status of the Facefiy ML Engine."""
    return HealthResponse(
        status="healthy",
        service="facefiy-ml-engine",
        version=settings.VERSION,
    )


@router.get(
    "/system/info",
    response_model=SystemInfoResponse,
    status_code=status.HTTP_200_OK,
    summary="Backend system and runtime info",
)
def get_system_info() -> SystemInfoResponse:
    """Return backend capabilities, execution device, and runtime availability."""
    return SystemService.get_system_info()
