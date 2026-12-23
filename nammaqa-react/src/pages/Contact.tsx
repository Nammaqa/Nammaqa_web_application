import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Globe2, Mail, MessageCircle, Phone } from 'lucide-react'
import Button from '../components/Button.tsx'
import { contactContent } from '../data/contact.ts'
import '../styles/contact.css'

const contactIcons: Record<string, typeof Mail> = {
  mail: Mail,
  phone: Phone,
  message: MessageCircle,
  globe: Globe2,
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { hero, form, contactCard, branches } = contactContent

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="reachout-page">
      <section className="reachout-hero">
        <div className="reachout-container">
          <nav className="reachout-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Reach out</span>
          </nav>
          <p className="reachout-eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
        </div>
      </section>

      <section className="reachout-content">
        <div className="reachout-container reachout-grid">
          <form className="reachout-form" onSubmit={handleSubmit}>
            <h2>{form.title}</h2>
            <p className="reachout-form-intro">{form.intro}</p>

            <label>
              Full name
              <input
                autoComplete="name"
                name="name"
                placeholder="Your name"
                required
              />
            </label>
            <label>
              Email
              <input
                autoComplete="email"
                name="email"
                placeholder="you@email.com"
                required
                type="email"
              />
            </label>
            <label>
              Phone / WhatsApp
              <input
                autoComplete="tel"
                name="phone"
                placeholder="+91"
                type="tel"
              />
            </label>
            <label>
              Course you&apos;re interested in
              <select name="course" defaultValue={form.courses[0]}>
                {form.courses.map((course) => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Tell us about your background and goals"
                required
                rows={4}
              />
            </label>
            <Button type="submit">
              {form.submit} <span aria-hidden="true">→</span>
            </Button>
            {submitted && (
              <p className="reachout-form-message" role="status">
                {form.submitted}
              </p>
            )}
          </form>

          <div className="reachout-sidebar">
            <section className="reachout-contact-card" aria-labelledby="talk-title">
              <h2 id="talk-title">{contactCard.title}</h2>
              <p>{contactCard.description}</p>
              {contactCard.items.map((item) => {
                const Icon = contactIcons[item.icon]
                return (
                  <div className="reachout-contact-row" key={item.kind}>
                    <span className={`reachout-contact-icon reachout-contact-icon--${item.color}`}>
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{item.label}</strong>
                      {item.phones
                        ? item.phones.map((phone, index) => (
                          <span key={phone}>
                            {index > 0 && <span className="reachout-phone-divider">·</span>}
                            <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
                          </span>
                        ))
                        : <a href={item.href}>{item.value}</a>}
                    </div>
                  </div>
                )
              })}
            </section>

            {branches.map((branch, index) => {
              const branchId = `${branch.city.toLowerCase()}-branch`
              return (
                <section className="reachout-branch-card" aria-labelledby={branchId} key={branch.city}>
                  <span className={`reachout-city-tag${index === 1 ? ' reachout-city-tag--red' : ''}`}>{branch.city}</span>
                  <h2 id={branchId}>{branch.title}</h2>
                  <p>{branch.address}</p>
                </section>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
