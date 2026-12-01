import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { PreviewPage } from './components/common/PreviewPage'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { RequestsPage } from './features/requests/RequestsPage'
import { ApprovalsPage } from './features/approvals/ApprovalsPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="requests/*" element={<RequestsPage />} />
        <Route path="approvals" element={<ApprovalsPage />} />
        <Route path="visitor-passes" element={<PreviewPage title="Visitor passes" />} />
        <Route path="reports" element={<PreviewPage title="Reports" />} />
        <Route path="settings" element={<PreviewPage title="Settings" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
