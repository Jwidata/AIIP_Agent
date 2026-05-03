from __future__ import annotations

from typing import Any

from sqlalchemy.orm import Session, joinedload

from app import models
from app.schemas import AnalysisPayload, CaseDetailResponse
from app.utils.json_utils import safe_json_dumps, safe_json_loads


def save_case(
    db: Session,
    workflow_type: str,
    title: str,
    source_input: dict[str, Any],
    analysis: AnalysisPayload,
    raw_ai_output: str,
    ai_status: str,
    evidence_items: list[dict[str, Any]],
) -> models.AssessmentCase:
    case = models.AssessmentCase(
        workflow_type=workflow_type,
        title=title,
        source_input=safe_json_dumps(source_input),
        decision=analysis.decision_recommendation,
        confidence=analysis.confidence,
        evidence_coverage=analysis.evidence_coverage,
        human_review_required=analysis.human_review_required,
        ai_status=ai_status,
    )
    db.add(case)
    db.flush()

    if workflow_type == "research":
        db.add(models.ResearchInput(case_id=case.id, **source_input))
    else:
        db.add(models.PatentInput(case_id=case.id, **source_input))

    result = models.AnalysisResult(
        case_id=case.id,
        executive_summary=analysis.executive_summary,
        structured_output=safe_json_dumps(analysis.model_dump()),
        raw_ai_output=raw_ai_output,
        source_provenance=safe_json_dumps(analysis.source_provenance),
        missing_evidence=safe_json_dumps(analysis.missing_evidence),
    )
    db.add(result)
    db.flush()

    for item in analysis.kpis:
        db.add(models.KPI(analysis_result_id=result.id, **item.model_dump()))
    for item in evidence_items:
        db.add(models.EvidenceItem(analysis_result_id=result.id, **item))
    for item in analysis.backward_citations + analysis.forward_citations:
        db.add(models.CitationItem(analysis_result_id=result.id, **item.model_dump()))
    for item in analysis.next_actions:
        db.add(models.RecommendedAction(analysis_result_id=result.id, **item.model_dump()))

    db.add(models.ReviewState(case_id=case.id, state="pending_review", owner="TTO analyst"))
    db.add(models.AuditEvent(case_id=case.id, event_type="case_created", event_detail=f"Created {workflow_type} case"))
    db.commit()
    db.refresh(case)
    return case


def list_cases(db: Session) -> list[models.AssessmentCase]:
    return db.query(models.AssessmentCase).options(joinedload(models.AssessmentCase.review_state)).order_by(models.AssessmentCase.created_at.desc()).all()


def get_case(db: Session, case_id: int) -> models.AssessmentCase | None:
    return (
        db.query(models.AssessmentCase)
        .options(
            joinedload(models.AssessmentCase.analysis_result).joinedload(models.AnalysisResult.kpis),
            joinedload(models.AssessmentCase.analysis_result).joinedload(models.AnalysisResult.evidence_items),
            joinedload(models.AssessmentCase.analysis_result).joinedload(models.AnalysisResult.citation_items),
            joinedload(models.AssessmentCase.audit_events),
            joinedload(models.AssessmentCase.review_state),
        )
        .filter(models.AssessmentCase.id == case_id)
        .first()
    )


def to_case_summary(case: models.AssessmentCase) -> dict[str, Any]:
    return {
        "id": case.id,
        "workflow_type": case.workflow_type,
        "title": case.title,
        "decision": case.decision,
        "confidence": case.confidence,
        "evidence_coverage": case.evidence_coverage,
        "human_review_required": case.human_review_required,
        "ai_status": case.ai_status,
        "created_at": case.created_at,
        "updated_at": case.updated_at,
        "review_state": case.review_state.state if case.review_state else "pending_review",
    }


def to_case_detail(case: models.AssessmentCase) -> CaseDetailResponse:
    result = case.analysis_result
    analysis = safe_json_loads(result.structured_output if result else "{}", {})
    evidence_items = [
        {
            "label": item.label,
            "source_type": item.source_type,
            "status": item.status,
            "content": item.content,
            "link": item.link,
        }
        for item in (result.evidence_items if result else [])
    ]
    citation_items = [
        {
            "citation_type": item.citation_type,
            "title": item.title,
            "organization": item.organization,
            "year": item.year,
            "link": item.link,
            "use_case_interpretation": item.use_case_interpretation,
            "outreach_score": item.outreach_score,
            "outreach_recommendation": item.outreach_recommendation,
            "explanation": item.explanation,
        }
        for item in (result.citation_items if result else [])
    ]
    return CaseDetailResponse.model_validate(
        {
            **to_case_summary(case),
            "source_input": safe_json_loads(case.source_input, {}),
            "analysis": analysis,
            "evidence_items": evidence_items,
            "citation_items": citation_items,
            "audit_history": [
                {"event_type": event.event_type, "event_detail": event.event_detail, "created_at": event.created_at}
                for event in case.audit_events
            ],
        }
    )


def update_review_state(db: Session, case: models.AssessmentCase, state: str, owner: str, notes: str) -> models.AssessmentCase:
    if case.review_state is None:
        case.review_state = models.ReviewState(state=state, owner=owner, notes=notes)
    else:
        case.review_state.state = state
        case.review_state.owner = owner
        case.review_state.notes = notes
    db.add(models.AuditEvent(case_id=case.id, event_type="review_state_updated", event_detail=f"State changed to {state}"))
    db.commit()
    db.refresh(case)
    return case
