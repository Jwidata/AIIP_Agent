from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import CaseDetailResponse, PatentEvaluateRequest
from app.services.evaluation_service import evaluate_patent
from app.services.persistence import get_case, to_case_detail

router = APIRouter(prefix="/api/patents", tags=["patents"])


@router.post("/evaluate", response_model=CaseDetailResponse)
def patent_evaluate(request: PatentEvaluateRequest, db: Session = Depends(get_db)) -> CaseDetailResponse:
    return CaseDetailResponse.model_validate(evaluate_patent(db, request))


@router.get("/{case_id}", response_model=CaseDetailResponse)
def patent_case(case_id: int, db: Session = Depends(get_db)) -> CaseDetailResponse:
    case = get_case(db, case_id)
    if case is None or case.workflow_type != "patent":
        raise HTTPException(status_code=404, detail="Patent case not found")
    return to_case_detail(case)
