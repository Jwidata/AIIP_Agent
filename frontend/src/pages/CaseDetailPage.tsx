import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AssessmentResultView } from '../components/AssessmentResultView';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { getCase, patchReviewState } from '../services/api';
import { CaseDetail } from '../types';
import { titleCase } from '../utils/format';

const tabs = ['Overview', 'Novelty / Impact', 'Commercialization', 'Citations', 'Evidence', 'Governance', 'Audit History'];

export function CaseDetailPage() {
  const { id = '' } = useParams();
  const [caseDetail, setCaseDetail] = useState<CaseDetail | null>(null);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  useEffect(() => {
    getCase(id).then(setCaseDetail).catch(() => setCaseDetail(null));
  }, [id]);

  async function updateState(state: string) {
    if (!caseDetail) return;
    const updated = await patchReviewState(caseDetail.id, { state, owner: 'TTO analyst', notes: `Updated from ${activeTab} tab` });
    setCaseDetail(updated);
  }

  if (!caseDetail) {
    return <EmptyState title="Case not found" description="The requested case could not be loaded from the local database." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Case Detail"
        description="Inspect source input, evidence posture, commercialization interpretation, citations, and audit history for one saved case."
        actions={<div className="flex gap-2"><button className="rounded-xl border border-slate-300 px-4 py-2 text-sm" onClick={() => updateState('in_review')}>Mark in review</button><button className="rounded-xl bg-ink px-4 py-2 text-sm text-white" onClick={() => updateState('approved')}>Approve</button></div>}
      />
      <Card>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button key={tab} className={`rounded-xl px-4 py-2 text-sm font-medium ${activeTab === tab ? 'bg-ink text-white' : 'bg-slate-100 text-slate-700'}`} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>
      </Card>
      {activeTab === 'Overview' ? <AssessmentResultView caseDetail={caseDetail} /> : null}
      {activeTab === 'Novelty / Impact' ? <Card><h3 className="text-lg font-semibold">Novelty / Impact</h3><p className="mt-4 text-sm text-slate-700">{caseDetail.analysis.novelty_and_impact_analysis || caseDetail.analysis.patent_summary}</p></Card> : null}
      {activeTab === 'Commercialization' ? <Card><h3 className="text-lg font-semibold">Commercialization</h3><p className="mt-4 text-sm text-slate-700">{caseDetail.analysis.business_model_recommendation}</p><p className="mt-3 text-sm text-slate-700">Target industries: {caseDetail.analysis.potential_industry_targets.join(', ') || 'None listed.'}</p></Card> : null}
      {activeTab === 'Citations' ? <Card><h3 className="text-lg font-semibold">Citations</h3><div className="mt-4 space-y-3">{caseDetail.citation_items.length ? caseDetail.citation_items.map((item) => <div key={`${item.title}-${item.year}`} className="rounded-xl border border-slate-200 p-4"><p className="font-medium">{item.title}</p><p className="text-sm text-slate-600">{titleCase(item.citation_type)} • {item.organization} • {item.year}</p><p className="mt-2 text-sm text-slate-700">{item.use_case_interpretation}</p><p className="mt-2 text-xs text-slate-500">Recommendation: {item.outreach_recommendation} ({item.outreach_score}/5)</p></div>) : <p className="text-sm text-slate-600">No citation items available.</p>}</div></Card> : null}
      {activeTab === 'Evidence' ? <Card><h3 className="text-lg font-semibold">Evidence</h3><div className="mt-4 space-y-3">{caseDetail.evidence_items.map((item) => <div key={`${item.label}-${item.content}`} className="rounded-xl border border-slate-200 p-4"><p className="font-medium">{item.label}</p><p className="mt-2 text-sm text-slate-700">{item.content}</p><p className="mt-1 text-xs text-slate-500">{titleCase(item.status)} • {titleCase(item.source_type)}</p></div>)}</div></Card> : null}
      {activeTab === 'Governance' ? <Card><h3 className="text-lg font-semibold">Governance</h3><p className="mt-4 text-sm text-slate-700">Review state: {titleCase(caseDetail.review_state)}</p><p className="mt-2 text-sm text-slate-700">AI status: {caseDetail.ai_status}</p><p className="mt-2 text-sm text-slate-700">Human review required: {caseDetail.human_review_required ? 'Yes' : 'No'}</p></Card> : null}
      {activeTab === 'Audit History' ? <Card><h3 className="text-lg font-semibold">Audit History</h3><div className="mt-4 space-y-3">{caseDetail.audit_history.map((item) => <div key={`${item.event_type}-${item.created_at}`} className="rounded-xl border border-slate-200 p-4"><p className="font-medium">{titleCase(item.event_type)}</p><p className="mt-1 text-sm text-slate-700">{item.event_detail}</p><p className="mt-1 text-xs text-slate-500">{new Date(item.created_at).toLocaleString()}</p></div>)}</div></Card> : null}
    </div>
  );
}
