import { AnalysisPayload, CaseDetail } from '../types';
import { percent, titleCase } from '../utils/format';
import { Badge } from './Badge';
import { Card } from './Card';
import { LineChartCard } from './Charts';
import { ResultSection } from './ResultSection';

function renderList(items: string[]) {
  return items.length ? <ul className="space-y-2">{items.map((item) => <li key={item}>• {item}</li>)}</ul> : <p>No data available.</p>;
}

function kpiTone(score: number): 'red' | 'amber' | 'green' {
  if (score >= 4) return 'green';
  if (score === 3) return 'amber';
  return 'red';
}

export function AssessmentResultView({ caseDetail }: { caseDetail: CaseDetail }) {
  const analysis: AnalysisPayload = caseDetail.analysis;

  return (
    <div className="space-y-5">
      <Card className="overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-900 text-white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Assessment Result</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{caseDetail.title}</h3>
            <p className="mt-3 max-w-3xl text-sm text-slate-200">{analysis.executive_summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="blue">{analysis.decision_recommendation}</Badge>
            <Badge tone={analysis.human_review_required ? 'amber' : 'green'}>{analysis.human_review_required ? 'Human review required' : 'Human review not required'}</Badge>
            <Badge tone="slate">Confidence {percent(analysis.confidence)}</Badge>
            <Badge tone="slate">Evidence {percent(analysis.evidence_coverage)}</Badge>
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">AI Status</p>
            <p className="mt-2 text-sm text-white">{caseDetail.ai_status}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">Review State</p>
            <p className="mt-2 text-sm text-white">{titleCase(caseDetail.review_state)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">Decision Confidence</p>
            <p className="mt-2 text-sm text-white">{percent(analysis.confidence)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">Evidence Coverage</p>
            <p className="mt-2 text-sm text-white">{percent(analysis.evidence_coverage)}</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-300">{analysis.disclaimer}</p>
      </Card>

      <div className="grid gap-5 xl:grid-cols-2">
        <ResultSection title="Novelty and Impact">
          <p>{analysis.novelty_and_impact_analysis || analysis.patent_summary || 'Not available.'}</p>
        </ResultSection>
        <ResultSection title="Commercialization Recommendation">
          <p>{analysis.business_model_recommendation || 'Not available.'}</p>
          <p className="mt-3 font-medium text-slate-900">USP / Value Proposition</p>
          <p>{analysis.usp_value_proposition || 'Not available.'}</p>
        </ResultSection>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ResultSection title="Patentability Signals">{renderList(analysis.possible_patentability_signals)}</ResultSection>
        <ResultSection title="Closest Similar Papers">{renderList(analysis.closest_similar_papers)}</ResultSection>
        <ResultSection title="Commercialization Paths">{renderList(analysis.commercialization_paths)}</ResultSection>
        <ResultSection title="Potential Targets">{renderList([...analysis.potential_industry_targets, ...analysis.possible_company_targets])}</ResultSection>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ResultSection title="Risks">{renderList(analysis.risks)}</ResultSection>
        <ResultSection title="Next Actions">
          {analysis.next_actions.length ? (
            <ul className="space-y-3">
              {analysis.next_actions.map((action) => (
                <li key={action.action} className="rounded-xl border border-slate-200 p-3">
                  <p className="font-medium text-slate-900">{action.action}</p>
                  <p className="mt-1 text-xs text-slate-500">{titleCase(action.owner)} • {titleCase(action.priority)}</p>
                </li>
              ))}
            </ul>
          ) : <p>No actions available.</p>}
        </ResultSection>
      </div>

      <ResultSection title="KPI Module">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {analysis.kpis.map((kpi) => (
            <div key={kpi.label} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium text-slate-950">{kpi.label}</p>
                <Badge tone={kpiTone(kpi.score)}>{kpi.score}/5</Badge>
              </div>
              <p className="mt-2">{kpi.explanation}</p>
              <p className="mt-2 text-xs text-slate-500">Evidence basis: {kpi.evidence_basis}</p>
              {kpi.confidence_limitation ? <p className="mt-1 text-xs text-amber-700">Limitation: {kpi.confidence_limitation}</p> : null}
            </div>
          ))}
        </div>
      </ResultSection>

      <div className="grid gap-5 xl:grid-cols-2">
        <LineChartCard title="Citation Trajectory" data={analysis.citation_trajectory_timeline} emptyMessage="No citation trajectory available for this case yet." />
        <ResultSection title="Citation Intelligence">
          <p>{analysis.citation_intelligence || 'No citation interpretation available.'}</p>
          <p className="mt-4 font-medium text-slate-900">Outreach Recommendation</p>
          <p>{analysis.outreach_recommendation || 'Not available.'} with score {analysis.outreach_score}/5.</p>
        </ResultSection>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ResultSection title="Evidence and Provenance">
          {caseDetail.evidence_items.length ? (
            <ul className="space-y-3">
              {caseDetail.evidence_items.map((item) => (
                <li key={`${item.label}-${item.content}`} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-slate-900">{item.label}</p>
                    <Badge tone={item.status === 'verified' ? 'green' : item.status === 'missing' ? 'amber' : 'slate'}>{titleCase(item.status)}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{item.content}</p>
                </li>
              ))}
            </ul>
          ) : <p>No evidence items recorded.</p>}
        </ResultSection>
        <ResultSection title="Governance">
          <p>AI status: {caseDetail.ai_status}</p>
          <p className="mt-2">Review state: {titleCase(caseDetail.review_state)}</p>
          <p className="mt-2">Missing evidence: {analysis.missing_evidence.length ? analysis.missing_evidence.join(', ') : 'None listed.'}</p>
          <p className="mt-2">Created: {new Date(caseDetail.created_at).toLocaleString()}</p>
        </ResultSection>
      </div>
    </div>
  );
}
