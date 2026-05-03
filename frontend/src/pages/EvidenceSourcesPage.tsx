import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';
import { getEvidenceStatus } from '../services/api';

export function EvidenceSourcesPage() {
  const [sources, setSources] = useState<Array<{ name: string; configured: boolean; status: string }>>([]);
  useEffect(() => { getEvidenceStatus().then(setSources).catch(() => setSources([])); }, []);

  return (
    <div>
      <PageHeader title="Evidence Sources" description="Configured and missing evidence systems. The platform does not present unavailable sources as verified evidence." />
      <div className="grid gap-4 md:grid-cols-2">
        {sources.map((item) => (
          <Card key={item.name}>
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="mt-2 text-sm text-slate-600">Status: {item.status}</p>
            <p className="mt-1 text-sm text-slate-700">Configured: {item.configured ? 'Yes' : 'No'}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
