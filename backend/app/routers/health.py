from fastapi import APIRouter

from app.config import get_settings
from app.evidence.status import get_evidence_status
from app.schemas import StatusResponse

router = APIRouter()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/api/status", response_model=StatusResponse)
def api_status() -> StatusResponse:
    settings = get_settings()
    return StatusResponse(
        backend_status="ok",
        openai_configured=bool(settings.openai_api_key),
        database_status="connected",
        organization_name=settings.organization_name,
        configured_sources=get_evidence_status(),
    )
