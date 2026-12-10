"""Main FastAPI application entrypoint."""

from contextlib import asynccontextmanager
from typing import AsyncGenerator
from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api import api_router
from app.core.config import settings
from app.core.logging import logger, setup_logging
from app.schemas.health import HealthResponse


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Application startup and shutdown lifespan management."""
    setup_logging()
    logger.info("Starting %s v%s on device '%s'...", settings.PROJECT_NAME, settings.VERSION, settings.DEVICE)
    logger.info("Allowed CORS origins: %s", settings.ALLOWED_ORIGINS)
    yield
    logger.info("Shutting down %s...", settings.PROJECT_NAME)


def create_application() -> FastAPI:
    """FastAPI application factory."""
    application = FastAPI(
        title=settings.PROJECT_NAME,
        version=settings.VERSION,
        description="Model-agnostic AI model compression and quality assurance engine.",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url=f"{settings.API_V1_PREFIX}/openapi.json",
        lifespan=lifespan,
    )

    # CORS configuration
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.ALLOWED_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Root /health endpoint per requirement GET /health
    @application.get(
        "/health",
        response_model=HealthResponse,
        status_code=status.HTTP_200_OK,
        tags=["health"],
        summary="Root health check",
    )
    def root_health() -> HealthResponse:
        return HealthResponse(
            status="healthy",
            service="facefiy-ml-engine",
            version=settings.VERSION,
        )

    # Mount API routes at /api/v1 prefix
    application.include_router(api_router, prefix=settings.API_V1_PREFIX)

    return application


app = create_application()
