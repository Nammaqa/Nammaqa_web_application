import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import AllPagesModal from './AllPagesModal.tsx'
import NotificationDropdown from './NotificationDropdown.tsx'
import ProfileDropdown from './ProfileDropdown.tsx'
import Sidebar from './Sidebar.tsx'
import BrandFigures from './BrandFigures.tsx'
import {
  marketingShellContent,
  navigationLinks,
  platformPortalLink,
} from '../data/navigation.ts'
import '../styles/home.css'

interface PlatformNavbarProps {
  onOpenPages: () => void
}

function PlatformNavbar({ onOpenPages }: PlatformNavbarProps) {
  return (
    <div className="nqa-platform-nav">
      <div className="nqa-platform-nav-inner">
        <Link className="nqa-platform-logo" to="/" aria-label="NammaQA platform home">
          <BrandFigures className="nqa-platform-figures" />
          <span className="nqa-platform-word">NAMMAQA</span>
        </Link>
        <span className="nqa-platform-label">PLATFORM</span>
        <nav className="nqa-platform-links" aria-label="Platform navigation">
          {navigationLinks.map(({ label, platformLabel, to }) => (
            <NavLink end={to === '/'} key={to} to={to}>{platformLabel || label}</NavLink>
          ))}
          <Link className="nqa-platform-portal" to={platformPortalLink.to}>{platformPortalLink.label}</Link>
        </nav>
        <div className="nqa-platform-tools">
          <NotificationDropdown />
          <ProfileDropdown />
          <button className="nqa-all-pages-button" type="button" onClick={onOpenPages}>
            ▦ <span>All pages</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function Navbar({ platformOnly = false }) {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [careerOpen, setCareerOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)
  const isAuthRoute =
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/forgot-password'

  return (
    <>
      <PlatformNavbar onOpenPages={() => setPagesOpen(true)} />
      {!platformOnly && !isAuthRoute && (
        <>
          <div className="nqa-announcement">
            {marketingShellContent.announcement.first} <b>{marketingShellContent.announcement.cities[0]}</b> &amp; <b>{marketingShellContent.announcement.cities[1]}</b>
            <span>•</span>{marketingShellContent.announcement.second}
          </div>
          <header className="nqa-site-header">
            <div className="nqa-wrap nqa-header-content">
              <Link className="nqa-brand" to="/" aria-label="NammaQA home">
                <BrandFigures className="nqa-brand-figures" />
                <span>NAMMAQA</span>
              </Link>
              <nav className="nqa-desktop-nav" aria-label="Main navigation">
                <NavLink to="/" end>Home</NavLink>
                <div className={`nqa-career-menu ${careerOpen ? 'open' : ''}`}>
                  <button type="button" onClick={() => setCareerOpen(!careerOpen)} aria-expanded={careerOpen}>
                    Career <span>⌄</span>
                  </button>
                  {careerOpen && (
                    <div className="nqa-career-dropdown">
                      <Link to="/courses" onClick={() => setCareerOpen(false)}>nAcademy <small>Courses &amp; diplomas</small></Link>
                      <Link to="/jobs" onClick={() => setCareerOpen(false)}>nJobs <small>Jobs updated daily</small></Link>
                      <Link to="/interview-insights" onClick={() => setCareerOpen(false)}>Interview Insights <small>Prep with real questions</small></Link>
                      <Link to="/store" onClick={() => setCareerOpen(false)}>nStore <small>Downloadable resources</small></Link>
                    </div>
                  )}
                </div>
                <NavLink to="/events">Events</NavLink>
                <NavLink to="/blog">Blog</NavLink>
                <NavLink to="/contact">Reach out</NavLink>
                <Link className="nqa-enquiry" to="/contact">Enquiry</Link>
              </nav>
              <button
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="nqa-menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                type="button"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
            {menuOpen && (
              <Sidebar
                onNavigate={() => setMenuOpen(false)}
                onOpenPages={() => {
                  setMenuOpen(false)
                  setPagesOpen(true)
                }}
              />
            )}
          </header>
        </>
      )}
      <AllPagesModal open={pagesOpen} onClose={() => setPagesOpen(false)} />
    </>
  )
}

export default Navbar
