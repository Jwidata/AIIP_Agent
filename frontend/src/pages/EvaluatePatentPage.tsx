import { FormEvent, useEffect, useState } from 'react';
import { AssessmentResultView } from '../components/AssessmentResultView';
import { Card } from '../components/Card';
import { LoadingSteps } from '../components/LoadingSteps';
import { PageHeader } from '../components/PageHeader';
import { evaluatePatent, getApiErrorMessage } from '../services/api';
import { CaseDetail } from '../types';
import { patentLoadingSteps } from '../utils/constants';

const initialForm = {
  patent_url: '',
  patent_number: '',
  patent_text: '',
  pdf_placeholder: 'PDF upload placeholder'
};

export function EvaluatePatentPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<CaseDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => setStep((value) => Math.min(value + 1, patentLoadingSteps.length - 1)), 800);
    return () => window.clearInterval(timer);
  }, [loading]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setStep(0);
    setError('');
    try {
      const data = await evaluatePatent(form);
      setResult(data);
    } catch (requestError) {
      setResult(null);
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Evaluate Patent" description="Assess patent commercialization potential, citation momentum, target industries, company fit, and outreach readiness with explicit evidence and governance controls." />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <form className="workflow-form" onSubmit={onSubmit}>
          <label>
            <span className="mb-1 block text-sm font-medium">Google Patent URL</span>
            <input className="input-shell" value={form.patent_url} onChange={(e) => setForm({ ...form, patent_url: e.target.value })} placeholder="https://patents.google.com/patent/..." />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Patent Number</span>
            <input className="input-shell" value={form.patent_number} onChange={(e) => setForm({ ...form, patent_number: e.target.value })} />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">Pasted Patent Text</span>
            <textarea className="input-shell min-h-40" value={form.patent_text} onChange={(e) => setForm({ ...form, patent_text: e.target.value })} placeholder="Paste abstract, claims, or patent text if URL fetch is unavailable." />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">PDF Upload Placeholder</span>
            <input className="input-shell" value={form.pdf_placeholder} onChange={(e) => setForm({ ...form, pdf_placeholder: e.target.value })} />
          </label>
          <div className="md:col-span-2 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
            If live patent scraping is unavailable, the app still extracts the patent number from supported Google Patents URLs, accepts pasted text, and marks missing evidence explicitly.
          </div>
          {error ? <div className="md:col-span-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div> : null}
          <div className="md:col-span-2 flex justify-end">
            <button className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white" type="submit">Run Patent Evaluation</button>
          </div>
          </form>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50 to-white">
          <p className="text-xs uppercase tracking-[0.24em] text-emerald-700">Commercialization Lens</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">What this workflow should return</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>• Patent summary, technology extraction, and claim relevance</li>
            <li>• Citation intelligence and trajectory with outreach explanation</li>
            <li>• Industry targets, company targets, and business model fit</li>
            <li>• Risks, next actions, missing evidence, and human review flag</li>
          </ul>
          <div className="mt-5 rounded-2xl border border-emerald-100 bg-white p-4 text-sm text-slate-700">
            If the URL cannot be enriched, the workflow still continues with extracted patent number and user-supplied text rather than failing silently.
          </div>
        </Card>
      </div>
      {loading ? <LoadingSteps steps={patentLoadingSteps} activeIndex={step} /> : null}
      {!loading && !result && !error ? <Card className="border-dashed text-sm text-slate-600">Submit a patent case to generate a commercialization assessment with citations, KPIs, provenance, and outreach rationale.</Card> : null}
      {result ? <AssessmentResultView caseDetail={result} /> : null}
    </div>
  );
}
