import { NavLink, Outlet } from 'react-router-dom';
import { organizationName } from '../utils/constants';

const links = [
  ['Dashboard', '/dashboard'],
  ['Evaluate Research', '/evaluate-research'],
  ['Evaluate Patent', '/evaluate-patent'],
  ['Cases', '/cases'],
  ['Publications', '/publications'],
  ['Patents', '/patents'],
  ['Evidence Sources', '/evidence-sources'],
  ['Briefing', '/briefing'],
  ['Settings', '/settings']
];

export function Layout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.12),_transparent_28%),linear-gradient(180deg,_#f8fbff,_#eef4f8)] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-5 md:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-700">Institutional Decision Support</p>
              <h1 className="mt-2 text-2xl font-semibold leading-tight text-slate-950">{organizationName}</h1>
              <p className="mt-1 max-w-3xl text-sm text-slate-600">Research, patent, evidence, and commercialization command center for university technology transfer teams.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <p className="font-medium text-slate-900">Workflow Pairing</p>
                <p className="mt-1 text-slate-600">Research screening and patent commercialization in one local stack.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <p className="font-medium text-slate-900">Governance</p>
                <p className="mt-1 text-slate-600">Confidence caps, evidence gaps, provenance, and human review routing.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
                <p className="font-medium text-slate-900">Local-First</p>
                <p className="mt-1 text-slate-600">SQLite persistence and OpenAI-assisted reasoning without a dedicated institutional model.</p>
              </div>
            </div>
          </div>
          <nav className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {links.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${isActive ? 'border-cyan-700 bg-cyan-700 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:text-cyan-800'}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
