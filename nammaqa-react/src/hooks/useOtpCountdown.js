import { useEffect, useState } from 'react'

function useOtpCountdown(duration = 30) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (seconds <= 0) return undefined

    const timeoutId = window.setTimeout(() => {
      setSeconds((remaining) => Math.max(0, remaining - 1))
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [seconds])

  function startCountdown() {
    setSeconds(duration)
  }

  return { seconds, startCountdown }
}

export default useOtpCountdown
