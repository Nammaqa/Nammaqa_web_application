import { useEffect, useMemo, useState } from 'react'
import { BriefcaseBusiness, Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { jobListings, staticContentPages } from '../data/contentPages.ts'
import '../styles/additional-pages.css'

const companyColors = ['#001848', '#c00000', '#a9781a', '#0f8f83', '#6a2fa0', '#1667a8']

interface FilterChipsProps {
  label: string
  onChange: (value: string) => void
  options: string[]
  value: string
}

function FilterChips({ label, onChange, options, value }: FilterChipsProps) {
  return (
    <div className="native-jobs__facet-row">
      <span className="native-jobs__facet-label">{label}</span>
      <div aria-label={`${label} filters`} className="native-jobs__chips" role="group">
        {options.map((option) => (
          <button
            aria-pressed={value === option}
            className={`native-jobs__chip${value === option ? ' is-active' : ''}`}
            key={option}
            onClick={() => onChange(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

function Jobs() {
  const content = staticContentPages.jobs
  const initialJobCount = content.initialJobCount
  const [status, setStatus] = useState('current')
  const [skill, setSkill] = useState('All')
  const [experience, setExperience] = useState('All')
  const [location, setLocation] = useState('All')
  const [visibleCount, setVisibleCount] = useState(initialJobCount)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'nJobs — QA & Tech Jobs Updated Daily | NammaQA'
    return () => {
      document.title = previousTitle
    }
  }, [])

  const filteredJobs = useMemo(() => jobListings.filter((job) => (
    job.status === status
    && (skill === 'All' || job.skills.includes(skill))
    && (experience === 'All' || job.experience === experience)
    && (location === 'All' || job.location === location)
  )), [experience, location, skill, status])
  const visibleJobs = filteredJobs.slice(0, visibleCount)
  const remainingJobs = filteredJobs.length - visibleJobs.length

  return (
    <main className="native-jobs">
      <section className="native-page-hero">
        <div className="native-page-hero__wrap">
          <div className="native-page-hero__crumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">nJobs</span>
          </div>
          <span className="native-page-hero__eyebrow">{content.heroEyebrow}</span>
          <h1>{content.heroTitle}</h1>
          <p className="native-page-hero__lede">{content.heroDescription}</p>
          <div className="native-jobs__hero-stats">
            {content.stats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <section aria-label="Filter jobs" className="native-jobs__filterbar">
        <div className="native-jobs__filter-wrap">
          <div className="native-jobs__facet-row">
            <span className="native-jobs__facet-label">Status</span>
            <div aria-label="Job status" className="native-jobs__status-tabs" role="group">
              {[
                ['current', 'Current jobs'],
                ['previous', 'Previous jobs'],
              ].map(([value, label]) => (
                <button
                  aria-pressed={status === value}
                  className={`native-jobs__status-tab${status === value ? ' is-active' : ''}`}
                  key={value}
                  onClick={() => setStatus(value)}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <FilterChips label="Skill" onChange={setSkill} options={content.skillFilters} value={skill} />
          <FilterChips label="Experience" onChange={setExperience} options={content.experienceFilters} value={experience} />
          <FilterChips label="Location" onChange={setLocation} options={content.locationFilters} value={location} />
        </div>
      </section>

      <section className="native-jobs__results">
        <div className="native-jobs__results-wrap">
          <p aria-live="polite" className="native-jobs__count">
            {filteredJobs.length} {status} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
          </p>
          {visibleJobs.length > 0 ? (
            <div className="native-jobs__grid">
              {visibleJobs.map((job, index) => {
                const isClosed = job.status === 'previous'
                return (
                  <Link
                    className="native-jobs__card"
                    key={`${job.role}-${job.company}`}
                    to="/njob-detail"
                  >
                    <div className="native-jobs__card-top">
                      <span
                        aria-hidden="true"
                        className="native-jobs__company-mark"
                        style={{ backgroundColor: companyColors[index % companyColors.length] }}
                      >
                        {job.company.slice(0, 1)}
                      </span>
                      <div className="native-jobs__title">
                        <h2>{job.role}</h2>
                        <span>{job.company}</span>
                      </div>
                      {job.posted === 'Today' && !isClosed && (
                        <span className="native-jobs__badge native-jobs__badge--new">New today</span>
                      )}
                      {isClosed && <span className="native-jobs__badge">Closed</span>}
                    </div>
                    <div className="native-jobs__meta">
                      <span><MapPin size={14} aria-hidden="true" />{job.location} · {job.mode}</span>
                      <span><BriefcaseBusiness size={14} aria-hidden="true" />{job.experience}</span>
                      <span><Clock3 size={14} aria-hidden="true" />{job.type}</span>
                    </div>
                    <div className="native-jobs__skills">
                      {job.skills.map((jobSkill) => <span key={jobSkill}>{jobSkill}</span>)}
                    </div>
                    <div className="native-jobs__card-footer">
                      <span>Posted {job.posted}</span>
                      <span className={`native-jobs__apply${isClosed ? ' is-closed' : ''}`}>
                        {isClosed ? 'Closed' : 'Apply now'}
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <p className="native-jobs__empty">{content.emptyState}</p>
          )}
          {remainingJobs > 0 && (
            <div className="native-jobs__more">
              <button onClick={() => setVisibleCount((count) => count + initialJobCount)} type="button">
                Load more jobs ({remainingJobs} left)
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Jobs
