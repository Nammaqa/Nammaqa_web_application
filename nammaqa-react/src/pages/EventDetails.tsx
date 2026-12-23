import { ArrowRight, CalendarDays, Check, MapPin, Monitor } from 'lucide-react'
import { Link } from 'react-router-dom'
import { eventDetails, eventDetailsPageContent } from '../data/events.ts'
import '../styles/event-details.css'

interface EventDetailsProps {
  eventKey: keyof typeof eventDetails
}

function EventDetails({ eventKey }: EventDetailsProps) {
  const event = eventDetails[eventKey]
  const content = eventDetailsPageContent

  if (!event) return null

  return (
    <main className="event-detail">
      <section className="event-detail__hero">
        <div className="event-detail__hero-wrap">
          <nav aria-label="Breadcrumb" className="event-detail__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/events">Events</Link>
            <span>/</span>
            <span aria-current="page">{event.title}</span>
          </nav>
          <p className="event-detail__eyebrow">{event.eyebrow}</p>
          <h1>{event.title}</h1>
          <p className="event-detail__lede">{event.lede}</p>
          <div className="event-detail__meta">
            <div><small>Date</small><strong>{event.date}</strong></div>
            <div><small>Time</small><strong>{event.time}</strong></div>
            <div><small>Mode</small><strong>{event.mode}</strong></div>
            <div><small>Entry</small><strong>{event.entry}</strong></div>
          </div>
          <div className="event-detail__hero-actions">
            <a className="event-detail__button event-detail__button--gold" href="#register">
              Register now <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link className="event-detail__button event-detail__button--outline" to="/events">
              All events
            </Link>
          </div>
        </div>
      </section>

      <div className="event-detail__layout">
        <div className="event-detail__main">
          <section className="event-detail__block">
            <h2>{event.aboutTitle}</h2>
            {event.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>

          <section className="event-detail__block">
            <h2>{event.agendaTitle}</h2>
            <p className="event-detail__sub">{event.agendaIntro}</p>
            <ol className="event-detail__agenda">
              {event.agenda.map((item, index) => (
                <li key={item.title}>
                  <span>{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="event-detail__block">
            <h2>{content.audienceTitle}</h2>
            <div className="event-detail__audience">
              {event.audience.map((item) => (
                <div className="event-detail__audience-item" key={item.title}>
                  <span><Check size={16} aria-hidden="true" /></span>
                  <div><strong>{item.title}</strong><p>{item.description}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="event-detail__block">
            <h2>{content.hostTitle}</h2>
            <div className="event-detail__host">
              <span aria-hidden="true">N</span>
              <div><strong>{event.host}</strong><p>{event.hostDescription}</p></div>
            </div>
          </section>
        </div>

        <aside className="event-detail__sidebar">
          <div className="event-detail__register" id="register">
            <div className="event-detail__register-cap">
              <small>{event.registrationLabel}</small>
              <strong>{content.reserveSpot}</strong>
            </div>
            <div className="event-detail__register-body">
              <div className="event-detail__facts">
                <div>
                  <span><CalendarDays size={16} aria-hidden="true" /></span>
                  <div><strong>{event.date}</strong><small>{event.time}</small></div>
                </div>
                <div>
                  <span><Monitor size={16} aria-hidden="true" /></span>
                  <div><strong>{event.mode}</strong><small>{event.entry}</small></div>
                </div>
                <div>
                  <span><MapPin size={16} aria-hidden="true" /></span>
                  <div><strong>Venue</strong><small>{event.venue}</small></div>
                </div>
              </div>

              <form
                className="event-detail__form"
                onSubmit={(submitEvent) => submitEvent.preventDefault()}
              >
                <div className="event-detail__field">
                  <label htmlFor={`${eventKey}-name`}>{content.form.name}</label>
                  <input id={`${eventKey}-name`} placeholder="Your name" />
                </div>
                <div className="event-detail__field">
                  <label htmlFor={`${eventKey}-email`}>{content.form.email}</label>
                  <input id={`${eventKey}-email`} type="email" placeholder="you@email.com" />
                </div>
                <div className="event-detail__field">
                  <label htmlFor={`${eventKey}-phone`}>{content.form.phone}</label>
                  <input id={`${eventKey}-phone`} placeholder="+91" />
                </div>
                <div className="event-detail__field">
                  <label htmlFor={`${eventKey}-attendee`}>{content.form.attendee}</label>
                  <select id={`${eventKey}-attendee`} defaultValue="Student">
                    {content.form.attendeeOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </div>
                <button className="event-detail__button event-detail__button--primary" type="submit">
                  {content.form.submit} <Check size={16} aria-hidden="true" />
                </button>
                <p className="event-detail__note">{content.form.note}</p>
              </form>
            </div>
          </div>
        </aside>
      </div>

      <section className="event-detail__more">
        <div className="event-detail__more-wrap">
          <p className="event-detail__eyebrow">{content.moreEyebrow}</p>
          <h2>{content.moreTitle}</h2>
          <Link className="event-detail__button event-detail__button--primary" to="/events">
            {content.moreAction} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default EventDetails
