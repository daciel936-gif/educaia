from fastapi import APIRouter
from pydantic import BaseModel

from app.core.config import settings

router = APIRouter()


class HealthResponse(BaseModel):
    status: str
    service: str


@router.get("/health", response_model=HealthResponse, tags=["system"])
async def health() -> HealthResponse:
    """Liveness check. Does not expose secrets or database credentials."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
    )


@router.get("/v1", tags=["system"])
async def api_root() -> dict[str, str]:
    return {"name": "EDUCAIA API", "version": "0.1.0", "docs": "/docs"}
