import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function PatentDetailPage() {
  const { id } = useParams();
  return (
    <div className="space-y-6">
      <PageHeader title="Patent Detail" description="Demo patent detail view for assignee metadata, abstract summary, claims overview, citations summary, and commercialization action entry points." />
      <Card>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Demo patent {id}</p>
        <h3 className="mt-2 text-2xl font-semibold">Process control architecture</h3>
        <p className="mt-2 text-sm text-slate-600">Inventors: OVGU Systems Lab • Assignee: OVGU • Publication number: DE102026000001A1</p>
        <p className="mt-4 text-sm text-slate-700">This demo record reserves space for abstract, claims summary, assignee metadata, source links, and citation summary.</p>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">Claims summary placeholder • Citation summary placeholder • Source links placeholder</div>
        <div className="mt-5 flex justify-end">
          <Link className="rounded-xl bg-ink px-4 py-2 text-sm text-white" to="/evaluate-patent">Evaluate Commercialization Potential</Link>
        </div>
      </Card>
    </div>
  );
}
