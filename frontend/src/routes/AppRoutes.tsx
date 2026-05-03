import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { BriefingPage } from '../pages/BriefingPage';
import { CaseDetailPage } from '../pages/CaseDetailPage';
import { CasesPage } from '../pages/CasesPage';
import { DashboardPage } from '../pages/DashboardPage';
import { EvaluatePatentPage } from '../pages/EvaluatePatentPage';
import { EvaluateResearchPage } from '../pages/EvaluateResearchPage';
import { EvidenceSourcesPage } from '../pages/EvidenceSourcesPage';
import { PatentDetailPage } from '../pages/PatentDetailPage';
import { PatentsPage } from '../pages/PatentsPage';
import { PublicationDetailPage } from '../pages/PublicationDetailPage';
import { PublicationsPage } from '../pages/PublicationsPage';
import { SettingsPage } from '../pages/SettingsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/evaluate-research" element={<EvaluateResearchPage />} />
        <Route path="/evaluate-patent" element={<EvaluatePatentPage />} />
        <Route path="/cases" element={<CasesPage />} />
        <Route path="/cases/:id" element={<CaseDetailPage />} />
        <Route path="/publications" element={<PublicationsPage />} />
        <Route path="/publications/:id" element={<PublicationDetailPage />} />
        <Route path="/patents" element={<PatentsPage />} />
        <Route path="/patents/:id" element={<PatentDetailPage />} />
        <Route path="/evidence-sources" element={<EvidenceSourcesPage />} />
        <Route path="/briefing" element={<BriefingPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
