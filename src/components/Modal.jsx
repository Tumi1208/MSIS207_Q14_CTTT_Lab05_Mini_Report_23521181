import { createPortal } from 'react-dom'

const Modal = ({ isOpen, title, children, onClose, actions }) => {
  if (!isOpen) return null

  return createPortal(
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <header className="modal-header">
          <h3>{title}</h3>
          <button type="button" className="ghost" onClick={onClose}>
            Close
          </button>
        </header>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">{actions}</div>
      </div>
    </div>,
    document.body,
  )
}

export default Modal
