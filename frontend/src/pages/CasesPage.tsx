import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { getCases } from '../services/api';
import { CaseSummary } from '../types';
import { percent, shortDate, titleCase } from '../utils/format';

export function CasesPage() {
  const [cases, setCases] = useState<CaseSummary[]>([]);
  const [search, setSearch] = useState('');
  const [workflow, setWorkflow] = useState('all');
  const [reviewOnly, setReviewOnly] = useState(false);

  useEffect(() => {
    getCases().then(setCases).catch(() => setCases([]));
  }, []);

  const filtered = useMemo(() => cases.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesWorkflow = workflow === 'all' || item.workflow_type === workflow;
    const matchesReview = !reviewOnly || item.human_review_required;
    return matchesSearch && matchesWorkflow && matchesReview;
  }), [cases, search, workflow, reviewOnly]);

  return (
    <div>
      <PageHeader title="Cases" description="Search saved assessments, filter by workflow and review status, and drill into full evidence, commercialization, and audit detail." />
      <Card>
        <div className="grid gap-4 md:grid-cols-4">
          <input className="rounded-xl border border-slate-300 px-4 py-3" placeholder="Search cases" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="rounded-xl border border-slate-300 px-4 py-3" value={workflow} onChange={(e) => setWorkflow(e.target.value)}>
            <option value="all">All workflows</option>
            <option value="research">Research</option>
            <option value="patent">Patent</option>
          </select>
          <label className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-sm">
            <input type="checkbox" checked={reviewOnly} onChange={(e) => setReviewOnly(e.target.checked)} />
            Human review required
          </label>
        </div>
      </Card>
      <div className="mt-5 space-y-4">
        {filtered.length ? filtered.map((item) => (
          <Card key={item.id}>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{titleCase(item.workflow_type)}</p>
                <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.decision}</p>
              </div>
              <div className="text-sm text-slate-500">
                <p>Confidence {percent(item.confidence)}</p>
                <p>Evidence {percent(item.evidence_coverage)}</p>
                <p>{shortDate(item.created_at)}</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Link className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white" to={`/cases/${item.id}`}>Open case</Link>
            </div>
          </Card>
        )) : <EmptyState title="No matching cases" description="Adjust filters or create a new research or patent evaluation." />}
      </div>
    </div>
  );
}
