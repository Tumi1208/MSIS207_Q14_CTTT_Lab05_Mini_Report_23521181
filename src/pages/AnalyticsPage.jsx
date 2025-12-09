import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ErrorBoundary from '../components/ErrorBoundary'
import SalesChart from '../components/SalesChart'

const AnalyticsContent = () => {
  const [shouldCrash, setShouldCrash] = useState(false)

  if (shouldCrash) {
    throw new Error('Simulated Crash')
  }

  return (
    <div className="page analytics-page">
      <h2>Analytics</h2>
      <p>Charts and metrics for NexSales will live here.</p>
      <SalesChart />
      <button type="button" className="ghost" onClick={() => setShouldCrash(true)}>
        Simulate Crash
      </button>
    </div>
  )
}

const AnalyticsPage = () => {
  const navigate = useNavigate()
  const handleBack = () => navigate('/dashboard')

  return (
    <div className="page analytics-page">
      <button type="button" className="back-link" onClick={handleBack}>
        ← Back to Dashboard
      </button>
      <ErrorBoundary fallback={<div className="card error">Something went wrong</div>}>
        <AnalyticsContent />
      </ErrorBoundary>
    </div>
  )
}

export default AnalyticsPage
