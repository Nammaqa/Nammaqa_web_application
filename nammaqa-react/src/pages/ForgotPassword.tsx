import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Check, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthPageLayout from '../components/AuthPageLayout.tsx'
import OtpInputGroup from '../components/OtpInputGroup.tsx'
import useOtpCountdown from '../hooks/useOtpCountdown.ts'
import '../styles/login.css'
import '../styles/auth-flows.css'

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

function getPasswordRules(value: string) {
  return {
    length: value.length >= 8,
    letter: /[a-zA-Z]/.test(value),
    number: /[0-9]/.test(value),
  }
}

function ForgotPassword() {
  const [step, setStep] = useState(0)
  const [mobile, setMobile] = useState('')
  const [mobileError, setMobileError] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [otpResetToken, setOtpResetToken] = useState(0)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpInvalid, setOtpInvalid] = useState(false)
  const [otpMessage, setOtpMessage] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newPasswordVisible, setNewPasswordVisible] = useState(false)
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [passwordMismatch, setPasswordMismatch] = useState('')
  const countdown = useOtpCountdown()

  const digits = mobile.replace(/\D/g, '')
  const rules = getPasswordRules(newPassword)
  const strength = Object.values(rules).filter(Boolean).length
  const strengthLabels = ['Password strength', 'Weak', 'Medium', 'Strong']
  const stepTitles = ['Reset password', 'Enter the OTP', 'Set a new password', 'Password reset!']
  const stepIntros = [
    'Enter your registered mobile number to receive a one-time password.',
    <>
      Sent to <b>+91 {digits || '—'}</b>.{' '}
      <button className="auth-flow__inline-button" onClick={() => setStep(0)} type="button">
        Change
      </button>
    </>,
    "Choose a strong password you'll remember.",
    '',
  ]

  function handleSendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step !== 0) return

    if (!/^[0-9]{10}$/.test(digits)) {
      setMobileError('Enter a valid 10-digit mobile number.')
      return
    }

    setMobileError('')
    setOtpCode(generateOtp())
    setOtpVerified(false)
    setOtpInvalid(false)
    setOtpMessage('')
    setOtpResetToken((token) => token + 1)
    countdown.startCountdown()
    setStep(1)
  }

  function handleOtpInput() {
    setOtpVerified(false)
    setOtpInvalid(false)
    setOtpMessage('')
  }

  function verifyOtp(value: string) {
    const isVerified = value === otpCode
    setOtpVerified(isVerified)
    setOtpInvalid(!isVerified)
    setOtpMessage(isVerified ? 'Verified' : 'Incorrect code, try again.')
  }

  function resendOtp() {
    if (countdown.seconds > 0) return

    setOtpCode(generateOtp())
    setOtpVerified(false)
    setOtpInvalid(false)
    setOtpMessage('')
    setOtpResetToken((token) => token + 1)
    countdown.startCountdown()
  }

  function handlePasswordReset() {
    setPasswordError('')
    setPasswordMismatch('')

    if (strength < 3) {
      setPasswordError('Password must meet all three rules.')
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordMismatch('Passwords do not match.')
      return
    }

    setStep(3)
  }

  const viewProps = {
    activeStep: Math.min(step, 2),
    backLabel: '← Back to login',
    backTo: '/login',
    benefits: [
      'Verify your mobile number with a one-time password',
      'Choose a strong password you can remember',
      'Get back to your NammaQA account',
    ],
    formAriaLabel: step === 3 ? 'Password reset prototype complete' : 'Reset your NammaQA password',
    formIntro: stepIntros[step],
    formTitle: stepTitles[step],
    onSubmit: handleSendOtp,
    showFormHeading: step !== 3,
    showFormIntro: step !== 3,
    steps: ['Identify', 'Verify', 'Reset'],
    welcomeCopy:
      'Verify your mobile with an OTP and set a new password in under a minute.',
    welcomeHighlight: 'No problem.',
    welcomeTitle: 'Forgot your password?',
  }

  return (
    <AuthPageLayout {...viewProps}>
      {step === 0 && (
        <>
          <div className="auth-flow__field">
            <label htmlFor="reset-mobile">Mobile number</label>
            <div className="login-mobile-field">
              <span aria-hidden="true">+91</span>
              <input
                autoComplete="tel-national"
                id="reset-mobile"
                inputMode="numeric"
                maxLength={10}
                onChange={(event) => {
                  setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))
                  setMobileError('')
                }}
                placeholder="10-digit mobile"
                type="tel"
                value={mobile}
              />
            </div>
            {mobileError && <span className="auth-flow__field-error">{mobileError}</span>}
          </div>
          <button className="login-submit-button" type="submit">
            Send OTP <ArrowRight size={19} aria-hidden="true" />
          </button>
          <p className="login-create-account auth-flow__switch">
            Remembered it? <Link to="/login">Back to login</Link>
          </p>
        </>
      )}

      {step === 1 && (
        <>
          <div className="auth-flow__demo">
            <Info size={15} aria-hidden="true" />
            <span><b>Prototype</b> — demo code: <b>{otpCode}</b></span>
          </div>
          <section className={`auth-flow__otp-block${otpVerified ? ' is-verified' : ''}`}>
            <div className="auth-flow__otp-head">
              <b>Reset OTP</b>
              <span className="auth-flow__verified">✓ Verified</span>
            </div>
            <OtpInputGroup
              invalid={otpInvalid}
              key={otpResetToken}
              label="Reset"
              onComplete={verifyOtp}
              onInput={handleOtpInput}
            />
            <div className="auth-flow__otp-foot">
              <span aria-live="polite" className={`auth-flow__otp-message${otpVerified ? ' is-success' : otpMessage ? ' is-error' : ''}`}>
                {otpMessage}
              </span>
              <button
                className="auth-flow__resend"
                disabled={countdown.seconds > 0}
                onClick={resendOtp}
                type="button"
              >
                {countdown.seconds > 0 ? `Resend in ${countdown.seconds}s` : 'Resend OTP'}
              </button>
            </div>
          </section>
          <button
            className="login-submit-button"
            disabled={!otpVerified}
            onClick={() => setStep(2)}
            type="button"
          >
            Verify &amp; continue <ArrowRight size={19} aria-hidden="true" />
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="auth-flow__field">
            <label htmlFor="reset-new-password">New password</label>
            <div className="signup-password-field auth-flow__password-wrap">
              <input
                autoComplete="new-password"
                id="reset-new-password"
                onChange={(event) => setNewPassword(event.target.value)}
                placeholder="New password"
                type={newPasswordVisible ? 'text' : 'password'}
                value={newPassword}
              />
              <button
                aria-label={newPasswordVisible ? 'Hide new password' : 'Show new password'}
                aria-pressed={newPasswordVisible}
                onClick={() => setNewPasswordVisible((visible) => !visible)}
                type="button"
              >
                {newPasswordVisible ? 'Hide' : 'Show'}
              </button>
            </div>
            <div className={`auth-flow__strength${strength ? ` s${strength}` : ''}`} aria-hidden="true">
              <span /><span /><span />
            </div>
            <p className="auth-flow__strength-label">
              {newPassword ? strengthLabels[strength] : strengthLabels[0]}
            </p>
            <ul className="auth-flow__rules">
              <li className={rules.length ? 'is-valid' : ''}>
                <span>{rules.length ? '✓' : '○'}</span>At least 8 characters
              </li>
              <li className={rules.letter ? 'is-valid' : ''}>
                <span>{rules.letter ? '✓' : '○'}</span>Contains a letter
              </li>
              <li className={rules.number ? 'is-valid' : ''}>
                <span>{rules.number ? '✓' : '○'}</span>Contains a number
              </li>
            </ul>
            {passwordError && <span className="auth-flow__field-error">{passwordError}</span>}
          </div>
          <div className="auth-flow__field">
            <label htmlFor="reset-confirm-password">Confirm password</label>
            <div className="signup-password-field auth-flow__password-wrap">
              <input
                autoComplete="new-password"
                id="reset-confirm-password"
                onChange={(event) => {
                  setConfirmPassword(event.target.value)
                  setPasswordMismatch('')
                }}
                placeholder="Re-enter password"
                type={confirmPasswordVisible ? 'text' : 'password'}
                value={confirmPassword}
              />
              <button
                aria-label={confirmPasswordVisible ? 'Hide confirm password' : 'Show confirm password'}
                aria-pressed={confirmPasswordVisible}
                onClick={() => setConfirmPasswordVisible((visible) => !visible)}
                type="button"
              >
                {confirmPasswordVisible ? 'Hide' : 'Show'}
              </button>
            </div>
            {passwordMismatch && <span className="auth-flow__field-error">{passwordMismatch}</span>}
          </div>
          <button className="login-submit-button" onClick={handlePasswordReset} type="button">
            Reset password
          </button>
        </>
      )}

      {step === 3 && (
        <div className="auth-flow__success">
          <div className="auth-flow__success-icon"><Check size={36} aria-hidden="true" /></div>
          <h1>Password reset demo complete</h1>
          <p>
            This prototype does not save a server-side password. Connect it to your account service to persist the change.
          </p>
          <Link className="login-submit-button auth-flow__gold-button" to="/login">
            Back to login
          </Link>
        </div>
      )}
    </AuthPageLayout>
  )
}

export default ForgotPassword
