import { Link } from 'react-router-dom'
import BrandFigures from './BrandFigures.jsx'
import {
  footerContactLinks,
  footerGroups,
  footerPolicyLinks,
  marketingShellContent,
  socialLinks,
} from '../data/navigation.js'

function Footer() {
  return (
    <footer className="nqa-footer" id="footer">
      <div className="nqa-wrap">
        <div className="nqa-footer-grid">
          <div>
            <Link className="nqa-brand nqa-footer-brand" to="/">
              <BrandFigures className="nqa-footer-mark" /><span>NAMMAQA</span>
            </Link>
            <p className="nqa-footer-about">{marketingShellContent.footerDescription}</p>
            <div className="nqa-socials">
              {socialLinks.map(({ label, text, href }) => <a href={href} aria-label={label} key={label}>{text}</a>)}
            </div>
          </div>
          {footerGroups.map(({ links, title }) => <div className="nqa-footer-column" key={title}><h5>{title}</h5>{links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}</div>)}
          <div className="nqa-footer-column"><h5>{marketingShellContent.reachUs}</h5>{footerContactLinks.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}</div>
        </div>
        <div className="nqa-footer-bottom">
          <span>{marketingShellContent.copyright}</span>
          <span>{footerPolicyLinks.map(({ label, to }, index) => <span key={to}>{index > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
