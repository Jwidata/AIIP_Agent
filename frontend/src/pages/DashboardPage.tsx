import { useEffect, useState } from 'react';
import { BarChartCard } from '../components/Charts';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { getCases } from '../services/api';
import { CaseSummary } from '../types';
import { percent, shortDate, titleCase } from '../utils/format';

export function DashboardPage() {
  const [cases, setCases] = useState<CaseSummary[]>([]);

  useEffect(() => {
    getCases().then(setCases).catch(() => setCases([]));
  }, []);

  const researchCount = cases.filter((item) => item.workflow_type === 'research').length;
  const patentCount = cases.filter((item) => item.workflow_type === 'patent').length;
  const reviewCount = cases.filter((item) => item.human_review_required).length;
  const distribution = ['research', 'patent'].map((key) => ({ label: titleCase(key), count: cases.filter((item) => item.workflow_type === key).length }));
  const confidence = [
    { label: 'Low', count: cases.filter((item) => item.confidence < 0.5).length },
    { label: 'Medium', count: cases.filter((item) => item.confidence >= 0.5 && item.confidence < 0.75).length },
    { label: 'High', count: cases.filter((item) => item.confidence >= 0.75).length }
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Institutional overview for research and patent opportunity assessments, evidence quality, and review governance. Demo labels remain explicit until live institutional data is available." />
      <div className="mb-5 grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-700">Operational View</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Decision support for pre-publication IP risk and post-filing commercialization action.</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-sm font-medium">Evaluate Research</p>
              <p className="mt-2 text-sm text-slate-300">Flag patent timing risk, novelty signals, commercialization paths, and evidence gaps before disclosure.</p>
            </div>
            <div className="rounded-2xl bg-cyan-700 p-5 text-white">
              <p className="text-sm font-medium">Evaluate Patent</p>
              <p className="mt-2 text-sm text-cyan-50">Assess licensing relevance, target industries, citation momentum, and whether outreach is justified.</p>
            </div>
          </div>
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-700">Current Posture</p>
          <div className="mt-4 space-y-4 text-sm text-slate-700">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-medium text-slate-950">Evidence discipline</p>
              <p className="mt-1">The platform separates local inputs, provenance, inferred opportunity, and missing evidence so recommendations remain reviewable.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="font-medium text-slate-950">Human review routing</p>
              <p className="mt-1">Cases with low confidence or weak evidence remain explicitly escalated rather than overclaimed.</p>
            </div>
          </div>
        </section>
      </div>
      <div className="card-grid">
        <StatCard label="Total assessments" value={String(cases.length)} hint="Saved local cases across research and patent workflows." />
        <StatCard label="Research assessments" value={String(researchCount)} hint="Research outputs screened for novelty, IP timing, and commercialization." tone="green" />
        <StatCard label="Patent assessments" value={String(patentCount)} hint="Patent cases screened for commercialization and outreach potential." tone="blue" />
        <StatCard label="Cases needing review" value={String(reviewCount)} hint="Cases currently gated for TTO or legal review." tone="amber" />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <BarChartCard title="Decision Distribution" data={distribution} xKey="label" barKey="count" emptyMessage="Demo: no assessment distribution yet." />
        <BarChartCard title="Confidence Distribution" data={confidence} xKey="label" barKey="count" emptyMessage="Demo: no confidence distribution yet." />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <section className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-card">
          <h3 className="text-lg font-semibold">Case Pipeline</h3>
          {cases.length ? (
            <div className="mt-4 space-y-3">
              {cases.slice(0, 6).map((item) => (
                <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-slate-950">{item.title}</p>
                    <span className="text-xs text-slate-500">{shortDate(item.created_at)}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{item.decision}</p>
                  <p className="mt-2 text-xs text-slate-500">Confidence {percent(item.confidence)} • Evidence {percent(item.evidence_coverage)}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No cases yet" description="Run a research or patent evaluation to populate the institutional pipeline. Demo charts remain empty until saved cases exist." />
          )}
        </section>
        <section className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-card">
          <h3 className="text-lg font-semibold">Opportunity Summary</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-900">Primary workflows</p>
              <p className="mt-2 text-sm text-slate-600">Evaluate research before publication and evaluate patents for licensing, startup, or outreach potential.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm font-medium text-slate-900">Evidence posture</p>
              <p className="mt-2 text-sm text-slate-600">Results separate verified evidence, AI reasoning, missing evidence, and human governance actions.</p>
            </div>
            <div className="rounded-2xl bg-blue-50 p-4">
              <p className="text-sm font-medium text-slate-900">Commercialization focus</p>
              <p className="mt-2 text-sm text-slate-600">Target industries, company fit, business models, and outreach rationale are surfaced together.</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-sm font-medium text-slate-900">Review governance</p>
              <p className="mt-2 text-sm text-slate-600">Low-confidence and weak-evidence cases are explicitly escalated for human review.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
