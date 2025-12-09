import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCredentials, selectAuthToken } from '../store/authSlice'
import { selectIsSidebarOpen, toggleSidebar } from '../store/uiSlice'
import Sidebar from '../components/Sidebar'
import { selectInventoryTotalValue } from '../store/inventorySlice'
import InventoryTable from '../components/InventoryTable'

const DashboardPage = () => {
  const dispatch = useDispatch()
  const token = useSelector(selectAuthToken)
  const isSidebarOpen = useSelector(selectIsSidebarOpen)
  const totalInventoryValue = useSelector(selectInventoryTotalValue)

  const handleLogout = () => {
    dispatch(clearCredentials())
  }

  const handleToggleSidebar = () => {
    dispatch(toggleSidebar())
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="page dashboard-page">
        <header className="page-header">
          <h1>Dashboard</h1>
          <div className="actions">
            <button type="button" onClick={handleToggleSidebar}>
              {isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
            </button>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        <section className="card">
          <h2>Total Inventory Value</h2>
          <p className="muted">
            ${totalInventoryValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
        </section>
        <section className="card">
          <h2>Welcome to NexSales</h2>
          <p className="muted">You have successfully logged in.</p>
        </section>
        <section className="card">
          <p>Auth token: {token}</p>
        </section>
        <section className="card">
          <h2>Analytics Overview</h2>
          <p className="muted">View detailed charts and metrics.</p>
          <Link className="primary-link" to="/dashboard/analytics">
            View Analytics
          </Link>
        </section>
        <InventoryTable />
      </main>
    </div>
  )
}

export default DashboardPage
