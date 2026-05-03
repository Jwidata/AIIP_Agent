import { FormEvent, useEffect, useState } from 'react';
import { AssessmentResultView } from '../components/AssessmentResultView';
import { Card } from '../components/Card';
import { LoadingSteps } from '../components/LoadingSteps';
import { PageHeader } from '../components/PageHeader';
import { evaluateResearch, getApiErrorMessage } from '../services/api';
import { CaseDetail } from '../types';
import { researchLoadingSteps } from '../utils/constants';

const initialForm = {
  title: '',
  abstract_summary: '',
  full_text: '',
  publication_status: 'unpublished',
  doi_or_url: '',
  research_area: '',
  authors_institution: ''
};

export function EvaluateResearchPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<CaseDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => setStep((value) => Math.min(value + 1, researchLoadingSteps.length - 1)), 800);
    return () => window.clearInterval(timer);
  }, [loading]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setStep(0);
    setError('');
    try {
      const data = await evaluateResearch(form);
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
      <PageHeader title="Evaluate Research" description="Screen research outputs for novelty, patent timing, commercialization paths, evidence quality, and review needs before publication or partner outreach." />
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <form className="workflow-form" onSubmit={onSubmit}>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">Title</span>
            <input className="input-shell" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">Abstract / Summary</span>
            <textarea className="input-shell min-h-36" value={form.abstract_summary} onChange={(e) => setForm({ ...form, abstract_summary: e.target.value })} required />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Publication Status</span>
            <select className="input-shell" value={form.publication_status} onChange={(e) => setForm({ ...form, publication_status: e.target.value })}>
              <option value="unpublished">Unpublished</option>
              <option value="preprint">Preprint</option>
              <option value="published">Published</option>
            </select>
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Research Area</span>
            <input className="input-shell" value={form.research_area} onChange={(e) => setForm({ ...form, research_area: e.target.value })} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">DOI / URL</span>
            <input className="input-shell" value={form.doi_or_url} onChange={(e) => setForm({ ...form, doi_or_url: e.target.value })} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Authors / Institution</span>
            <input className="input-shell" value={form.authors_institution} onChange={(e) => setForm({ ...form, authors_institution: e.target.value })} />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium">Optional Full Text</span>
            <textarea className="input-shell min-h-40" value={form.full_text} onChange={(e) => setForm({ ...form, full_text: e.target.value })} />
          </label>
          {error ? <div className="md:col-span-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div> : null}
          <div className="md:col-span-2 flex justify-end">
            <button className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white" type="submit">Run Research Evaluation</button>
          </div>
          </form>
        </Card>
        <Card className="bg-gradient-to-br from-cyan-50 to-white">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-700">Analyst Lens</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">What this workflow should return</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li>• Pre-publication patent timing and novelty risk</li>
            <li>• Commercialization path, value proposition, and target sectors</li>
            <li>• KPI explanations with explicit evidence basis</li>
            <li>• Human review requirement and missing evidence visibility</li>
          </ul>
          <div className="mt-5 rounded-2xl border border-cyan-100 bg-white p-4 text-sm text-slate-700">
            If the backend is offline, the page now shows the request error directly instead of failing silently.
          </div>
        </Card>
      </div>
      {loading ? <LoadingSteps steps={researchLoadingSteps} activeIndex={step} /> : null}
      {!loading && !result && !error ? <Card className="border-dashed text-sm text-slate-600">Submit a research case to generate a saved assessment with reasoning, KPIs, provenance, and review routing.</Card> : null}
      {result ? <AssessmentResultView caseDetail={result} /> : null}
    </div>
  );
}
