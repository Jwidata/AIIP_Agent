from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import BriefingResponse
from app.services.persistence import list_cases

router = APIRouter(prefix="/api/briefing", tags=["briefing"])


@router.get("", response_model=BriefingResponse)
def briefing(db: Session = Depends(get_db)) -> BriefingResponse:
    cases = list_cases(db)
    return BriefingResponse(
        high_potential_technologies=[case.title for case in cases[:3]] or ["Demo: no real cases yet"],
        weak_evidence_cases=[case.title for case in cases if case.evidence_coverage < 0.6] or ["Demo: no weak-evidence cases yet"],
        cases_requiring_review=[case.title for case in cases if case.human_review_required] or ["Demo: no review queue yet"],
        possible_outreach_targets=["Example Industrial Systems GmbH", "Applied Materials Partner"],
        recent_patent_opportunities=[case.title for case in cases if case.workflow_type == "patent"] or ["Demo: no patent opportunities yet"],
        market_signals=["Demo signal: evidence APIs are not yet connected to live market databases."],
    )
