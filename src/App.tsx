import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { OpportunitiesPage } from '@/pages/OpportunitiesPage';
import { TendersPage } from '@/pages/TendersPage';
import { ClientsPage } from '@/pages/ClientsPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { AdminPage } from '@/pages/AdminPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export default function App() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/opportunities" element={<OpportunitiesPage />} />
      <Route path="/status/:status" element={<OpportunitiesPage />} />
      <Route path="/tenders" element={<TendersPage />} />
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/my-pipeline" element={<OpportunitiesPage />} />
      <Route path="/team" element={<AnalyticsPage />} />
      <Route path="/at-risk" element={<OpportunitiesPage />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>;
}
