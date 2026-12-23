import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthPageLayout from '../components/AuthPageLayout.tsx'
import OtpInputGroup from '../components/OtpInputGroup.tsx'
import useOtpCountdown from '../hooks/useOtpCountdown.ts'
import { isAccount } from '../types.ts'
import '../styles/login.css'
import '../styles/auth-flows.css'

const ACCOUNTS_KEY = 'nammaqa_accounts'
const LAST_SIGNUP_KEY = 'nammaqa_last_signup'

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

type SignupChannel = 'email' | 'mobile'
type SignupField = 'name' | 'email' | 'mobile' | 'password' | 'terms'
type SignupErrors = Partial<Record<SignupField, string>>

function Signup() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [submitError, setSubmitError] = useState('')
  const [codes, setCodes] = useState({ email: '', mobile: '' })
  const [verified, setVerified] = useState({ email: false, mobile: false })
  const [otpMessages, setOtpMessages] = useState({ email: '', mobile: '' })
  const [otpInvalid, setOtpInvalid] = useState({ email: false, mobile: false })
  const [otpResetTokens, setOtpResetTokens] = useState({ email: 0, mobile: 0 })
  const emailCountdown = useOtpCountdown()
  const mobileCountdown = useOtpCountdown()

  const digits = mobile.replace(/\D/g, '')
  const allCodesVerified = verified.email && verified.mobile
  const stepTitles = ['Create your account', "Verify it's you", 'Account created!']
  const stepIntros = [
    "It takes less than a minute. We'll verify your email and mobile next.",
    'Enter the 6-digit codes we sent to your email and mobile.',
    '',
  ]

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step !== 0) return

    const nextErrors: SignupErrors = {}
    if (!name.trim()) nextErrors.name = 'Enter your full name.'
    if (!isValidEmail(email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!/^[0-9]{10}$/.test(digits)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.'
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    if (!agreed) nextErrors.terms = 'Please accept the Terms & Privacy Policy.'

    setErrors(nextErrors)
    setSubmitError('')
    if (Object.keys(nextErrors).length > 0) return

    setCodes({ email: generateOtp(), mobile: generateOtp() })
    setVerified({ email: false, mobile: false })
    setOtpMessages({ email: '', mobile: '' })
    setOtpInvalid({ email: false, mobile: false })
    setOtpResetTokens((current) => ({
      email: current.email + 1,
      mobile: current.mobile + 1,
    }))
    emailCountdown.startCountdown()
    mobileCountdown.startCountdown()
    setStep(1)
  }

  function handleOtpInput(channel: SignupChannel) {
    setVerified((current) => ({ ...current, [channel]: false }))
    setOtpMessages((current) => ({ ...current, [channel]: '' }))
    setOtpInvalid((current) => ({ ...current, [channel]: false }))
  }

  function verifyCode(channel: SignupChannel, value: string) {
    const isVerified = value === codes[channel]
    setVerified((current) => ({ ...current, [channel]: isVerified }))
    setOtpMessages((current) => ({
      ...current,
      [channel]: isVerified ? 'Verified' : 'Incorrect code, try again.',
    }))
    setOtpInvalid((current) => ({ ...current, [channel]: !isVerified }))
  }

  function resendCode(channel: SignupChannel) {
    const countdown = channel === 'email' ? emailCountdown : mobileCountdown
    if (countdown.seconds > 0) return

    setCodes((current) => ({ ...current, [channel]: generateOtp() }))
    setVerified((current) => ({ ...current, [channel]: false }))
    setOtpMessages((current) => ({ ...current, [channel]: '' }))
    setOtpInvalid((current) => ({ ...current, [channel]: false }))
    setOtpResetTokens((current) => ({
      ...current,
      [channel]: current[channel] + 1,
    }))
    countdown.startCountdown()
  }

  function finishSignup() {
    if (!allCodesVerified) return

    const account = {
      name: name.trim(),
      email: email.trim(),
      mobile: digits,
      emailVerified: true,
      mobileVerified: true,
      verified: true,
      createdAt: Date.now(),
    }

    try {
      const savedAccounts = window.localStorage.getItem(ACCOUNTS_KEY)
      const accounts: unknown = savedAccounts ? JSON.parse(savedAccounts) : []
      if (!Array.isArray(accounts) || !accounts.every(isAccount)) {
        throw new Error('Saved account data is not a list of accounts.')
      }

      const existingIndex = accounts.findIndex((entry) => entry.mobile === digits)
      if (existingIndex >= 0) accounts[existingIndex] = account
      else accounts.push(account)

      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
      window.localStorage.setItem(
        LAST_SIGNUP_KEY,
        JSON.stringify({ mobile: digits, name: name.trim() }),
      )
      setStep(2)
    } catch {
      setSubmitError('Unable to save your account in this browser. Please try again.')
    }
  }

  const viewProps = {
    activeStep: step,
    benefits: [
      'One account for nAcademy, nJobs, nStore & Insights',
      'Track applications, purchases & registrations',
      '100% placement assistance across 300+ partners',
    ],
    formAriaLabel: step === 2 ? 'Account created' : 'Create your NammaQA account',
    formIntro: stepIntros[step],
    formTitle: stepTitles[step],
    onSubmit: handleContinue,
    showFormHeading: step !== 2,
    showFormIntro: step !== 2,
    steps: ['Account', 'Verify', 'Done'],
    welcomeCopy:
      'Create your NammaQA account to enrol in courses, apply for jobs, unlock interview answers and buy resources.',
    welcomeHighlight: 'career you love',
    welcomeTitle: 'Start your journey to a',
  }

  return (
    <AuthPageLayout {...viewProps}>
      {step === 0 && (
        <>
          <div className="auth-flow__field">
            <label htmlFor="signup-name">Full name</label>
            <input
              autoComplete="name"
              className="signup-input"
              id="signup-name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              value={name}
            />
            {errors.name && <span className="auth-flow__field-error">{errors.name}</span>}
          </div>

          <div className="auth-flow__field">
            <label htmlFor="signup-email">Email</label>
            <input
              autoComplete="email"
              className="signup-input"
              id="signup-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@email.com"
              type="email"
              value={email}
            />
            {errors.email && <span className="auth-flow__field-error">{errors.email}</span>}
          </div>

          <div className="auth-flow__field">
            <label htmlFor="signup-mobile">Mobile number</label>
            <div className="login-mobile-field signup-mobile-field">
              <span aria-hidden="true">+91</span>
              <input
                autoComplete="tel-national"
                id="signup-mobile"
                inputMode="numeric"
                maxLength={10}
                onChange={(event) => setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="10-digit mobile"
                type="tel"
                value={mobile}
              />
            </div>
            {errors.mobile && <span className="auth-flow__field-error">{errors.mobile}</span>}
          </div>

          <div className="auth-flow__field">
            <label htmlFor="signup-password">Create password</label>
            <div className="signup-password-field">
              <input
                autoComplete="new-password"
                id="signup-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                type={passwordVisible ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                aria-pressed={passwordVisible}
                onClick={() => setPasswordVisible((visible) => !visible)}
                type="button"
              >
                {passwordVisible ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <span className="auth-flow__field-error">{errors.password}</span>}
          </div>

          <label className="signup-consent">
            <input
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              type="checkbox"
            />
            <span>I agree to the Terms &amp; Privacy Policy.</span>
          </label>
          {errors.terms && <span className="auth-flow__field-error">{errors.terms}</span>}

          <button className="login-submit-button signup-submit-button" type="submit">
            Continue <ArrowRight size={19} aria-hidden="true" />
          </button>
          <p className="login-create-account">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </>
      )}

      {step === 1 && (
        <>
          <div className="auth-flow__demo">
            <Info size={15} aria-hidden="true" />
            <span>
              <b>Prototype</b> — no real SMS/email is sent. Your demo codes are shown below.
            </span>
          </div>

          <section className={`auth-flow__otp-block${verified.email ? ' is-verified' : ''}`}>
            <div className="auth-flow__otp-head">
              <b>Email verification</b>
              <span className="auth-flow__verified">✓ Verified</span>
            </div>
            <p className="auth-flow__otp-destination">
              Code sent to <b>{email.trim()}</b> · demo code <b>{codes.email}</b>
            </p>
            <OtpInputGroup
              invalid={otpInvalid.email}
              key={otpResetTokens.email}
              label="Email"
              onComplete={(value) => verifyCode('email', value)}
              onInput={() => handleOtpInput('email')}
            />
            <div className="auth-flow__otp-foot">
              <span aria-live="polite" className={`auth-flow__otp-message${verified.email ? ' is-success' : otpMessages.email ? ' is-error' : ''}`}>
                {otpMessages.email}
              </span>
              <button
                className="auth-flow__resend"
                disabled={emailCountdown.seconds > 0}
                onClick={() => resendCode('email')}
                type="button"
              >
                {emailCountdown.seconds > 0 ? `Resend in ${emailCountdown.seconds}s` : 'Resend OTP'}
              </button>
            </div>
          </section>

          <section className={`auth-flow__otp-block${verified.mobile ? ' is-verified' : ''}`}>
            <div className="auth-flow__otp-head">
              <b>Mobile verification</b>
              <span className="auth-flow__verified">✓ Verified</span>
            </div>
            <p className="auth-flow__otp-destination">
              Code sent to <b>+91 {digits}</b> · demo code <b>{codes.mobile}</b>
            </p>
            <OtpInputGroup
              invalid={otpInvalid.mobile}
              key={otpResetTokens.mobile}
              label="Mobile"
              onComplete={(value) => verifyCode('mobile', value)}
              onInput={() => handleOtpInput('mobile')}
            />
            <div className="auth-flow__otp-foot">
              <span aria-live="polite" className={`auth-flow__otp-message${verified.mobile ? ' is-success' : otpMessages.mobile ? ' is-error' : ''}`}>
                {otpMessages.mobile}
              </span>
              <button
                className="auth-flow__resend"
                disabled={mobileCountdown.seconds > 0}
                onClick={() => resendCode('mobile')}
                type="button"
              >
                {mobileCountdown.seconds > 0 ? `Resend in ${mobileCountdown.seconds}s` : 'Resend OTP'}
              </button>
            </div>
          </section>

          <div className="auth-flow__verification-status" aria-live="polite">
            <span className={verified.email ? 'is-verified' : ''}>
              {verified.email ? '✓' : '!'} Email: {verified.email ? 'verified' : 'pending'}
            </span>
            <span className={verified.mobile ? 'is-verified' : ''}>
              {verified.mobile ? '✓' : '!'} Mobile: {verified.mobile ? 'verified' : 'pending'}
            </span>
          </div>
          <p className="auth-flow__verification-note">
            Both your email and mobile must be verified before you can create your account and log in.
          </p>
          {submitError && <p className="auth-flow__field-error" role="alert">{submitError}</p>}
          <button
            className="login-submit-button signup-submit-button"
            disabled={!allCodesVerified}
            onClick={finishSignup}
            type="button"
          >
            Create account <Check size={18} aria-hidden="true" />
          </button>
          <button className="auth-flow__back-button" onClick={() => setStep(0)} type="button">
            <ArrowLeft size={15} aria-hidden="true" /> Edit details
          </button>
        </>
      )}

      {step === 2 && (
        <div className="auth-flow__success">
          <div className="auth-flow__success-icon"><Check size={36} aria-hidden="true" /></div>
          <h1>Account created!</h1>
          <p>Welcome to NammaQA. Your email and mobile are verified — you&apos;re all set.</p>
          <Link
            className="login-submit-button auth-flow__gold-button"
            to={`/login?mobile=${digits}&new=1&name=${encodeURIComponent(name.trim())}`}
          >
            Continue to login
          </Link>
          <p className="auth-flow__success-home"><Link to="/">Go to homepage</Link></p>
        </div>
      )}
    </AuthPageLayout>
  )
}

export default Signup
