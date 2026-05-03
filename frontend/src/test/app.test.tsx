import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

vi.mock('../services/api', () => ({
  getCases: vi.fn().mockResolvedValue([]),
  getBriefing: vi.fn().mockResolvedValue({
    high_potential_technologies: ['Demo'],
    weak_evidence_cases: ['Demo'],
    cases_requiring_review: ['Demo'],
    possible_outreach_targets: ['Demo'],
    recent_patent_opportunities: ['Demo'],
    market_signals: ['Demo']
  }),
  getStatus: vi.fn().mockResolvedValue({
    backend_status: 'ok',
    openai_configured: false,
    database_status: 'connected',
    organization_name: 'OVGU Innovation Transfer OS',
    configured_sources: []
  }),
  getEvidenceStatus: vi.fn().mockResolvedValue([]),
  getCase: vi.fn().mockResolvedValue(null),
  patchReviewState: vi.fn(),
  evaluateResearch: vi.fn(),
  evaluatePatent: vi.fn()
}));

function renderRoute(route: string) {
  window.history.pushState({}, 'Test', route);
  render(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>);
}

test('dashboard renders', async () => {
  renderRoute('/dashboard');
  expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
});

test('research form renders', async () => {
  renderRoute('/evaluate-research');
  expect(await screen.findByRole('heading', { name: 'Evaluate Research' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Run Research Evaluation' })).toBeInTheDocument();
});

test('patent form renders', async () => {
  renderRoute('/evaluate-patent');
  expect(await screen.findByRole('heading', { name: 'Evaluate Patent' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Run Patent Evaluation' })).toBeInTheDocument();
});

test('empty cases state renders', async () => {
  renderRoute('/cases');
  expect(await screen.findByRole('heading', { name: 'Cases' })).toBeInTheDocument();
  expect(await screen.findByText('No matching cases')).toBeInTheDocument();
});

test('settings route renders', async () => {
  renderRoute('/settings');
  expect(await screen.findByRole('heading', { name: 'Settings / API Status' })).toBeInTheDocument();
});
