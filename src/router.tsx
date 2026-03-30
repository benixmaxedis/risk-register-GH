import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/app-layout'
import { DashboardPage } from '@/pages/dashboard-page'
import { RisksPage } from '@/pages/risks-page'
import { RiskDetailPage } from '@/pages/risk-detail-page'
import { RiskFormPage } from '@/pages/risk-form-page'
import { SettingsPage } from '@/pages/settings-page'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'risks', element: <RisksPage /> },
      { path: 'risks/new', element: <RiskFormPage /> },
      { path: 'risks/:id', element: <RiskDetailPage /> },
      { path: 'risks/:id/edit', element: <RiskFormPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
