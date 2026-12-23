import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import BrandFigures from './BrandFigures.tsx'
import Navbar from './Navbar.tsx'
import {
  footerContactLinks,
  footerPolicyLinks,
  marketingCareerLinks,
  marketingFooterGroups,
  marketingShellContent,
} from '../data/navigation.ts'
import '../styles/marketing-pages.css'

interface SiteLogoProps {
  footer?: boolean
}

function SiteLogo({ footer = false }: SiteLogoProps) {
  return (
    <Link
      aria-label="NammaQA home"
      className={`native-site__logo${footer ? ' native-site__logo--footer' : ''}`}
      to="/"
    >
      <BrandFigures className="native-site__mark" />
      <span>NAMMAQA</span>
    </Link>
  )
}

function SiteHeader() {
  const [careerOpen, setCareerOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const careerLinks = marketingCareerLinks

  function closeMenus() {
    setCareerOpen(false)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <div className="native-site__announcement">
        {marketingShellContent.announcement.first} <b>{marketingShellContent.announcement.cities[0]}</b> &amp; <b>{marketingShellContent.announcement.cities[1]}</b>
        <span aria-hidden="true">◆</span>
        {marketingShellContent.announcement.second}
      </div>
      <header className="native-site__header">
        <div className="native-site__header-wrap">
          <SiteLogo />
          <nav aria-label="Main navigation" className="native-site__menu">
            <Link onClick={closeMenus} to="/">Home</Link>
            <div className={`native-site__career${careerOpen ? ' is-open' : ''}`}>
              <button
                aria-expanded={careerOpen}
                className="native-site__career-trigger"
                onClick={() => setCareerOpen((open) => !open)}
                type="button"
              >
                Career <ChevronIcon />
              </button>
              <div className="native-site__dropdown">
                {careerLinks.map(({ description, label, to }) => (
                  <Link key={label} onClick={closeMenus} to={to}>
                    {label}<small>{description}</small>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              onClick={closeMenus}
              to="/events"
            >
              Events
            </Link>
            <Link onClick={closeMenus} to="/blog">Blog</Link>
            <Link onClick={closeMenus} to="/contact">Reach out</Link>
            <Link className="native-site__enquiry" onClick={closeMenus} to="/contact">Enquiry</Link>
          </nav>
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="native-site__burger"
            onClick={() => setMobileMenuOpen((open) => !open)}
            type="button"
          >
            <span />
          </button>
        </div>
        <nav
          aria-label="Mobile navigation"
          className={`native-site__mobile-menu${mobileMenuOpen ? ' is-open' : ''}`}
        >
          <Link onClick={closeMenus} to="/">Home</Link>
          <Link onClick={closeMenus} to="/courses">nAcademy</Link>
          <Link onClick={closeMenus} to="/jobs">nJobs</Link>
          <Link onClick={closeMenus} to="/interview-insights">Interview Insights</Link>
          <Link onClick={closeMenus} to="/store">nStore</Link>
          <Link onClick={closeMenus} to="/events">Events</Link>
          <Link onClick={closeMenus} to="/blog">Blog</Link>
          <Link onClick={closeMenus} to="/contact">Reach out</Link>
          <Link className="native-site__enquiry" onClick={closeMenus} to="/contact">Enquiry</Link>
        </nav>
      </header>
    </>
  )
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="native-site__chevron" fill="none" viewBox="0 0 24 24">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
    </svg>
  )
}

function SocialLinks() {
  return (
    <div className="native-site__socials">
      <a aria-label="Instagram" href="https://www.instagram.com/nammaqa">
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          <rect height="18" rx="5" stroke="currentColor" strokeWidth="2" width="18" x="3" y="3" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" fill="currentColor" r="1" />
        </svg>
      </a>
      <a aria-label="LinkedIn" href="https://www.linkedin.com/company/nammaqa">
        <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 10.9 21 14v7h-4v-6.2c0-1.48-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.29V21H9V9Z" />
        </svg>
      </a>
      <a aria-label="YouTube" href="https://www.youtube.com/@NammaQA">
        <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12ZM10 15V9l5 3-5 3Z" />
        </svg>
      </a>
      <a aria-label="Facebook" href="https://www.facebook.com/nammaqa">
        <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
        </svg>
      </a>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="native-site__footer" id="footer">
      <div className="native-site__wrap">
        <div className="native-site__footer-grid">
          <div className="native-site__footer-about">
            <SiteLogo footer />
            <p>{marketingShellContent.footerDescription}</p>
            <SocialLinks />
          </div>
          {marketingFooterGroups.map(({ links, title }) => (
            <div className="native-site__footer-column" key={title}>
              <h2>{title}</h2>
              {links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
            </div>
          ))}
          <div className="native-site__footer-column">
            <h2>{marketingShellContent.reachUs}</h2>
            {footerContactLinks.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
          </div>
        </div>
        <div className="native-site__footer-bottom">
          <span>{marketingShellContent.copyright}</span>
          <span>{footerPolicyLinks.map(({ label, to }, index) => <span key={to}>{index > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</span>
        </div>
      </div>
    </footer>
  )
}

interface MarketingPageHeroProps {
  current: string
  eyebrow: string
  lede?: string
  title: string
}

export function MarketingPageHero({ current, eyebrow, lede, title }: MarketingPageHeroProps) {
  return (
    <section className="native-page-hero">
      <div className="native-page-hero__wrap">
        <div className="native-page-hero__crumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span aria-current="page">{current}</span>
        </div>
        <span className="native-page-hero__eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lede && <p className="native-page-hero__lede">{lede}</p>}
      </div>
    </section>
  )
}

interface MarketingPageLayoutProps {
  children: ReactNode
  variant?: 'interview'
}

function MarketingPageLayout({ children }: MarketingPageLayoutProps) {
  return (
    <>
      <Navbar platformOnly />
      <div className="native-site">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </>
  )
}

export default MarketingPageLayout
