import { useEffect, useRef, useState } from 'react'
import { ChevronDown, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { isAccount } from '../types.ts'
import type { Account, Session } from '../types.ts'

function isSession(value: unknown): value is Session {
  return typeof value === 'object' && value !== null &&
    'mobile' in value && typeof value.mobile === 'string' &&
    (!('at' in value) || typeof value.at === 'number')
}

function readSession(): Session | null {
  try {
    const rawSession = window.localStorage.getItem('nammaqa_session')
    if (!rawSession) return null
    const session: unknown = JSON.parse(rawSession)
    return isSession(session) ? session : null
  } catch (error) {
    console.error('Unable to read the saved NammaQA session.', error)
    return null
  }
}

function getName(session: Session | null): string {
  if (!session?.mobile) return ''

  try {
    const accounts: unknown = JSON.parse(window.localStorage.getItem('nammaqa_accounts') || '[]')
    if (!Array.isArray(accounts) || !accounts.every(isAccount)) {
      throw new Error('Saved account data is not a list of accounts.')
    }
    const matchingAccount = accounts.find((account: Account) => account.mobile === session.mobile)
    return matchingAccount?.name || 'Student'
  } catch (error) {
    console.error('Unable to read saved NammaQA account details.', error)
    return 'Student'
  }
}

function ProfileDropdown() {
  const [session, setSession] = useState(readSession)
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const name = getName(session)
  const initials = name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()

  useEffect(() => {
    function syncSession() {
      setSession(readSession())
    }

    function closeOnOutsideClick(event: PointerEvent) {
      if (!(event.target instanceof Node) || !dropdownRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    window.addEventListener('storage', syncSession)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => {
      window.removeEventListener('storage', syncSession)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
    }
  }, [])

  function logOut() {
    try {
      window.localStorage.removeItem('nammaqa_session')
      setSession(null)
      setOpen(false)
    } catch (error) {
      console.error('Unable to clear the saved NammaQA session.', error)
    }
  }

  if (!session?.mobile) {
    return <Link className="nqa-login-button" to="/login">Log in</Link>
  }

  return (
    <div className="nqa-dropdown-anchor" ref={dropdownRef}>
      <button
        className="nqa-profile-button"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="nqa-profile-avatar">{initials || 'S'}</span>
        <span>{name.split(' ')[0]}</span>
        <ChevronDown size={15} />
      </button>
      {open && (
        <section className="nqa-popover nqa-profile-popover" aria-label="Profile menu">
          <div className="nqa-profile-heading">
            <b>{name}</b>
            <small>+91 {session.mobile}</small>
          </div>
          <Link to="/courses" onClick={() => setOpen(false)}>Browse courses</Link>
          <Link to="/store" onClick={() => setOpen(false)}>Explore nStore</Link>
          <button type="button" onClick={logOut}><LogOut size={15} /> Log out</button>
        </section>
      )}
    </div>
  )
}

export default ProfileDropdown
