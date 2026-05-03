from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import AssessmentCaseSummary, CaseDetailResponse, ReviewStatePatch
from app.services.persistence import get_case, list_cases, to_case_detail, to_case_summary, update_review_state

router = APIRouter(prefix="/api/cases", tags=["cases"])


@router.get("", response_model=list[AssessmentCaseSummary])
def cases(db: Session = Depends(get_db)) -> list[AssessmentCaseSummary]:
    return [AssessmentCaseSummary.model_validate(to_case_summary(case)) for case in list_cases(db)]


@router.get("/{case_id}", response_model=CaseDetailResponse)
def case_detail(case_id: int, db: Session = Depends(get_db)) -> CaseDetailResponse:
    case = get_case(db, case_id)
    if case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    return to_case_detail(case)


@router.patch("/{case_id}/review-state", response_model=CaseDetailResponse)
def patch_review_state(case_id: int, payload: ReviewStatePatch, db: Session = Depends(get_db)) -> CaseDetailResponse:
    case = get_case(db, case_id)
    if case is None:
        raise HTTPException(status_code=404, detail="Case not found")
    case = update_review_state(db, case, payload.state, payload.owner, payload.notes)
    case = get_case(db, case.id)
    return to_case_detail(case)
