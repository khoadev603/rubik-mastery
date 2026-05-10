import { Navigate, Route, Routes } from 'react-router-dom'
import { RubikPage } from './pages/RubikPage'
import { SplashPage } from './pages/SplashPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashPage />} />
      <Route path="/rubik" element={<RubikPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
