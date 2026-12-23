import { useRef, useState } from 'react'
import type { ClipboardEvent, KeyboardEvent } from 'react'

const OTP_LENGTH = 6

interface OtpInputGroupProps {
  invalid?: boolean
  label: string
  onComplete: (value: string) => void
  onInput: () => void
}

function OtpInputGroup({
  invalid = false,
  label,
  onComplete,
  onInput,
}: OtpInputGroupProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(OTP_LENGTH).fill(''))
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  function updateDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(0, 1)
    const nextDigits = [...digits]
    nextDigits[index] = digit
    setDigits(nextDigits)
    onInput()

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
    if (nextDigits.every(Boolean)) {
      onComplete(nextDigits.join(''))
    }
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Backspace' || digits[index] || index === 0) return

    event.preventDefault()
    const nextDigits = [...digits]
    nextDigits[index - 1] = ''
    setDigits(nextDigits)
    onInput()
    inputRefs.current[index - 1]?.focus()
  }

  function handlePaste(event: ClipboardEvent<HTMLDivElement> | ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    const pastedDigits = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH)
    if (!pastedDigits) return

    const nextDigits: string[] = Array(OTP_LENGTH).fill('')
    for (let index = 0; index < pastedDigits.length; index += 1) {
      nextDigits[index] = pastedDigits[index]
    }
    setDigits(nextDigits)
    onInput()

    if (pastedDigits.length === OTP_LENGTH) {
      inputRefs.current[OTP_LENGTH - 1]?.focus()
      onComplete(pastedDigits)
    } else {
      inputRefs.current[Math.min(pastedDigits.length, OTP_LENGTH - 1)]?.focus()
    }
  }

  return (
    <div aria-label={`${label} six-digit code`} className="auth-flow__otp-group" role="group">
      {digits.map((digit, index) => (
        <input
          aria-label={`${label} OTP digit ${index + 1}`}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          className={[
            'auth-flow__otp-box',
            digit ? 'is-filled' : '',
            invalid ? 'has-error' : '',
          ].filter(Boolean).join(' ')}
          inputMode="numeric"
          key={index}
          maxLength={1}
          onChange={(event) => updateDigit(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          ref={(element) => { inputRefs.current[index] = element }}
          type="text"
          value={digit}
        />
      ))}
    </div>
  )
}

export default OtpInputGroup
