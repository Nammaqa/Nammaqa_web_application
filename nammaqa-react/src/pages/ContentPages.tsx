import { useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent, MouseEvent } from 'react'
import { ArrowRight, Check, ChevronDown, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  faqs,
  feePlans,
  galleryMoments,
  staticContentPages,
  testimonials,
  trainers,
} from '../data/contentPages.ts'
import '../styles/additional-pages.css'

export function Trainers() {
  const content = staticContentPages.trainers
  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-lede">{content.lede}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <div className="trainer-grid">
          {trainers.map((trainer, index) => (
            <article className="trainer-card" key={trainer.name}>
              <span className={`trainer-card__avatar trainer-card__avatar--${index % 5}`}>{trainer.initials}</span>
              <p className="content-eyebrow">{content.cardEyebrow}</p>
              <h2>{trainer.name}</h2><p className="trainer-card__role">{trainer.role}</p><p>{trainer.detail}</p>
            </article>
          ))}
        </div>
        <div className="content-cta"><div><p className="content-eyebrow">{content.calloutEyebrow}</p><h2>{content.calloutTitle}</h2></div><Link className="content-button" to="/contact">{content.calloutAction} <ArrowRight size={16} /></Link></div>
      </div></section>
    </main>
  )
}

export function FAQ() {
  const [query, setQuery] = useState('')
  const [openQuestion, setOpenQuestion] = useState(0)
  const content = staticContentPages.faq
  const visibleFaqs = useMemo(() => {
    const term = query.trim().toLowerCase()
    return faqs.filter(({ answer, question }) => !term || `${question} ${answer}`.toLowerCase().includes(term))
  }, [query])

  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-lede">{content.lede}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap faq-wrap">
        <label className="content-search faq-search">
          <span className="visually-hidden">Search frequently asked questions</span>
          <input onChange={(event) => {
            setQuery(event.target.value)
            setOpenQuestion(-1)
          }} placeholder={content.searchPlaceholder} value={query} />
        </label>
        <div className="faq-list">
          {visibleFaqs.map(({ answer, question }, index) => {
            const isOpen = openQuestion === index
            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                <h2>
                  <button aria-expanded={isOpen} onClick={() => setOpenQuestion(isOpen ? -1 : index)} type="button">
                    {question}<ChevronDown size={20} />
                  </button>
                </h2>
                {isOpen && <p>{answer}</p>}
              </article>
            )
          })}
          {visibleFaqs.length === 0 && <p className="content-empty">{content.emptyState}</p>}
        </div>
        <div className="content-cta"><div><p className="content-eyebrow">{content.calloutEyebrow}</p><h2>{content.calloutTitle}</h2></div><Link className="content-button" to="/contact">{content.calloutAction} <ArrowRight size={16} /></Link></div>
      </div></section>
    </main>
  )
}

export function Fees() {
  const content = staticContentPages.fees
  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-lede">{content.lede}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <section className="fees-panel">
          <div className="section-heading"><div><p className="content-eyebrow">{content.tableEyebrow}</p><h2>{content.tableTitle}</h2></div><p>{content.tableDescription}</p></div>
          <div className="fees-table-scroll"><table className="fees-table">
            <thead><tr><th>Program</th><th>Duration</th><th>Fee (incl. GST)</th><th>EMI</th></tr></thead>
            <tbody>{feePlans.map((plan) => <tr key={plan.program}><th scope="row">{plan.program}</th><td>{plan.duration}</td><td>{plan.fee}</td><td><span className="fee-yes">{plan.emi}</span></td></tr>)}</tbody>
          </table></div>
        </section>
        <div className="legal-grid fees-details">
          <section className="content-card"><h2>{content.refundTitle}</h2><ul>
            {content.refunds.map((refund) => <li key={refund}>{refund}</li>)}
          </ul></section>
          <section className="content-card"><h2>{content.paymentTitle}</h2><p>{content.paymentDescription}</p><Link className="content-button" to="/contact">{content.paymentAction} <ArrowRight size={16} /></Link></section>
        </div>
      </div></section>
    </main>
  )
}

export function Testimonials() {
  const content = staticContentPages.testimonials
  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <p className="content-lede">{content.lede}</p>
        <div className="review-overview"><strong>{content.rating}</strong><span>★★★★★<small>{content.ratingNote}</small></span><b>{content.partners}</b></div>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={item.name}>
              <div className="testimonial-card__rating">★★★★★ <span>Verified</span></div>
              <p>“{item.quote}”</p>
              <div className="testimonial-card__person"><span className={`trainer-card__avatar trainer-card__avatar--${index % 5}`}>{item.initials}</span><span><b>{item.name}</b><small>{item.role}</small></span></div>
            </article>
          ))}
        </div>
        <div className="content-cta"><div><p className="content-eyebrow">{content.ctaEyebrow}</p><h2>{content.ctaTitle}</h2></div><Link className="content-button" to="/courses">{content.ctaAction} <ArrowRight size={16} /></Link></div>
      </div></section>
    </main>
  )
}

