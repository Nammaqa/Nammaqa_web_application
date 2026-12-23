import { useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import BrandFigures from '../components/BrandFigures.tsx'
import { eventDetails, eventFilters, events, eventsPageContent } from '../data/events.ts'
import '../styles/events.css'

function Events() {
  const [selectedFilter, setSelectedFilter] = useState(eventFilters[0])
  const filteredEvents =
    selectedFilter === 'All events'
      ? events
      : events.filter((event) => event.category === selectedFilter)

  return (
    <main className="events-page">
      <section className="events-hero">
        <div className="events-container events-hero-content">
          <nav className="events-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Events</span>
          </nav>
          <p className="events-eyebrow">{eventsPageContent.eyebrow}</p>
          <h1>{eventsPageContent.title}</h1>
          <p className="events-hero-lede">{eventsPageContent.description}</p>
        </div>
      </section>

      <section className="events-list-section" id="events" aria-label="Events">
        <div className="events-filter-bar">
          <div
            className="events-container events-filter-list"
            aria-label={eventsPageContent.filterLabel}
          >
            {eventFilters.map((filter) => (
              <button
                className={selectedFilter === filter ? 'is-active' : ''}
                type="button"
                key={filter}
                aria-pressed={selectedFilter === filter}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="events-container">
          <div className="events-grid" aria-live="polite">
            {filteredEvents.map((event) => {
              const card = (
                <>
                  <div className="event-card-cover">
                    <div className="event-date" aria-label={`${event.day} ${event.month}`}>
                      <strong>{event.day}</strong>
                      <span>{event.month}</span>
                    </div>
                    <BrandFigures className="event-brand-figures" />
                    <span
                      className={`event-status${event.status === 'Completed' ? ' is-completed' : ''}`}
                    >
                      {event.status}
                    </span>
                  </div>
                  <div className="event-card-content">
                    <p className="event-type">{event.format}</p>
                    <h2>{event.title}</h2>
                    <p className="event-location">
                      <MapPin size={15} aria-hidden="true" />
                      {event.location}
                    </p>
                    <span className="event-register-link">
                      {eventsPageContent.viewDetails}
                      <ArrowRight size={17} aria-hidden="true" />
                    </span>
                  </div>
                </>
              )
              const cardClassName = `event-card event-card--${event.theme}`
              const cardStyle = { '--accent': event.accent }

              return Object.hasOwn(eventDetails, event.slug) ? (
                <Link
                  className={cardClassName}
                  key={event.slug}
                  style={cardStyle}
                  to={`/${event.slug}`}
                >
                  {card}
                </Link>
              ) : (
                <a
                  className={cardClassName}
                  href="#"
                  key={event.slug}
                  style={cardStyle}
                >
                  {card}
                </a>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Events
