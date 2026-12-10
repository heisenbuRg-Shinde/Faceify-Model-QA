"""Automated tests for health and system information endpoints."""

import pytest
from httpx import ASGITransport, AsyncClient
from app.main import app


@pytest.mark.asyncio
async def test_root_health_endpoint() -> None:
    """Test GET /health returns HTTP 200 with expected response payload."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/health")

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "facefiy-ml-engine"
    assert data["version"] == "1.0.0"


@pytest.mark.asyncio
async def test_api_v1_health_endpoint() -> None:
    """Test GET /api/v1/health returns HTTP 200."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/health")

    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "facefiy-ml-engine"


@pytest.mark.asyncio
async def test_system_info_endpoint() -> None:
    """Test GET /api/v1/system/info returns HTTP 200 and device CPU."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/system/info")

    assert response.status_code == 200
    data = response.json()
    assert data["service"] == "facefiy-ml-engine"
    assert data["version"] == "1.0.0"
    assert data["device"] == "cpu"
    assert data["supported_task"] == "image_classification"
    assert isinstance(data["pytorch_installed"], bool)
    assert isinstance(data["onnxruntime_installed"], bool)
    assert isinstance(data["debug_mode"], bool)


@pytest.mark.asyncio
async def test_application_initialization() -> None:
    """Test FastAPI application title and route configuration."""
    assert app.title == "Facefiy ML Engine"
    assert app.version == "1.0.0"
