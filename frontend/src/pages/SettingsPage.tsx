import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';
import { getStatus } from '../services/api';
import { ApiStatus } from '../types';
import { disclaimer } from '../utils/constants';

export function SettingsPage() {
  const [status, setStatus] = useState<ApiStatus | null>(null);
  useEffect(() => { getStatus().then(setStatus).catch(() => setStatus(null)); }, []);

  return (
    <div className="space-y-5">
      <PageHeader title="Settings / API Status" description="Backend status, API configuration, local database posture, organization naming, and operational disclaimers." />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold">System Status</h3>
          <p className="mt-3 text-sm text-slate-700">Backend: {status?.backend_status || 'unreachable'}</p>
          <p className="mt-2 text-sm text-slate-700">OpenAI API key: {status ? (status.openai_configured ? 'configured' : 'missing') : 'unknown'}</p>
          <p className="mt-2 text-sm text-slate-700">Database: {status?.database_status || 'unknown'}</p>
          <p className="mt-2 text-sm text-slate-700">Organization: {status?.organization_name || 'OVGU Innovation Transfer OS'}</p>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Disclaimer</h3>
          <p className="mt-3 text-sm text-slate-700">{disclaimer}</p>
        </Card>
      </div>
    </div>
  );
}
