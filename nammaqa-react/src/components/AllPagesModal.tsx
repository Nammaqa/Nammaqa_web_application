import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pageGroups } from '../data/pageInventory.ts'

interface AllPagesModalProps {
  open: boolean
  onClose: () => void
}

function AllPagesModal({ open, onClose }: AllPagesModalProps) {
  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="nqa-modal-backdrop"
      role="presentation"
      onMouseDown={(event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="nqa-pages-modal" role="dialog" aria-modal="true" aria-labelledby="nqa-pages-title">
        <button className="nqa-modal-close" type="button" aria-label="Close sitemap" onClick={onClose}>
          <X size={20} />
        </button>
        <h2 id="nqa-pages-title">NammaQA — full sitemap</h2>
        <p>Explore NammaQA pages, inner pages and sub-pages in one place.</p>
        <div className="nqa-sitemap-grid">
          {pageGroups.map(({ title, pages }) => (
            <div className="nqa-sitemap-column" key={title}>
              <h3>{title}</h3>
              {pages.map(({ label, to, sub }) => (
                <Link
                  className={sub ? 'sub' : ''}
                  to={to}
                  key={`${to}-${label}`}
                  onClick={onClose}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="nqa-auth-journey">
          <b>Suggested journey — sign up to the end</b>
          <Link to="/signup" onClick={onClose}>1 · Sign up</Link>
          <span aria-hidden="true">→</span>
          <Link to="/login" onClick={onClose}>2 · Login</Link>
          <span aria-hidden="true">→</span>
          <Link to="/forgot-password" onClick={onClose}>Reset password</Link>
          <span aria-hidden="true">→</span>
          <Link to="/" onClick={onClose}>Explore NammaQA</Link>
          <span aria-hidden="true">→</span>
          <Link to="/courses" onClick={onClose}>Browse courses</Link>
        </div>
      </section>
    </div>
  )
}

export default AllPagesModal
