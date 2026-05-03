from __future__ import annotations

from typing import Any

from sqlalchemy.orm import Session

from app.ai.openai_service import OpenAIReasoningService
from app.governance.rules import cap_confidence, compute_evidence_coverage, determine_human_review_required, detect_missing_evidence
from app.schemas import AnalysisPayload, PatentEvaluateRequest, ResearchEvaluateRequest
from app.services.fallbacks import fallback_patent_analysis, fallback_research_analysis
from app.services.normalization import normalize_analysis
from app.services.persistence import save_case, to_case_detail
from app.utils.patent_utils import extract_patent_number


def build_evidence_items(source_input: dict[str, Any], source_provenance: list[str], missing_evidence: list[str]) -> list[dict[str, Any]]:
    items = []
    for key, value in source_input.items():
        if value:
            items.append({
                "label": key.replace("_", " ").title(),
                "source_type": "local_input",
                "status": "verified",
                "content": str(value)[:1200],
                "link": value if isinstance(value, str) and value.startswith("http") else "",
            })
    for source in source_provenance:
        items.append({"label": source, "source_type": "provenance", "status": "extracted", "content": source, "link": ""})
    for item in missing_evidence:
        items.append({"label": item.title(), "source_type": "evidence_gap", "status": "missing", "content": f"Missing evidence: {item}", "link": ""})
    return items


def _finalize_analysis(raw_analysis: dict[str, Any], fallback_analysis: dict[str, Any], ai_available: bool) -> AnalysisPayload:
    analysis = normalize_analysis("workflow", raw_analysis, fallback_analysis)
    missing_evidence = detect_missing_evidence(analysis.model_dump(), ["executive_summary", "kpis", "source_provenance"])
    missing_evidence = list(dict.fromkeys(analysis.missing_evidence + missing_evidence))
    evidence_coverage = compute_evidence_coverage(len(analysis.source_provenance), len(missing_evidence))
    confidence = cap_confidence(analysis.confidence, evidence_coverage, ai_available)
    human_review_required = determine_human_review_required(confidence, evidence_coverage, missing_evidence)
    payload = analysis.model_copy(update={
        "evidence_coverage": evidence_coverage,
        "confidence": confidence,
        "missing_evidence": missing_evidence,
        "human_review_required": human_review_required,
    })
    return payload


def evaluate_research(db: Session, request: ResearchEvaluateRequest) -> dict[str, Any]:
    source_input = request.model_dump()
    ai_service = OpenAIReasoningService()
    ai_raw, raw_text, ai_status = ai_service.analyze("research", source_input)
    fallback = fallback_research_analysis(source_input)
    analysis = _finalize_analysis(ai_raw or {}, fallback, ai_service.is_available())
    evidence_items = build_evidence_items(source_input, analysis.source_provenance, analysis.missing_evidence)
    case = save_case(db, "research", request.title, source_input, analysis, raw_text, ai_status, evidence_items)
    return to_case_detail(case).model_dump()


def evaluate_patent(db: Session, request: PatentEvaluateRequest) -> dict[str, Any]:
    source_input = request.model_dump()
    source_input["patent_number"] = extract_patent_number(request.patent_url, request.patent_number)
    ai_service = OpenAIReasoningService()
    ai_raw, raw_text, ai_status = ai_service.analyze("patent", source_input)
    fallback = fallback_patent_analysis(source_input)
    analysis = _finalize_analysis(ai_raw or {}, fallback, ai_service.is_available())
    evidence_items = build_evidence_items(source_input, analysis.source_provenance, analysis.missing_evidence)
    title = source_input["patent_number"] or "Patent assessment"
    case = save_case(db, "patent", title, source_input, analysis, raw_text, ai_status, evidence_items)
    return to_case_detail(case).model_dump()
