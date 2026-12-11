import { createBrowserRouter, Navigate } from 'react-router'
import { PlainLayout, TabLayout } from './layouts/AppShell'
import AdminLayout from './layouts/AdminLayout'
import { RequireRole } from './utils/auth'
import LoginPage from './pages/login/login'
import HomePage from './pages/home/home'
import DashboardPage from './pages/admin/dashboard/dashboard'
import Placeholder from './pages/placeholder/placeholder'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  {
    element: <PlainLayout />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },


  {
    path: '/admin',
    element: (
      <RequireRole role="manager">
        <AdminLayout />
      </RequireRole>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'persetujuan', element: <Placeholder title="Kotak Persetujuan" back={false} /> },
      { path: 'batch', element: <Placeholder title="Stok & Batch" back={false} /> },
      { path: 'suhu', element: <Placeholder title="Monitoring Suhu" back={false} /> },
      { path: 'log', element: <Placeholder title="Log Aktivitas" back={false} /> },
      { path: 'chat', element: <Placeholder title="Chat Agen" back={false} /> },
      { path: 'laporan', element: <Placeholder title="Laporan" back={false} /> },
    ],
  },

  // ===== Staf: aplikasi HP =====
  {
    path: '/app',
    element: (
      <RequireRole role="staff">
        <TabLayout />
      </RequireRole>
    ),
    children: [
      { index: true, element: <Navigate to="beranda" replace /> },
      { path: 'beranda', element: <HomePage /> },
      { path: 'batch', element: <Placeholder title="Stok & batch" /> },
      { path: 'suhu', element: <Placeholder title="Catat suhu" /> },
      { path: 'profil', element: <Placeholder title="Profil" /> },
    ],
  },

  { path: '*', element: <Navigate to="/login" replace /> },
])