import type { FormEventHandler, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import BrandFigures from './BrandFigures.tsx'

interface AuthPageLayoutProps {
  welcomeTitle: string
  welcomeHighlight: string
  welcomeCopy: string
  benefits: string[]
  steps: string[]
  formTitle: string
  formIntro: ReactNode
  onSubmit: FormEventHandler<HTMLFormElement>
  children: ReactNode
  activeStep?: number
  backTo?: string
  backLabel?: string
  showFormHeading?: boolean
  showFormIntro?: boolean
  formAriaLabel?: string
}

function AuthPageLayout({
  welcomeTitle,
  welcomeHighlight,
  welcomeCopy,
  benefits,
  steps,
  formTitle,
  formIntro,
  onSubmit,
  children,
  activeStep = 0,
  backTo = '/',
  backLabel = '← Back to site',
  showFormHeading = true,
  showFormIntro = true,
  formAriaLabel,
}: AuthPageLayoutProps) {
  return (
    <div className="login-page">
      <header className="login-topbar">
        <div className="login-topbar-inner">
          <Link className="nqa-brand" to="/" aria-label="NammaQA home">
            <BrandFigures className="nqa-brand-mark" />
            <span>NAMMAQA</span>
          </Link>
          <Link className="login-back-link" to={backTo}>{backLabel}</Link>
        </div>
      </header>

      <main className="login-main">
        <section className="login-welcome" aria-labelledby="login-welcome-title">
          <div className="login-welcome-inner">
            <BrandFigures className="login-hero-mark" />
            <h1 id="login-welcome-title">
              {welcomeTitle}
              <span>{welcomeHighlight}</span>
            </h1>
            <p className="login-welcome-copy">{welcomeCopy}</p>
            <ul className="login-benefits">
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <span><Check size={17} aria-hidden="true" /></span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="login-form-panel" aria-label={formTitle}>
          <form
            aria-label={formAriaLabel || formTitle}
            className="login-form-card"
            noValidate
            onSubmit={onSubmit}
          >
            <ol className="login-steps" aria-label={`${formTitle} steps`}>
              {steps.map((step, index) => (
                <li
                  aria-current={index === activeStep ? 'step' : undefined}
                  className={index < activeStep ? 'is-done' : ''}
                  key={step}
                >
                  <span>{index + 1}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
            {showFormHeading && formTitle && <h2>{formTitle}</h2>}
            {showFormIntro && formIntro && (
              <p className="login-form-intro">{formIntro}</p>
            )}
            {children}
          </form>
        </section>
      </main>
    </div>
  )
}

export default AuthPageLayout
