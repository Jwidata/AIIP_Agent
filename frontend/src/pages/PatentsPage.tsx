import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';

const demoPatents = [
  { id: '1', title: 'Process control architecture', patent_number: 'DE102026000001A1', assignee: 'OVGU', date: '2026-02-15', status: 'Filed' },
  { id: '2', title: 'Adaptive materials synthesis workflow', patent_number: 'EP2026000002A1', assignee: 'OVGU', date: '2026-01-20', status: 'Published' }
];

export function PatentsPage() {
  return (
    <div>
      <PageHeader title="Patents" description="Local patent inventory for commercialization review. Demo records are placeholders until live patent data sources are connected." />
      <div className="space-y-4">
        {demoPatents.map((item) => (
          <Card key={item.id}>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Demo patent</p>
            <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.patent_number} • {item.assignee} • {item.status}</p>
            <div className="mt-4 flex justify-end gap-2">
              <Link className="rounded-xl border border-slate-300 px-4 py-2 text-sm" to={`/patents/${item.id}`}>Open detail</Link>
              <Link className="rounded-xl bg-ink px-4 py-2 text-sm text-white" to="/evaluate-patent">Evaluate</Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
