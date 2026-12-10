import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Button from '../components/Button.jsx'
import { courses, coursesPageContent } from '../data/courses.js'
import '../styles/additional-pages.css'

function CourseDetails() {
  const { slug } = useParams()
  const course = courses.find((item) => item.slug === slug)

  if (!course) {
    return (
      <section className="container empty-page">
        <p className="eyebrow">{coursesPageContent.notFoundEyebrow}</p>
        <h1>{coursesPageContent.notFoundTitle}</h1>
        <Link className="text-link" to="/courses">{coursesPageContent.notFoundAction}</Link>
      </section>
    )
  }

  if (course.details) {
    const details = course.details
    return (
      <main className="content-page detail-page course-detail-page">
        <div className="content-wrap detail-wrap">
          <nav aria-label="Breadcrumb" className="content-breadcrumb">
            <span><Link to="/">Home</Link></span><span>/</span>
            <span><Link to="/courses">Courses</Link></span><span>/</span>
            <span aria-current="page">Software Testing</span>
          </nav>
          <div className="course-detail-layout">
            <article className="course-detail-main">
              <p className="content-eyebrow">{details.eyebrow}</p>
              <h1>{details.title}</h1>
              <p className="content-lede">{details.description}</p>
              <div className="course-facts">
                {details.facts.map(([label, value]) => <span key={label}><b>{label}</b>{value}</span>)}
              </div>
              <section className="content-section--compact">
                <h2>{details.outcomeTitle}</h2>
                <p>{details.outcomeDescription}</p>
                <div className="course-outcomes">{details.outcomes.map(([title, detail]) => <article key={title}><Check size={18} /><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
              </section>
              <section className="content-section--compact">
                <h2>{details.syllabusTitle}</h2><p>{details.syllabusDescription}</p>
                <div className="course-syllabus">{details.syllabus.map(([title, detail], index) => <details key={title}><summary><span>0{index + 1}</span><b>{title}</b><ArrowRight size={16} /></summary><p>{detail}</p></details>)}</div>
              </section>
              <section className="content-section--compact">
                <h2>{details.audienceTitle}</h2>
                <p>{details.audienceDescription}</p>
                <div className="course-audience">{details.audience.map((item) => <span key={item}><Check size={16} /> {item}</span>)}</div>
              </section>
              <section className="content-section--compact">
                <h2>{details.toolsTitle}</h2><p>{details.toolsDescription}</p>
                <div className="job-card__skills">{details.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              </section>
              <div className="course-completion-note">{details.completionNote}</div>
              <section className="content-section--compact">
                <h2>{details.relatedTitle}</h2>
                <div className="related-resource-grid">{details.related.map(([title, category]) => <Link key={title} to="/courses">{title} <span>{category}</span></Link>)}</div>
              </section>
            </article>
            <aside className="course-buy-card">
              <p className="content-eyebrow">{details.buyCard.eyebrow}</p><h2>{details.buyCard.title}</h2>
              <dl>{details.buyCard.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <Button to="/contact">Enrol now <ArrowRight size={15} /></Button>
              <a className="content-text-link" href="https://wa.me/917676401716">{details.buyCard.whatsapp} <ArrowRight size={15} /></a>
            </aside>
          </div>
        </div>
      </main>
    )
  }

  return (
    <section className="detail-hero">
      <div className="container detail-content">
        <Link className="back-link" to="/courses">← All courses</Link>
        <p className="eyebrow">{course.category}</p>
        <h1>{course.title}</h1>
        <p className="page-intro">{course.description}</p>
        <div className="detail-facts">
          <span>{course.duration}</span>
          <span>{course.level}</span>
          <span>Practical, guided learning</span>
        </div>
        <Button to="/contact">Ask about this course</Button>
      </div>
    </section>
  )
}

export default CourseDetails
