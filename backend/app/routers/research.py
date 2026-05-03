from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import CaseDetailResponse, ResearchEvaluateRequest
from app.services.evaluation_service import evaluate_research
from app.services.persistence import get_case, to_case_detail

router = APIRouter(prefix="/api/research", tags=["research"])


@router.post("/evaluate", response_model=CaseDetailResponse)
def research_evaluate(request: ResearchEvaluateRequest, db: Session = Depends(get_db)) -> CaseDetailResponse:
    return CaseDetailResponse.model_validate(evaluate_research(db, request))


@router.get("/{case_id}", response_model=CaseDetailResponse)
def research_case(case_id: int, db: Session = Depends(get_db)) -> CaseDetailResponse:
    case = get_case(db, case_id)
    if case is None or case.workflow_type != "research":
        raise HTTPException(status_code=404, detail="Research case not found")
    return to_case_detail(case)
