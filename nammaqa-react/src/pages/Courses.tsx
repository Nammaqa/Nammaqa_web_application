import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { courseCategories, courses, coursesPageContent } from '../data/courses.ts'
import '../styles/courses.css'

const initialCourseCount = 9
const trackColors = {
  'Job-guaranteed diplomas': '#c00000',
  Cybersecurity: '#c00000',
  'AI Testing': '#8a2be2',
  'Individual modules': '#5c6377',
  Testing: '#001848',
  Development: '#1667a8',
  DevOps: '#0f8f83',
  'AI / ML': '#7b3fb0',
  'Data Analytics': '#a9781a',
  'UI / UX': '#e05a2b',
}
const trackColorByName: Record<string, string> = trackColors
const trackPriority = [
  'Job-guaranteed diplomas',
  'Cybersecurity',
  'AI Testing',
  'Individual modules',
  'Testing',
  'Development',
  'DevOps',
  'AI / ML',
  'Data Analytics',
  'UI / UX',
]

type Course = (typeof courses)[number]

function getCourseTrack(course: Course): string {
  return (
    trackPriority.find((category) => course.filters.includes(category)) ||
    course.filters[0]
  )
}

function getCourseAccent(course: Course): string {
  const track = getCourseTrack(course)

  return trackColorByName[track] || '#001848'
}

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState(courseCategories[0])
  const [visibleCount, setVisibleCount] = useState(initialCourseCount)
  const content = coursesPageContent
  const filteredCourses =
    selectedCategory === 'All courses'
      ? courses
      : courses.filter((course) => getCourseTrack(course) === selectedCategory)
  const visibleCourses = filteredCourses.slice(0, visibleCount)
  const remainingCount = filteredCourses.length - visibleCourses.length

  function selectCategory(category: string) {
    setSelectedCategory(category)
    setVisibleCount(initialCourseCount)
  }

  return (
    <div className="course-catalogue">
      <section className="catalogue-hero">
        <div className="container catalogue-hero-content">
          <nav className="catalogue-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">nAcademy</span>
          </nav>
          <p className="catalogue-eyebrow">{content.heroEyebrow}</p>
          <h1>{content.heroTitle}</h1>
          <p className="catalogue-intro">{content.heroDescription}</p>
          <div className="catalogue-hero-actions">
            <Link className="catalogue-primary-link" to="/login">
              {content.loginAction} <span aria-hidden="true">→</span> {content.loginHint}
            </Link>
            <Link className="catalogue-secondary-link" to="/batches">
              {content.batchesAction} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="catalogue-enquiry-link" to="/contact">
              {content.enquiryAction}
            </Link>
          </div>
        </div>
      </section>

      <section className="catalogue-portal" aria-label="Student access">
        <div className="container catalogue-portal-card">
          <div className="catalogue-portal-icon" aria-hidden="true">
            <GraduationCap size={22} />
          </div>
          <div className="catalogue-portal-copy">
            <strong>{content.portalTitle}</strong>
            <span>{content.portalDescription}</span>
          </div>
          <div className="catalogue-portal-actions">
            <Link to="/login">{content.portalLogin}</Link>
            <Link className="catalogue-portal-primary" to="/login">
              {content.portalAction} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <nav className="catalogue-filterbar" aria-label="Filter courses">
        <div className="container catalogue-filters">
          {courseCategories.map((category) => (
            <button
              className={`catalogue-filter${selectedCategory === category ? ' is-active' : ''}`}
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      <section className="catalogue-section" aria-label="Available courses">
        <div className="container">
          <div className="catalogue-course-grid" aria-live="polite">
            {visibleCourses.map((course) => (
              <Link
                className="catalogue-course-card"
                key={course.slug}
                to={`/courses/${course.slug}`}
                style={{ '--course-accent': getCourseAccent(course) }}
                aria-label={`${course.title}, ${course.duration}. View syllabus`}
              >
                <article>
                  <span className="catalogue-card-track">{course.category}</span>
                  <h2>{course.title}</h2>
                  <div className="catalogue-card-meta">
                    <span className="catalogue-card-duration">
                      {course.duration}
                    </span>
                    {course.level === 'Job guaranteed' && (
                      <span className="catalogue-card-guarantee">
                        Job guaranteed
                      </span>
                    )}
                  </div>
                  <p className="catalogue-card-description">
                    {course.description}
                  </p>
                  <span className="catalogue-card-link">
                    View syllabus <span aria-hidden="true">→</span>
                  </span>
                </article>
              </Link>
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="catalogue-load-more">
              <button
                className="catalogue-load-more-button"
                type="button"
                onClick={() =>
                  setVisibleCount((count) => count + initialCourseCount)
                }
              >
                Load more courses ({remainingCount} left)
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
          {remainingCount === 0 && selectedCategory === 'All courses' && (
            <p className="catalogue-endnote">
              That’s all {filteredCourses.length} courses
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export default Courses
