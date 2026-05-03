import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

export function PublicationDetailPage() {
  const { id } = useParams();
  return (
    <div className="space-y-6">
      <PageHeader title="Publication Detail" description="Demo publication detail layout with metadata, abstract area, and document viewer placeholder inspired by research workflow products but refocused for TTO decisions." />
      <Card>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Demo publication {id}</p>
        <h3 className="mt-2 text-2xl font-semibold">Adaptive coating platform</h3>
        <p className="mt-2 text-sm text-slate-600">OVGU Materials Group • Preprint • Materials engineering</p>
        <p className="mt-4 text-sm text-slate-700">This demo record shows where publication metadata, abstract content, journal links, and a document viewer would appear when integrated with institutional systems.</p>
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-sm text-slate-500">PDF / document viewer placeholder</div>
        <div className="mt-5 flex justify-end">
          <Link className="rounded-xl bg-ink px-4 py-2 text-sm text-white" to="/evaluate-research">Evaluate for IP / Commercial Potential</Link>
        </div>
      </Card>
    </div>
  );
}
