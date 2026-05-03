from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, Field


class KPIResponse(BaseModel):
    score: int = Field(ge=1, le=5)
    label: str
    explanation: str
    evidence_basis: str
    confidence_limitation: str = ""


class EvidenceItemResponse(BaseModel):
    label: str
    source_type: str
    status: Literal["extracted", "verified", "missing", "inferred"]
    content: str
    link: str = ""


class CitationItemResponse(BaseModel):
    citation_type: Literal["backward", "forward"]
    title: str
    organization: str = ""
    year: int = 0
    link: str = ""
    use_case_interpretation: str
    outreach_score: Literal[1, 3, 5]
    outreach_recommendation: Literal["contact", "monitor", "ignore"]
    explanation: str


class RecommendedActionResponse(BaseModel):
    action: str
    owner: str = "TTO analyst"
    priority: Literal["low", "medium", "high"] = "medium"


class AnalysisPayload(BaseModel):
    decision_recommendation: str
    confidence: float = Field(ge=0, le=1)
    executive_summary: str
    novelty_and_impact_analysis: str = ""
    closest_similar_papers: list[str] = Field(default_factory=list)
    possible_patentability_signals: list[str] = Field(default_factory=list)
    commercialization_paths: list[str] = Field(default_factory=list)
    business_model_recommendation: str = ""
    usp_value_proposition: str = ""
    potential_industry_targets: list[str] = Field(default_factory=list)
    possible_company_targets: list[str] = Field(default_factory=list)
    risks: list[str] = Field(default_factory=list)
    next_actions: list[RecommendedActionResponse] = Field(default_factory=list)
    kpis: list[KPIResponse] = Field(default_factory=list)
    evidence_coverage: float = Field(ge=0, le=1)
    source_provenance: list[str] = Field(default_factory=list)
    human_review_required: bool = True
    missing_evidence: list[str] = Field(default_factory=list)
    patent_summary: str = ""
    technology_extraction: str = ""
    claim_relevance: str = ""
    citation_intelligence: str = ""
    citation_trajectory_timeline: list[dict[str, Any]] = Field(default_factory=list)
    backward_citations: list[CitationItemResponse] = Field(default_factory=list)
    forward_citations: list[CitationItemResponse] = Field(default_factory=list)
    who_cited_it: list[str] = Field(default_factory=list)
    what_they_used_it_for: list[str] = Field(default_factory=list)
    outreach_recommendation: str = ""
    outreach_score: Literal[1, 3, 5] = 1
    disclaimer: str = (
        "This platform provides institutional decision support only. It does not replace patent counsel, legal counsel, clinical review, or formal university approval."
    )


class ResearchEvaluateRequest(BaseModel):
    title: str
    abstract_summary: str
    full_text: str = ""
    publication_status: Literal["unpublished", "preprint", "published"]
    doi_or_url: str = ""
    research_area: str = ""
    authors_institution: str = ""


class PatentEvaluateRequest(BaseModel):
    patent_url: str = ""
    patent_number: str = ""
    patent_text: str = ""
    pdf_placeholder: str = "PDF upload placeholder"


class ReviewStatePatch(BaseModel):
    state: Literal["pending_review", "in_review", "approved", "escalated", "closed"]
    owner: str = "TTO analyst"
    notes: str = ""


class AssessmentCaseSummary(BaseModel):
    id: int
    workflow_type: str
    title: str
    decision: str
    confidence: float
    evidence_coverage: float
    human_review_required: bool
    ai_status: str
    created_at: datetime
    updated_at: datetime
    review_state: str = "pending_review"


class CaseDetailResponse(AssessmentCaseSummary):
    source_input: dict[str, Any]
    analysis: AnalysisPayload
    evidence_items: list[EvidenceItemResponse]
    citation_items: list[CitationItemResponse]
    audit_history: list[dict[str, Any]]


class StatusResponse(BaseModel):
    backend_status: str
    openai_configured: bool
    database_status: str
    organization_name: str
    configured_sources: list[dict[str, Any]]


class BriefingResponse(BaseModel):
    high_potential_technologies: list[str]
    weak_evidence_cases: list[str]
    cases_requiring_review: list[str]
    possible_outreach_targets: list[str]
    recent_patent_opportunities: list[str]
    market_signals: list[str]
