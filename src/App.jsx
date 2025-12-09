import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProtectedRoute from './components/ProtectedRoute'
import ThemeToggle from './components/ThemeToggle'
import ToastNotification from './components/ToastNotification'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import './App.css'
import { selectIsDarkMode } from './store/uiSlice'

const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))

const App = () => {
  const isDarkMode = useSelector(selectIsDarkMode)

  useEffect(() => {
    const body = document.body
    if (isDarkMode) {
      body.classList.add('dark-mode')
    } else {
      body.classList.remove('dark-mode')
    }
  }, [isDarkMode])

  return (
    <>
      <div className="app-shell">
        <header className="app-header">
          <h1 className="brand">NexSales Enterprise Dashboard</h1>
          <ThemeToggle />
        </header>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/analytics"
            element={
              <ProtectedRoute>
                <Suspense fallback={<div className="card">Loading analytics...</div>}>
                  <AnalyticsPage />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
      <ToastNotification />
    </>
  )
}

export default App
