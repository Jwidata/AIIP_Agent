import { ReactNode } from 'react';
import { Card } from './Card';

export function ResultSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <div className="mt-4 text-sm leading-6 text-slate-700">{children}</div>
    </Card>
  );
}
