import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { PageHeader } from '../components/PageHeader';
import { getBriefing } from '../services/api';
import { Briefing } from '../types';

function BriefingList({ title, items }: { title: string; items: string[] }) {
  return <Card><h3 className="text-lg font-semibold">{title}</h3><ul className="mt-4 space-y-2 text-sm text-slate-700">{items.map((item) => <li key={item}>• {item}</li>)}</ul></Card>;
}

export function BriefingPage() {
  const [briefing, setBriefing] = useState<Briefing | null>(null);
  useEffect(() => { getBriefing().then(setBriefing).catch(() => setBriefing(null)); }, []);
  if (!briefing) return <PageHeader title="Weekly / Monthly TTO Briefing" description="Briefing data is unavailable." />;

  return (
    <div>
      <PageHeader title="Weekly / Monthly TTO Briefing" description="Briefing-style summary of high-potential technologies, evidence gaps, review queue, and outreach leads." />
      <div className="grid gap-5 xl:grid-cols-2">
        <BriefingList title="High-Potential Technologies" items={briefing.high_potential_technologies} />
        <BriefingList title="Weak-Evidence Cases" items={briefing.weak_evidence_cases} />
        <BriefingList title="Cases Requiring Review" items={briefing.cases_requiring_review} />
        <BriefingList title="Possible Outreach Targets" items={briefing.possible_outreach_targets} />
        <BriefingList title="Recent Patent Opportunities" items={briefing.recent_patent_opportunities} />
        <BriefingList title="Market Signals" items={briefing.market_signals} />
      </div>
    </div>
  );
}
