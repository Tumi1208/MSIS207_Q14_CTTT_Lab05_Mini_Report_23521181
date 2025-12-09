import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsSidebarOpen } from '../store/uiSlice'

const Sidebar = () => {
  const isSidebarOpen = useSelector(selectIsSidebarOpen)

  return (
    <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-inner">
        <div className="sidebar-brand">NexSales</div>
        <nav className="sidebar-nav">
          <Link to="/dashboard" className="sidebar-link">
            Dashboard
          </Link>
          <Link to="/dashboard/analytics" className="sidebar-link">
            Analytics
          </Link>
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
