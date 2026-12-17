import { Navigate, Route, Routes } from 'react-router-dom'
import CiperaPresalePage from './pages/CiperaPresalePage'

export default function PresaleRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CiperaPresalePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
