import { NavLink } from 'react-router-dom'
import NotificationDropdown from './NotificationDropdown.jsx'
import ProfileDropdown from './ProfileDropdown.jsx'
import { navigationLinks } from '../data/navigation.js'

function Sidebar({ onNavigate, onOpenPages }) {
  return (
    <nav className="mobile-navigation" aria-label="Mobile navigation">
      {navigationLinks.map(({ label, to }) => (
        <NavLink key={to} to={to} onClick={onNavigate}>
          {label}
        </NavLink>
      ))}
      <div className="nqa-mobile-tools">
        <NotificationDropdown />
        <ProfileDropdown />
        <button className="nqa-all-pages-button" type="button" onClick={onOpenPages}>▦ <span>All pages</span></button>
      </div>
    </nav>
  )
}

export default Sidebar
