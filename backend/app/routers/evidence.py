from fastapi import APIRouter

from app.evidence.status import get_evidence_status

router = APIRouter(prefix="/api/evidence", tags=["evidence"])


@router.get("/status")
def evidence_status() -> dict[str, list[dict]]:
    return {"sources": get_evidence_status()}
