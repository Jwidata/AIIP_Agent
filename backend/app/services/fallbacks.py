from __future__ import annotations

from typing import Any

from app.governance.rules import workflow_disclaimer
from app.utils.patent_utils import generate_citation_trajectory


DEFAULT_KPIS = [
    "Novelty strength",
    "Evidence coverage",
    "Market pull",
    "IP defensibility",
    "Commercial readiness",
    "Citation momentum",
    "Partner fit",
    "Licensing potential",
    "Startup potential",
    "Human review priority",
]


def build_default_kpis(evidence_basis: str, lower_confidence_note: str) -> list[dict[str, Any]]:
    scores = [3, 2, 3, 2, 2, 2, 3, 2, 2, 4]
    return [
        {
            "score": score,
            "label": label,
            "explanation": f"{label} is a provisional estimate based on currently available local input.",
            "evidence_basis": evidence_basis,
            "confidence_limitation": lower_confidence_note,
        }
        for label, score in zip(DEFAULT_KPIS, scores, strict=True)
    ]


def fallback_research_analysis(payload: dict[str, Any]) -> dict[str, Any]:
    title = payload.get("title", "Research case")
    research_area = payload.get("research_area") or "the stated research area"
    status = payload.get("publication_status", "unpublished")
    evidence_basis = "User-provided title, abstract, publication status, and optional metadata only."
    limitation = "OpenAI is unavailable, and no external evidence sources were verified."
    return {
        "decision_recommendation": "Screen for patent review before broader disclosure" if status != "published" else "Proceed with targeted commercialization review",
        "confidence": 0.54,
        "executive_summary": f"{title} appears relevant for TTO screening, but the assessment is based only on local inputs and should be reviewed by a human analyst.",
        "novelty_and_impact_analysis": f"The submission suggests potentially differentiated work in {research_area}, but novelty is not externally verified.",
        "closest_similar_papers": ["No verified external similarity search available in fallback mode."],
        "possible_patentability_signals": ["Technical specificity should be reviewed against prior art.", "Publication timing may affect filing strategy."],
        "commercialization_paths": ["Licensing to an established sector partner", "Collaborative prototype validation with an industry lab"],
        "business_model_recommendation": "Begin with sponsored research or evaluation licensing before broader platform commercialization.",
        "usp_value_proposition": "Potential institutional value depends on whether the claimed technical differentiation holds under prior-art review.",
        "potential_industry_targets": ["Advanced manufacturing", "Digital services", "Sector-specific R&D partners"],
        "possible_company_targets": ["Identify university-aligned industry partners after evidence expansion."],
        "risks": ["Novelty is unverified.", "Commercial demand is unverified.", "Human legal review is required before any filing decision."],
        "next_actions": [
            {"action": "Run a structured prior-art search before publication.", "owner": "TTO analyst", "priority": "high"},
            {"action": "Collect inventorship and funding context.", "owner": "Research manager", "priority": "medium"},
        ],
        "kpis": build_default_kpis(evidence_basis, limitation),
        "evidence_coverage": 0.4,
        "source_provenance": ["Local user input", "Local SQLite case record"],
        "human_review_required": True,
        "missing_evidence": ["external novelty search", "market validation", "inventorship review"],
        "disclaimer": workflow_disclaimer(f"{title} {payload.get('abstract_summary', '')}"),
    }


def _sample_citations(patent_number: str) -> list[dict[str, Any]]:
    return [
        {
            "citation_type": "forward",
            "title": f"Follow-on platform referencing {patent_number or 'the patent'}",
            "organization": "Example Industrial Systems GmbH",
            "year": 2022,
            "link": "",
            "use_case_interpretation": "References the patent as a component in a broader applied workflow.",
            "outreach_score": 5,
            "outreach_recommendation": "contact",
            "explanation": "A recent industrial assignee with adjacent application scope can justify outreach.",
        },
        {
            "citation_type": "backward",
            "title": "Foundational prior art family",
            "organization": "Prior Art Consortium",
            "year": 2018,
            "link": "",
            "use_case_interpretation": "Represents the known technical baseline that may narrow differentiation.",
            "outreach_score": 1,
            "outreach_recommendation": "ignore",
            "explanation": "This is prior-art context rather than an outreach target.",
        },
        {
            "citation_type": "forward",
            "title": "Process optimization extension",
            "organization": "Applied Materials Partner",
            "year": 2023,
            "link": "",
            "use_case_interpretation": "Suggests downstream manufacturing relevance and monitoring value.",
            "outreach_score": 3,
            "outreach_recommendation": "monitor",
            "explanation": "Commercial relevance is plausible, but the overlap should be validated before outreach.",
        },
    ]


def fallback_patent_analysis(payload: dict[str, Any]) -> dict[str, Any]:
    patent_number = payload.get("patent_number") or "Unknown patent"
    evidence_basis = "User-provided patent URL, extracted patent number, and pasted patent text if available."
    limitation = "OpenAI is unavailable and live patent enrichment is not configured."
    citations = _sample_citations(patent_number)
    trajectory = generate_citation_trajectory(citations)
    forward = [item for item in citations if item["citation_type"] == "forward"]
    backward = [item for item in citations if item["citation_type"] == "backward"]
    return {
        "decision_recommendation": "Monitor with targeted commercialization outreach prep",
        "confidence": 0.56,
        "executive_summary": f"{patent_number} shows enough directional signal for TTO review, but outreach and market conclusions remain provisional.",
        "patent_summary": "A local-first fallback summary based on the patent identifier and any text supplied by the user.",
        "technology_extraction": "Core technology themes are inferred from local input and should be validated against the patent document.",
        "claim_relevance": "Claim-level strength is not fully verifiable without reliable full-text parsing and prior-art review.",
        "citation_intelligence": "Forward citations indicate possible downstream interest, while backward citations provide prior-art baseline context.",
        "backward_citations": backward,
        "forward_citations": forward,
        "citation_trajectory_timeline": trajectory,
        "who_cited_it": [item["organization"] for item in forward],
        "what_they_used_it_for": [item["use_case_interpretation"] for item in forward],
        "outreach_recommendation": "monitor",
        "outreach_score": 3,
        "commercialization_paths": ["Field-of-use licensing", "Joint validation with strategic industrial users"],
        "business_model_recommendation": "Start with non-exclusive evaluation or pilot licensing to validate demand before exclusivity discussions.",
        "usp_value_proposition": "The patent may offer partner value if its claims support implementation advantages in applied workflows.",
        "potential_industry_targets": ["Industrial automation", "Materials and process engineering", "Enterprise technology integrators"],
        "possible_company_targets": ["Example Industrial Systems GmbH", "Applied Materials Partner"],
        "risks": ["Claim scope may be narrower than expected.", "Forward citation use cases are inferred, not verified.", "Human review is required before outreach."],
        "next_actions": [
            {"action": "Validate claim scope against full patent text and assignee strategy.", "owner": "Patent analyst", "priority": "high"},
            {"action": "Review forward-citing assignees for overlap and partner fit.", "owner": "Business development", "priority": "medium"},
        ],
        "kpis": build_default_kpis(evidence_basis, limitation),
        "evidence_coverage": 0.45,
        "source_provenance": ["Local user input", "Patent number extracted from provided URL", "Local SQLite case record"],
        "human_review_required": True,
        "missing_evidence": ["verified claim parsing", "live citation enrichment", "assignee outreach validation"],
        "disclaimer": workflow_disclaimer(f"{patent_number} {payload.get('patent_text', '')}"),
    }