export function Gallery() {
  const [selectedMoment, setSelectedMoment] = useState<string | null>(null)
  const content = staticContentPages.gallery
  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p><h1>{content.title}</h1>
        <p className="content-lede">{content.lede}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <div className="gallery-grid">
          {galleryMoments.map((moment, index) => (
            <button aria-label={`View ${moment}`} className={`gallery-tile gallery-tile--${index % 6}`} key={moment} onClick={() => setSelectedMoment(moment)} type="button">
              <span className="gallery-tile__shape" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><b>{moment}</b>
            </button>
          ))}
        </div>
      </div></section>
      {selectedMoment && <div className="content-modal-backdrop" onMouseDown={(event: MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) setSelectedMoment(null)
      }}><section aria-label={selectedMoment} aria-modal="true" className="gallery-lightbox" role="dialog">
        <button aria-label="Close image" className="content-modal__close" onClick={() => setSelectedMoment(null)} type="button"><X size={20} /></button>
        <span className="gallery-lightbox__art">{String(galleryMoments.indexOf(selectedMoment) + 1).padStart(2, '0')}</span><h2>{selectedMoment}</h2><p>{content.preview}</p>
      </section></div>}
    </main>
  )
}

interface CommunityPageProps {
  kind: 'nademundhe' | 'bowizzy'
}

export function CommunityPage({ kind }: CommunityPageProps) {
  const isBowizzy = kind === 'bowizzy'
  const content = staticContentPages.community[isBowizzy ? 'bowizzy' : 'nademundhe']

  return (
    <main className={`content-page community-page${isBowizzy ? ' community-page--bowizzy' : ''}`}>
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="content-lede">{content.description}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <div className="community-intro"><div className="community-emblem">{isBowizzy ? 'B' : 'N'}</div><div><h2>{content.introTitle}</h2><p>{content.intro}</p></div></div>
        <div className="feature-grid">
          {content.features.map(([heading, detail], index) => <article className="community-feature" key={heading}><span>0{index + 1}</span><h3>{heading}</h3><p>{detail}</p></article>)}
        </div>
        <div className="content-cta"><div><p className="content-eyebrow">{content.ctaEyebrow}</p><h2>{content.ctaTitle}</h2></div><Link className="content-button" to={isBowizzy ? '/playgrounds' : '/events'}>{content.ctaAction} <ArrowRight size={16} /></Link></div>
      </div></section>
    </main>
  )
}

interface LegalPageProps {
  kind: 'privacy' | 'terms'
}

