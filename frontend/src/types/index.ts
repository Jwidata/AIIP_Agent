export type WorkflowType = 'research' | 'patent';

export interface KPI {
  score: number;
  label: string;
  explanation: string;
  evidence_basis: string;
  confidence_limitation: string;
}

export interface EvidenceItem {
  label: string;
  source_type: string;
  status: 'extracted' | 'verified' | 'missing' | 'inferred';
  content: string;
  link: string;
}

export interface CitationItem {
  citation_type: 'backward' | 'forward';
  title: string;
  organization: string;
  year: number;
  link: string;
  use_case_interpretation: string;
  outreach_score: 1 | 3 | 5;
  outreach_recommendation: 'contact' | 'monitor' | 'ignore';
  explanation: string;
}

export interface RecommendedAction {
  action: string;
  owner: string;
  priority: 'low' | 'medium' | 'high';
}

export interface AnalysisPayload {
  decision_recommendation: string;
  confidence: number;
  executive_summary: string;
  novelty_and_impact_analysis: string;
  closest_similar_papers: string[];
  possible_patentability_signals: string[];
  commercialization_paths: string[];
  business_model_recommendation: string;
  usp_value_proposition: string;
  potential_industry_targets: string[];
  possible_company_targets: string[];
  risks: string[];
  next_actions: RecommendedAction[];
  kpis: KPI[];
  evidence_coverage: number;
  source_provenance: string[];
  human_review_required: boolean;
  missing_evidence: string[];
  patent_summary: string;
  technology_extraction: string;
  claim_relevance: string;
  citation_intelligence: string;
  citation_trajectory_timeline: Array<{ year: number; count: number }>;
  backward_citations: CitationItem[];
  forward_citations: CitationItem[];
  who_cited_it: string[];
  what_they_used_it_for: string[];
  outreach_recommendation: string;
  outreach_score: 1 | 3 | 5;
  disclaimer: string;
}

export interface CaseSummary {
  id: number;
  workflow_type: WorkflowType;
  title: string;
  decision: string;
  confidence: number;
  evidence_coverage: number;
  human_review_required: boolean;
  ai_status: string;
  created_at: string;
  updated_at: string;
  review_state: string;
}

export interface CaseDetail extends CaseSummary {
  source_input: Record<string, string>;
  analysis: AnalysisPayload;
  evidence_items: EvidenceItem[];
  citation_items: CitationItem[];
  audit_history: Array<{ event_type: string; event_detail: string; created_at: string }>;
}

export interface ApiStatus {
  backend_status: string;
  openai_configured: boolean;
  database_status: string;
  organization_name: string;
  configured_sources: Array<{ name: string; configured: boolean; status: string }>;
}

export interface Briefing {
  high_potential_technologies: string[];
  weak_evidence_cases: string[];
  cases_requiring_review: string[];
  possible_outreach_targets: string[];
  recent_patent_opportunities: string[];
  market_signals: string[];
}
