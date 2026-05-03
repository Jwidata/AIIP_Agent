import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

const demoPublications = [
  { id: '1', title: 'Adaptive coating platform', authors: 'OVGU Materials Group', publication_status: 'preprint', research_area: 'Materials engineering', date: '2026-04-12' },
  { id: '2', title: 'Autonomous process control with embedded sensing', authors: 'OVGU Systems Lab', publication_status: 'unpublished', research_area: 'Automation', date: '2026-03-30' }
];

export function PublicationsPage() {
  return (
    <div>
      <PageHeader title="Publications / Research Outputs" description="Institutional research output inventory. Demo records are clearly labeled until a live source system is connected." />
      <div className="space-y-4">
        {demoPublications.map((item) => (
          <Card key={item.id}>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Demo publication</p>
            <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.authors} • {item.publication_status} • {item.research_area}</p>
            <div className="mt-4 flex justify-end gap-2">
              <Link className="rounded-xl border border-slate-300 px-4 py-2 text-sm" to={`/publications/${item.id}`}>Open detail</Link>
              <Link className="rounded-xl bg-ink px-4 py-2 text-sm text-white" to="/evaluate-research">Evaluate</Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
