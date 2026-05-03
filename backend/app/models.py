from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class AssessmentCase(Base):
    __tablename__ = "assessment_cases"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    workflow_type: Mapped[str] = mapped_column(String(50), index=True)
    title: Mapped[str] = mapped_column(String(500), index=True)
    source_input: Mapped[str] = mapped_column(Text)
    decision: Mapped[str] = mapped_column(String(120), default="Needs review")
    confidence: Mapped[float] = mapped_column(Float, default=0.0)
    evidence_coverage: Mapped[float] = mapped_column(Float, default=0.0)
    human_review_required: Mapped[bool] = mapped_column(Boolean, default=True)
    ai_status: Mapped[str] = mapped_column(String(120), default="OpenAI unavailable: deterministic fallback used")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    research_input: Mapped["ResearchInput | None"] = relationship(back_populates="case", uselist=False, cascade="all, delete-orphan")
    patent_input: Mapped["PatentInput | None"] = relationship(back_populates="case", uselist=False, cascade="all, delete-orphan")
    analysis_result: Mapped["AnalysisResult | None"] = relationship(back_populates="case", uselist=False, cascade="all, delete-orphan")
    review_state: Mapped["ReviewState | None"] = relationship(back_populates="case", uselist=False, cascade="all, delete-orphan")
    audit_events: Mapped[list["AuditEvent"]] = relationship(back_populates="case", cascade="all, delete-orphan")


class ResearchInput(Base):
    __tablename__ = "research_inputs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("assessment_cases.id"), unique=True)
    title: Mapped[str] = mapped_column(String(500))
    abstract_summary: Mapped[str] = mapped_column(Text)
    full_text: Mapped[str] = mapped_column(Text, default="")
    publication_status: Mapped[str] = mapped_column(String(50))
    doi_or_url: Mapped[str] = mapped_column(String(500), default="")
    research_area: Mapped[str] = mapped_column(String(255), default="")
    authors_institution: Mapped[str] = mapped_column(Text, default="")

    case: Mapped[AssessmentCase] = relationship(back_populates="research_input")


class PatentInput(Base):
    __tablename__ = "patent_inputs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("assessment_cases.id"), unique=True)
    patent_url: Mapped[str] = mapped_column(String(500), default="")
    patent_number: Mapped[str] = mapped_column(String(120), default="")
    patent_text: Mapped[str] = mapped_column(Text, default="")
    pdf_placeholder: Mapped[str] = mapped_column(String(255), default="PDF upload placeholder")

    case: Mapped[AssessmentCase] = relationship(back_populates="patent_input")


class AnalysisResult(Base):
    __tablename__ = "analysis_results"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("assessment_cases.id"), unique=True)
    executive_summary: Mapped[str] = mapped_column(Text, default="")
    structured_output: Mapped[str] = mapped_column(Text, default="{}")
    raw_ai_output: Mapped[str] = mapped_column(Text, default="")
    source_provenance: Mapped[str] = mapped_column(Text, default="[]")
    missing_evidence: Mapped[str] = mapped_column(Text, default="[]")

    case: Mapped[AssessmentCase] = relationship(back_populates="analysis_result")
    kpis: Mapped[list["KPI"]] = relationship(back_populates="analysis_result", cascade="all, delete-orphan")
    evidence_items: Mapped[list["EvidenceItem"]] = relationship(back_populates="analysis_result", cascade="all, delete-orphan")
    citation_items: Mapped[list["CitationItem"]] = relationship(back_populates="analysis_result", cascade="all, delete-orphan")
    recommended_actions: Mapped[list["RecommendedAction"]] = relationship(back_populates="analysis_result", cascade="all, delete-orphan")


class KPI(Base):
    __tablename__ = "kpis"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    analysis_result_id: Mapped[int] = mapped_column(ForeignKey("analysis_results.id"))
    label: Mapped[str] = mapped_column(String(120))
    score: Mapped[int] = mapped_column(Integer)
    explanation: Mapped[str] = mapped_column(Text)
    evidence_basis: Mapped[str] = mapped_column(Text)
    confidence_limitation: Mapped[str] = mapped_column(Text, default="")

    analysis_result: Mapped[AnalysisResult] = relationship(back_populates="kpis")


class EvidenceItem(Base):
    __tablename__ = "evidence_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    analysis_result_id: Mapped[int] = mapped_column(ForeignKey("analysis_results.id"))
    label: Mapped[str] = mapped_column(String(255))
    source_type: Mapped[str] = mapped_column(String(120))
    status: Mapped[str] = mapped_column(String(50), default="extracted")
    content: Mapped[str] = mapped_column(Text)
    link: Mapped[str] = mapped_column(String(500), default="")

    analysis_result: Mapped[AnalysisResult] = relationship(back_populates="evidence_items")


class CitationItem(Base):
    __tablename__ = "citation_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    analysis_result_id: Mapped[int] = mapped_column(ForeignKey("analysis_results.id"))
    citation_type: Mapped[str] = mapped_column(String(50))
    title: Mapped[str] = mapped_column(String(500))
    organization: Mapped[str] = mapped_column(String(255), default="")
    year: Mapped[int] = mapped_column(Integer, default=0)
    link: Mapped[str] = mapped_column(String(500), default="")
    use_case_interpretation: Mapped[str] = mapped_column(Text, default="")
    outreach_score: Mapped[int] = mapped_column(Integer, default=1)
    outreach_recommendation: Mapped[str] = mapped_column(String(50), default="monitor")
    explanation: Mapped[str] = mapped_column(Text, default="")

    analysis_result: Mapped[AnalysisResult] = relationship(back_populates="citation_items")


class RecommendedAction(Base):
    __tablename__ = "recommended_actions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    analysis_result_id: Mapped[int] = mapped_column(ForeignKey("analysis_results.id"))
    action: Mapped[str] = mapped_column(Text)
    owner: Mapped[str] = mapped_column(String(120), default="TTO analyst")
    priority: Mapped[str] = mapped_column(String(50), default="medium")

    analysis_result: Mapped[AnalysisResult] = relationship(back_populates="recommended_actions")


class AuditEvent(Base):
    __tablename__ = "audit_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("assessment_cases.id"))
    event_type: Mapped[str] = mapped_column(String(120))
    event_detail: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    case: Mapped[AssessmentCase] = relationship(back_populates="audit_events")


class ReviewState(Base):
    __tablename__ = "review_states"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    case_id: Mapped[int] = mapped_column(ForeignKey("assessment_cases.id"), unique=True)
    state: Mapped[str] = mapped_column(String(50), default="pending_review")
    owner: Mapped[str] = mapped_column(String(120), default="TTO analyst")
    notes: Mapped[str] = mapped_column(Text, default="")
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    case: Mapped[AssessmentCase] = relationship(back_populates="review_state")
