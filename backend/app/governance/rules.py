from typing import Any


HEALTHCARE_TERMS = {"clinical", "diagnosis", "therapy", "therapeutic", "biomedical", "healthcare", "patient"}


def detect_missing_evidence(payload: dict[str, Any], required_fields: list[str]) -> list[str]:
    missing = []
    for field_name in required_fields:
        value = payload.get(field_name)
        if value in (None, "", [], {}):
            missing.append(field_name.replace("_", " "))
    return missing


def compute_evidence_coverage(source_count: int, missing_count: int) -> float:
    total = max(source_count + missing_count, 1)
    score = source_count / total
    return round(min(max(score, 0.1), 1.0), 2)


def cap_confidence(raw_confidence: float, evidence_coverage: float, ai_available: bool) -> float:
    cap = 0.9 if ai_available else 0.58
    cap = min(cap, evidence_coverage + 0.15)
    return round(min(raw_confidence, cap), 2)


def determine_human_review_required(confidence: float, evidence_coverage: float, missing_evidence: list[str]) -> bool:
    return confidence < 0.7 or evidence_coverage < 0.7 or bool(missing_evidence)


def workflow_disclaimer(text_blob: str) -> str:
    lowered = text_blob.lower()
    clinical_clause = " For healthcare or biomedical cases, this assessment reviews technical architecture, innovation potential, and commercialization pathways only. It does not assess diagnosis, treatment, or clinical effectiveness." if any(term in lowered for term in HEALTHCARE_TERMS) else ""
    return (
        "This platform provides institutional decision support only. It does not replace patent counsel, legal counsel, clinical review, or formal university approval."
        + clinical_clause
    )
