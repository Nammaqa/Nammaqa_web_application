import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { notificationItems as notifications } from '../data/navigation.ts'

function NotificationDropdown() {
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(notifications.length)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      if (!(event.target instanceof Node) || !dropdownRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [])

  return (
    <div className="nqa-dropdown-anchor" ref={dropdownRef}>
      <button
        className="nqa-icon-button"
        type="button"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open)
          setUnread(0)
        }}
      >
        <Bell size={19} />
        {unread > 0 && <span className="nqa-unread-count">{unread}</span>}
      </button>
      {open && (
        <section className="nqa-popover nqa-notification-popover" aria-label="Notifications">
          <h2>Notifications</h2>
          <div className="nqa-notification-list">
            {notifications.map(({ title, message, to }) => (
              <Link
                className="nqa-notification-row"
                to={to}
                key={title}
                onClick={() => setOpen(false)}
              >
                <span className="nqa-notification-dot" />
                <span><b>{title}</b><small>{message}</small></span>
              </Link>
            ))}
          </div>
          <Link className="nqa-notification-footer" to="/jobs" onClick={() => setOpen(false)}>
            Browse current openings <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
    </div>
  )
}

export default NotificationDropdown
