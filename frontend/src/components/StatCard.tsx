import { Badge } from './Badge';
import { Card } from './Card';

export function StatCard({ label, value, hint, tone = 'blue' }: { label: string; value: string; hint: string; tone?: 'blue' | 'green' | 'amber' | 'red' | 'slate' }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">{value}</p>
          <p className="mt-3 text-sm text-slate-600">{hint}</p>
        </div>
        <Badge tone={tone}>{label}</Badge>
      </div>
    </Card>
  );
}
