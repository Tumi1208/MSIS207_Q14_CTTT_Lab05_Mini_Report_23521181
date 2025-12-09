import { useSelector } from 'react-redux'
import { selectNotifications } from '../store/uiSlice'

const ToastNotification = () => {
  const notifications = useSelector(selectNotifications)

  if (!notifications.length) return null

  return (
    <div className="toast-container" aria-live="polite">
      {notifications.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type || 'info'}`}>
          {toast.message}
        </div>
      ))}
    </div>
  )
}

export default ToastNotification
