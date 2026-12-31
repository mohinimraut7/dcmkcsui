import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';

const page = (load) => lazy(load);
const COMMON = {
  '/': page(() => import('./pages/dashboard/DashboardPage')),
  '/activities': page(() => import('./pages/dashboard/ActivitiesPage')),
  '/committees': page(() => import('./pages/committees/CommitteesPage')),
  '/committees/:id': page(() => import('./pages/committees/CommitteePage')),
  '/meetings': page(() => import('./pages/meetings/MeetingsPage')),
  '/meetings/:id': page(() => import('./pages/meeting/MeetingPage')),
  '/decisions': page(() => import('./pages/decisions/DecisionsPage')),
  '/decisions/:id': page(() => import('./pages/decisions/DecisionPage')),
  '/documents': page(() => import('./pages/documents/DocumentsPage')),
  '/password': page(() => import('./pages/admin/PasswordPage')),
};
const OFFICE = {
  '/handover': page(() => import('./pages/handover/HandoverPage')),
  '/departments': page(() => import('./pages/departments/DepartmentsPage')),
  '/reports': page(() => import('./pages/reports/ReportsPage')),
  '/reports/:kind': page(() => import('./pages/reports/ReportPage')),
  '/admin': page(() => import('./pages/admin/AdminPage')),
};

export default function Pages({ role }) {
  const pages = role === 'member' ? COMMON : { ...COMMON, ...OFFICE };
  return (
    <Routes>
      <Route element={<Layout />}>
        {Object.entries(pages).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