export function LegalPage({ kind }: LegalPageProps) {
  const { legal } = staticContentPages
  const page = legal.pages[kind]
  return (
    <main className="content-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="content-lede">{page.description}</p><p className="legal-updated">{legal.updated}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap legal-content">
        {page.sections.map(([title, text]) => <section className="legal-section" key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <p className="legal-contact">{legal.contactLabel} <a href="mailto:enquiry@nammaqa.com">enquiry@nammaqa.com</a></p>
      </div></section>
    </main>
  )
}

export function AuthJourney() {
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({ name: '', username: '', email: '', mobile: '' })
  const [otpSent, setOtpSent] = useState(false)
  const [message, setMessage] = useState('')
  const [password, setPassword] = useState('')
  const [passwordSaved, setPasswordSaved] = useState(false)
  const content = staticContentPages.authJourney

  function updateProfile(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setProfile((current) => ({ ...current, [name]: value }))
  }

  function submitSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep(1)
  }

  function verifyAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (formData.get('emailOtp') !== '123456' || formData.get('mobileOtp') !== '123456') {
      setMessage('Enter the demo code 123456 in both verification fields.')
      return
    }

    setMessage('Email and mobile verified in this local prototype.')
    setStep(2)
  }

  function sendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setOtpSent(true)
    setMessage('Demo code: 123456. No real SMS is sent.')
  }

  function createPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordSaved(true)
    setMessage('Password saved for this demo session only.')
  }

  return (
    <main className="auth-journey-page">
      <header className="auth-journey-header"><Link to="/">NAMMAQA</Link><Link to="/">← Back to site</Link></header>
      <section className="auth-journey-content">
        <p className="content-eyebrow">{content.eyebrow}</p><h1>{content.title}</h1>
        <p className="content-lede">{content.description}</p>
        <nav aria-label="Account journey stages" className="journey-stepper">
          {content.steps.map((label, index) => <button aria-current={step === index ? 'step' : undefined} className={step === index ? 'is-active' : ''} key={label} onClick={() => {
            setStep(index)
            setMessage('')
          }} type="button"><b>{index + 1}</b><span>{label}</span></button>)}
        </nav>
        <p className="journey-prototype-note">{content.prototypeNote}</p>
        <section className="journey-card">
          {step === 0 && <form className="content-form" onSubmit={submitSignup}>
            <h2>Create your account</h2><p>Pick a username and we&apos;ll verify your email and mobile next. No password needed yet.</p>
            <label>Full name<input autoComplete="name" name="name" onChange={updateProfile} required value={profile.name} /></label>
            <label>Create username / ID <small>3–20 characters · letters, numbers, dot or underscore.</small><input autoComplete="username" minLength={3} name="username" onChange={updateProfile} pattern="[A-Za-z0-9._]{3,20}" required value={profile.username} /></label>
            <label>Email<input autoComplete="email" name="email" onChange={updateProfile} required type="email" value={profile.email} /></label>
            <label>Mobile number<input autoComplete="tel" name="mobile" onChange={updateProfile} required type="tel" value={profile.mobile} /></label>
            <label className="journey-checkbox"><input required type="checkbox" /> I agree to the <Link to="/terms">Terms</Link> &amp; <Link to="/privacy">Privacy Policy</Link>.</label>
            <button className="content-button" type="submit">Continue <ArrowRight size={16} /></button><p>Already have an account? <Link to="/login">Log in</Link></p>
          </form>}
          {step === 1 && <form className="content-form" onSubmit={verifyAccount}>
            <h2>Verify it&apos;s you</h2><p>Enter the 6-digit codes sent to your email and mobile. This prototype does not send real SMS/email.</p>
            <label>Email verification <small>Sent to {profile.email || 'your email'} · demo code 123456</small><input aria-label="Email verification code" inputMode="numeric" maxLength={6} name="emailOtp" pattern="[0-9]{6}" required /></label>
            <label>Mobile verification <small>Sent to {profile.mobile || 'your mobile'} · demo code 123456</small><input aria-label="Mobile verification code" inputMode="numeric" maxLength={6} name="mobileOtp" pattern="[0-9]{6}" required /></label>
            <button className="content-button" type="submit">Create account</button><button className="content-text-link" onClick={() => setStep(0)} type="button">← Edit details</button>
          </form>}
          {step === 2 && <form className="content-form" onSubmit={otpSent ? (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            const formData = new FormData(event.currentTarget)
            if (formData.get('loginOtp') !== '123456') {
              setMessage('Enter the demo OTP 123456 to continue.')
              return
            }
            setMessage('You are logged in for this local prototype.')
            setStep(3)
          } : sendOtp}>
            <h2>{otpSent ? 'Enter the OTP' : 'Log in'}</h2><p>{otpSent ? `Sent to ${profile.mobile || '+91 mobile'}. Demo code: 123456.` : 'Enter your registered mobile number and we’ll send a one-time password.'}</p>
            {!otpSent && <label>Mobile number<input autoComplete="tel" defaultValue={profile.mobile} required type="tel" /></label>}
            {otpSent && <label>6-digit OTP<input autoComplete="one-time-code" inputMode="numeric" maxLength={6} name="loginOtp" pattern="[0-9]{6}" required /></label>}
            <button className="content-button" type="submit">{otpSent ? 'Verify and log in' : 'Send OTP'} <ArrowRight size={16} /></button>
            {!otpSent && <p>New here? <button className="inline-button" onClick={() => setStep(0)} type="button">Create an account</button></p>}
          </form>}
          {step === 3 && <form className="content-form" onSubmit={createPassword}>
            <h2>{passwordSaved ? 'Password saved' : 'Create a password'}</h2>
            <p>{passwordSaved ? 'You can use a password in addition to OTP in this prototype.' : `Choose a strong password for @${profile.username || 'username'}.`}</p>
            <label>New password<input autoComplete="new-password" minLength={8} onChange={(event) => setPassword(event.target.value)} pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" required type="password" value={password} /></label>
            <p className="password-rules"><Check size={15} /> At least 8 characters <Check size={15} /> Contains a letter <Check size={15} /> Contains a number</p>
            <button className="content-button" type="submit">{passwordSaved ? 'Update password' : 'Save password'} <ArrowRight size={16} /></button>
            <button className="content-text-link" onClick={() => setStep(4)} type="button">Skip for now — change it later</button>
          </form>}
          {step === 4 && <div className="journey-account">
            <h2>Account security</h2><p>Here&apos;s your account. You can change your password any time.</p>
            <div className="journey-profile"><b>@{profile.username || 'username'}</b><span>{profile.name || 'Your name'}</span><span>{profile.email || 'you@email.com'} · Verified</span><span>{profile.mobile || '+91 mobile'} · Verified</span><span>Password · {passwordSaved ? 'Set' : 'Not set — using OTP login'}</span></div>
            <h3>Change password</h3>
            <form className="content-form" onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              if (formData.get('newPassword') !== formData.get('confirmPassword')) {
                setMessage('The new password and confirmation do not match.')
                return
              }
              setMessage('Password updated for this demo session.')
            }}>
              <label>Current password<input autoComplete="current-password" required type="password" /></label>
              <label>New password<input autoComplete="new-password" minLength={8} name="newPassword" pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" required type="password" /></label>
              <label>Confirm new password<input autoComplete="new-password" minLength={8} name="confirmPassword" pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" required type="password" /></label>
              <button className="content-button" type="submit">Update password</button>
            </form>
            <Link className="content-text-link" to="/">Go to homepage <ArrowRight size={15} /></Link>
          </div>}
          {message && <p className="content-form-note" role="status">{message}</p>}
        </section>
      </section>
    </main>
  )
}

