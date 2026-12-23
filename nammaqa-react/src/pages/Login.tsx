import { useEffect, useRef, useState } from 'react'
import type { ClipboardEvent, FormEvent, KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BrandFigures from '../components/BrandFigures.tsx'
import { isAccount } from '../types.ts'
import type { Account } from '../types.ts'
import '../styles/native-login.css'

const ACCOUNTS_KEY = 'nammaqa_accounts'
const SESSION_KEY = 'nammaqa_session'
const OTP_LENGTH = 6

function readAccounts(): Account[] {
  const savedAccounts = window.localStorage.getItem(ACCOUNTS_KEY)
  if (!savedAccounts) return []

  const accounts: unknown = JSON.parse(savedAccounts)
  if (!Array.isArray(accounts) || !accounts.every(isAccount)) {
    throw new Error('Saved account data is not a list of accounts.')
  }
  return accounts
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

type MobileError =
  | { type: 'invalid' }
  | { type: 'storage' }
  | { type: 'missing'; mobile: string }
  | { type: 'unverified' }

function Login() {
  const location = useLocation()
  const navigate = useNavigate()
  const handoffParams = new URLSearchParams(location.search)
  const handedOffMobile = (handoffParams.get('mobile') || '').replace(/\D/g, '')
  const handoffName = handoffParams.get('name') || ''
  const isNewAccount = handoffParams.get('new') === '1'
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([])
  const handoffStorageError = useRef(false)
  const [step, setStep] = useState(0)
  const [mobile, setMobile] = useState(handedOffMobile)
  const [mobileError, setMobileError] = useState<MobileError | null>(null)
  const welcomeMessage = isNewAccount
    ? `${handoffName ? `Welcome, ${handoffName}! ` : ''}Your account is verified — log in with your mobile OTP.`
    : ''
  const [destination, setDestination] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [otp, setOtp] = useState<string[]>(() => Array(OTP_LENGTH).fill(''))
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpErrorBoxes, setOtpErrorBoxes] = useState(false)
  const [otpMessage, setOtpMessage] = useState('')
  const [resendSeconds, setResendSeconds] = useState(0)
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    if (!handedOffMobile) return

    try {
      const accounts = readAccounts()
      if (!accounts.some((account) => account.mobile === handedOffMobile)) {
        accounts.push({
          mobile: handedOffMobile,
          name: handoffName,
          emailVerified: true,
          mobileVerified: true,
          verified: true,
        })
        window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
      }
    } catch {
      handoffStorageError.current = true
    }
  }, [handedOffMobile, handoffName])

  useEffect(() => {
    if (resendSeconds <= 0) return undefined

    const timeoutId = window.setTimeout(() => {
      setResendSeconds((seconds) => Math.max(0, seconds - 1))
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [resendSeconds])

  useEffect(() => {
    if (step !== 2) return undefined

    const timeoutId = window.setTimeout(() => navigate('/'), 2200)
    return () => window.clearTimeout(timeoutId)
  }, [navigate, step])

  function resetOtp(nextCode = generateOtp()) {
    setGeneratedOtp(nextCode)
    setOtp(Array(OTP_LENGTH).fill(''))
    setOtpVerified(false)
    setOtpErrorBoxes(false)
    setOtpMessage('')
    setSessionError('')
    setResendSeconds(30)
  }

  function handleSendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMobileError(null)

    const digits = mobile.replace(/\D/g, '')
    if (!/^[0-9]{10}$/.test(digits)) {
      setMobileError({ type: 'invalid' })
      return
    }
    if (digits === handedOffMobile && handoffStorageError.current) {
      setMobileError({ type: 'storage' })
      return
    }

    let account
    try {
      account = readAccounts().find((savedAccount) => savedAccount.mobile === digits)
    } catch {
      setMobileError({ type: 'storage' })
      return
    }

    if (!account) {
      setMobileError({ type: 'missing', mobile: digits })
      return
    }
    if (!(account.emailVerified && account.mobileVerified)) {
      setMobileError({ type: 'unverified' })
      return
    }

    setDestination(digits)
    resetOtp()
    setStep(1)
  }

  function verifyOtp(value: string) {
    if (value === generatedOtp) {
      setOtpVerified(true)
      setOtpErrorBoxes(false)
      setOtpMessage('Verified')
      return
    }

    setOtpVerified(false)
    setOtpErrorBoxes(true)
    setOtpMessage('Incorrect code, try again.')
  }

  function handleOtpChange(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(0, 1)
    const nextOtp = [...otp]
    nextOtp[index] = digit
    setOtp(nextOtp)
    setOtpErrorBoxes(false)

    if (digit && index < OTP_LENGTH - 1) {
      otpInputRefs.current[index + 1]?.focus()
    }
    if (nextOtp.every(Boolean)) {
      verifyOtp(nextOtp.join(''))
    }
  }

  function handleOtpKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' || otp[index] || index === 0) return

    event.preventDefault()
    const nextOtp = [...otp]
    nextOtp[index - 1] = ''
    setOtp(nextOtp)
    setOtpErrorBoxes(false)
    otpInputRefs.current[index - 1]?.focus()
  }

  function handleOtpPaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!digits) return

    const nextOtp: string[] = Array(OTP_LENGTH).fill('')
    for (let index = 0; index < digits.length; index += 1) {
      nextOtp[index] = digits[index]
    }
    setOtp(nextOtp)
    setOtpErrorBoxes(false)

    if (digits.length === OTP_LENGTH) {
      otpInputRefs.current[OTP_LENGTH - 1]?.focus()
      verifyOtp(digits)
    } else {
      otpInputRefs.current[Math.min(digits.length, OTP_LENGTH - 1)]?.focus()
    }
  }

  function handleResendOtp() {
    if (resendSeconds > 0) return
    resetOtp()
  }

  function handleFinishLogin() {
    if (!otpVerified) return

    try {
      window.localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ mobile: mobile.replace(/\D/g, ''), at: Date.now() }),
      )
    } catch {
      setSessionError('Unable to save your login session in this browser. Please try again.')
      return
    }

    setStep(2)
  }

  return (
    <div className="native-login">
      <header className="native-login__topbar">
        <div className="native-login__topbar-wrap">
          <Link className="native-login__logo" to="/" aria-label="NammaQA home">
            <BrandFigures className="native-login__mark" />
            <span>NAMMAQA</span>
          </Link>
          <Link className="native-login__back" to="/">← Back to site</Link>
        </div>
      </header>

      <main className="native-login__layout">
        <section className="native-login__brand" aria-labelledby="native-login-welcome">
          <div className="native-login__brand-inner">
            <BrandFigures className="native-login__figures" />
            <h2 id="native-login-welcome">Welcome back to <em>NammaQA</em></h2>
            <p>Log in securely with a one-time password sent to your mobile — no password to remember.</p>
            <ul className="native-login__features">
              <li>
                <span><CheckIcon /></span>
                Fast, passwordless mobile OTP login
              </li>
              <li>
                <span><CheckIcon /></span>
                Pick up courses, jobs and resources where you left off
              </li>
              <li>
                <span><CheckIcon /></span>
                Your unlocked answers and purchases, always available
              </li>
            </ul>
          </div>
        </section>

        <section className="native-login__main" aria-label="Log in">
          <div className="native-login__card">
            <div className="native-login__steps" aria-label="Login progress">
              {['Mobile', 'Verify', 'Done'].map((label, index) => (
                <div className="native-login__step-group" key={label}>
                  <div
                    aria-current={step === index ? 'step' : undefined}
                    className={[
                      'native-login__step',
                      step === index ? 'is-active' : '',
                      step > index ? 'is-done' : '',
                    ].filter(Boolean).join(' ')}
                  >
                    <span className="native-login__dot">{index + 1}</span>
                    <span className="native-login__step-name">{label}</span>
                  </div>
                  {index < 2 && (
                    <span className={`native-login__line ${step > index ? 'is-done' : ''}`} />
                  )}
                </div>
              ))}
            </div>

            {step === 0 && (
              <form onSubmit={handleSendOtp}>
                {welcomeMessage && (
                  <div className="native-login__arrive" role="status">
                    <CheckIcon />
                    <span>{welcomeMessage}</span>
                  </div>
                )}
                <h1>Log in</h1>
                <p className="native-login__lede">
                  Enter your registered mobile number and we&apos;ll send you a one-time password.
                </p>
                <div className="native-login__field">
                  <label htmlFor="login-mobile">Mobile number</label>
                  <div className="native-login__input-wrap">
                    <span className="native-login__country-code">+91</span>
                    <input
                      autoComplete="tel-national"
                      className="native-login__phone"
                      id="login-mobile"
                      inputMode="numeric"
                      onChange={(event) => setMobile(event.target.value)}
                      placeholder="10-digit mobile"
                      type="tel"
                      value={mobile}
                    />
                  </div>
                  <div className="native-login__message is-error" aria-live="polite">
                    {mobileError?.type === 'invalid' && 'Enter a valid 10-digit mobile number.'}
                    {mobileError?.type === 'storage' && 'Unable to access saved account data. Please try again.'}
                    {mobileError?.type === 'missing' && (
                      <>
                        No account found for +91 {mobileError.mobile}. <Link to="/signup">Sign up</Link>
                        {' '}and verify your email &amp; mobile first.
                      </>
                    )}
                    {mobileError?.type === 'unverified' && (
                      <>
                        Your email &amp; mobile are not verified yet. <Link to="/signup">Complete verification</Link>
                        {' '}to log in.
                      </>
                    )}
                  </div>
                </div>
                <button className="native-login__button native-login__button--primary" type="submit">
                  Send OTP <ArrowIcon />
                </button>
                <div className="native-login__switch">
                  New to NammaQA? <Link to="/signup">Create an account</Link>
                </div>
                <div className="native-login__switch native-login__switch--forgot">
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>
              </form>
            )}

            {step === 1 && (
              <div>
                <h1>Enter the OTP</h1>
                <p className="native-login__lede">
                  We sent a 6-digit code to <b>+91 {destination}</b>.{' '}
                  <button className="native-login__change" onClick={() => setStep(0)} type="button">
                    Change
                  </button>
                </p>
                <div className="native-login__demo">
                  <InfoIcon />
                  <div><b>Prototype</b> — no real SMS is sent. Demo code: <b>{generatedOtp}</b></div>
                </div>
                <div className={`native-login__otp-block ${otpVerified ? 'is-verified' : ''}`}>
                  <div className="native-login__otp-head">
                    <b>Mobile OTP</b>
                    <span className="native-login__verified-tag">✓ Verified</span>
                  </div>
                  <div className="native-login__otp-group">
                    {otp.map((digit, index) => (
                      <input
                        aria-label={`OTP digit ${index + 1}`}
                        className={[
                          'native-login__otp-box',
                          digit ? 'is-filled' : '',
                          otpErrorBoxes ? 'has-error' : '',
                        ].filter(Boolean).join(' ')}
                        inputMode="numeric"
                        key={index}
                        maxLength={1}
                        onChange={(event) => handleOtpChange(index, event.target.value)}
                        onKeyDown={(event) => handleOtpKeyDown(index, event)}
                        onPaste={handleOtpPaste}
                        ref={(element) => { otpInputRefs.current[index] = element }}
                        type="text"
                        value={digit}
                      />
                    ))}
                  </div>
                  <div className="native-login__otp-foot">
                    <span
                      aria-live="polite"
                      className={`native-login__message ${otpVerified ? 'is-success' : otpMessage ? 'is-error' : ''}`}
                    >
                      {otpMessage}
                    </span>
                    <button
                      className={`native-login__resend ${resendSeconds > 0 ? 'is-disabled' : ''}`}
                      disabled={resendSeconds > 0}
                      onClick={handleResendOtp}
                      type="button"
                    >
                      {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : 'Resend OTP'}
                    </button>
                  </div>
                </div>
                {sessionError && (
                  <p className="native-login__message is-error" role="alert">{sessionError}</p>
                )}
                <button
                  className="native-login__button native-login__button--primary"
                  disabled={!otpVerified}
                  onClick={handleFinishLogin}
                  type="button"
                >
                  Log in
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="native-login__success">
                <div className="native-login__success-icon"><CheckIcon /></div>
                <h1>You&apos;re logged in!</h1>
                <p>Welcome back. Redirecting you to NammaQA…</p>
                <Link className="native-login__button native-login__button--gold" to="/">
                  Go to homepage
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="m20 6-11 11-5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 8h.01M11 12h1v4h1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  )
}

export default Login
