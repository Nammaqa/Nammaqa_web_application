import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  UserRound,
} from 'lucide-react'
import {
  batchFilters,
  batchCourseAreas,
  batchTestimonials,
  batchesPageContent,
  startedBatches,
  upcomingBatches,
} from '../data/batches.ts'
import '../styles/batches.css'

const batchAccents: Record<string, string> = {
  'PS-ST': '#001848',
  'PS-JD': '#1667a8',
  'PS-PY': '#0f8f83',
  'PS-MERN': '#7b3fb0',
  'PS-AIML': '#c00000',
  'PS-DO': '#a9781a',
}

type Batch = (typeof upcomingBatches)[number] | (typeof startedBatches)[number]

interface BatchCardProps {
  batch: Batch & { week?: string }
  started?: boolean
}

function BatchCard({ batch, started = false }: BatchCardProps) {
  const seatsMessage = `${batch.seatsLeft} of ${batch.seatCapacity} seats left`
  const seatsFilled = `${Math.round(((batch.seatCapacity - batch.seatsLeft) / batch.seatCapacity) * 100)}%`
  const startDate = batch.startLabel.replace(/^(Starts|Started)\s+/, '')

  return (
    <article
      className={`batch-catalogue-card${started ? ' is-started' : ''}`}
      style={{ '--batch-accent': batchAccents[batch.code] || '#001848' }}
    >
      <div className="batch-card-top">
        <span className={started ? 'batch-status batch-status--started' : 'batch-status batch-status--upcoming'}>
          {started ? batch.week : 'Upcoming'}
        </span>
        <div className="batch-code">{batch.code} · {batch.track}</div>
        <h3>{batch.title}</h3>
      </div>

      <div className="batch-card-body">
        <div className="batch-card-details">
          <span>
            <CalendarDays size={16} aria-hidden="true" />
            <span>{started ? 'Started' : 'Starts'} <strong>{startDate}</strong></span>
          </span>
          <span>
            <Clock3 size={16} aria-hidden="true" />
            {batch.duration} · {batch.delivery}
          </span>
          <span>
            <MapPin size={16} aria-hidden="true" />
            {batch.location}
          </span>
          <span>
            <UserRound size={16} aria-hidden="true" />
            <span>Trainer: <strong>{batch.trainer}</strong></span>
          </span>
        </div>

        <div className="batch-seats">
          <div className="batch-seats-label">
            <span>{seatsMessage}</span>
            {batch.seatsLeft <= 5 && <strong>Filling fast</strong>}
          </div>
          <div
            className="batch-seats-meter"
            role="img"
            aria-label={`${batch.seatCapacity - batch.seatsLeft} of ${batch.seatCapacity} seats filled`}
          >
            <span style={{ width: seatsFilled }} />
          </div>
        </div>

        <div className="batch-skills" aria-label="Skills covered">
          {batch.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

        <div className="batch-card-footer">
          <strong>{batch.price}</strong>
          <Link to="/contact" className="batch-enrol-link">
            Enrol now <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

function Batches() {
  const [selectedFilter, setSelectedFilter] = useState(batchFilters[0])
  const content = batchesPageContent
  const filteredBatches =
    selectedFilter === 'All'
      ? upcomingBatches
      : upcomingBatches.filter((batch) => batch.category === selectedFilter)

  return (
    <div className="batches-page">
      <section className="batches-hero">
        <div className="container batches-hero-content">
          <nav className="batches-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/courses">nAcademy</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Batches</span>
          </nav>

          <div className="batches-hero-copy">
            <p className="batches-eyebrow">{content.hero.eyebrow}</p>
            <h1>
              {content.hero.title[0]} <em>{content.hero.title[1]}</em>
            </h1>
            <p className="batches-hero-intro">{content.hero.intro}</p>
            <div className="batches-review-badge" aria-label={`${content.hero.reviewRating} out of 5 based on 820 plus Google reviews`}>
              <span className="batches-google-wordmark" aria-label="Google">
                <span className="google-blue">G</span>
                <span className="google-red">o</span>
                <span className="google-yellow">o</span>
                <span className="google-blue">g</span>
                <span className="google-green">l</span>
                <span className="google-red">e</span>
              </span>
              <span className="batches-review-divider" aria-hidden="true" />
              <div>
                <strong>{content.hero.reviewRating} <span className="batches-review-stars" aria-hidden="true">{content.hero.reviewStars}</span></strong>
                <small>{content.hero.reviewNote}</small>
              </div>
            </div>
          </div>

          <div className="batches-hero-stats">
            {content.hero.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="batches-section batches-upcoming" aria-labelledby="upcoming-title">
        <div className="container">
          <div className="batches-section-heading">
            <div>
              <p className="batches-section-eyebrow">{content.upcoming.eyebrow}</p>
              <h2 id="upcoming-title">{content.upcoming.title}</h2>
              <p>{content.upcoming.description}</p>
            </div>
            <Link to="/courses" className="batches-text-link">
              {content.upcoming.action} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="batches-filters" aria-label="Filter batches">
            {batchFilters.map((filter) => (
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

          <div className="batches-grid" aria-live="polite">
            {filteredBatches.map((batch) => (
              <BatchCard key={batch.code} batch={batch} />
            ))}
          </div>
        </div>
      </section>

      <section className="batches-section batches-started" aria-labelledby="started-title">
        <div className="container">
          <div className="batches-section-heading">
            <div>
              <p className="batches-section-eyebrow">{content.started.eyebrow}</p>
              <h2 id="started-title">{content.started.title}</h2>
              <p>{content.started.description}</p>
            </div>
          </div>
          <div className="batches-grid">
            {startedBatches.map((batch) => (
              <BatchCard key={`${batch.code}-${batch.startLabel}`} batch={batch} started />
            ))}
          </div>
        </div>
      </section>

      <section className="batches-proof" aria-labelledby="batch-proof-title">
        <div className="container">
          <div className="batches-section-heading">
            <div>
              <p className="batches-section-eyebrow">{content.proof.eyebrow}</p>
              <h2 id="batch-proof-title">{content.proof.title}</h2>
            </div>
          </div>
          <div className="batches-proof-grid">
            {content.proof.metrics.map(([value, stars, label]) => <div key={label}><strong>{value}</strong><span className="batches-stars">{stars}</span><small>{label}</small></div>)}
          </div>
        </div>
      </section>

      <section className="batches-section batches-testimonials" aria-labelledby="batch-testimonials-title">
        <div className="container">
          <div className="batches-section-heading">
            <div>
              <p className="batches-section-eyebrow">{content.testimonials.eyebrow}</p>
              <h2 id="batch-testimonials-title">{content.testimonials.title}</h2>
              <p>{content.testimonials.description}</p>
            </div>
            <Link to="/about" className="batches-text-link">
              {content.testimonials.action} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="batches-testimonial-grid">
            {batchTestimonials.map((testimonial) => (
              <article className="batch-testimonial-card" key={testimonial.initials}>
                <div className="batch-testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p>“{testimonial.quote}”</p>
                <div className="batch-testimonial-author">
                  <span style={{ backgroundColor: testimonial.color }}>{testimonial.initials}</span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.role}</small>
                  </div>
                  <span className="batch-verified" title="Verified Google review">
                    <b aria-hidden="true">G</b> Verified
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="batches-section batches-course-paths" aria-labelledby="batch-paths-title">
        <div className="container">
          <div className="batches-section-heading">
            <div>
              <p className="batches-section-eyebrow">{content.coursePaths.eyebrow}</p>
              <h2 id="batch-paths-title">{content.coursePaths.title}</h2>
              <p>{content.coursePaths.description}</p>
            </div>
            <Link to="/courses" className="batches-text-link batches-text-link--navy">
              {content.coursePaths.action} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="batches-path-grid">
            {batchCourseAreas.map((area) => (
              <Link
                className="batch-path-card"
                key={area.title}
                to="/courses"
                style={{ '--batch-path-accent': area.accent }}
              >
                <span aria-hidden="true"><BookOpenCheck size={23} /></span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <span className="batch-path-link">View courses <ArrowRight size={14} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="batches-section batches-final-section">
        <div className="container">
          <div className="batches-cta">
            <h2>{content.callToAction.title}</h2>
            <p>{content.callToAction.description}</p>
            <div className="batches-cta-actions">
              <Link to="/contact" className="batches-demo-link">
                {content.callToAction.demo} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="https://wa.me/917676401716" className="batches-whatsapp-link">
                <MessageCircle size={16} aria-hidden="true" /> {content.callToAction.whatsapp}
              </a>
            </div>
            <div className="batches-cta-phone">{content.callToAction.phone}</div>
          </div>
        </div>
      </section>

      <div className="batches-sticky-cta">
        <a href="https://wa.me/917676401716" className="batches-sticky-whatsapp">{content.callToAction.stickyWhatsapp}</a>
        <Link to="/contact" className="batches-sticky-demo">{content.callToAction.stickyDemo}</Link>
      </div>
    </div>
  )
}

export default Batches
