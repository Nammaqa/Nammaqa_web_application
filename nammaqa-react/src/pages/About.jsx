import { Link } from 'react-router-dom'
import { MarketingPageHero } from '../components/MarketingPageLayout.jsx'
import { aboutContent } from '../data/about.js'

function CheckIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="m20 6-11 11-5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
    </svg>
  )
}

function About() {
  const { hero, sections } = aboutContent

  return (
    <>
      <MarketingPageHero
        current={hero.current}
        eyebrow={hero.eyebrow}
        lede={hero.lede}
        title={hero.title}
      />
      <main className="native-about__content">
        <h2>{sections.whoTitle}</h2>
        <p>
          {sections.whoDescription.map((part, index) => (
            part.strong
              ? <b key={index}>{part.text}</b>
              : <span key={index}>{part.text}</span>
          ))}
        </p>

        <h2>{sections.valuesTitle}</h2>
        <div className="native-about__value-cards">
          {sections.values.map((value) => (
            <article className="native-about__value-card" key={value.title}>
              <span className="native-about__icon" style={{ background: value.accent, color: value.checkColor }}>
                <CheckIcon />
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>

        <h2>{sections.metricsTitle}</h2>
        <div className="native-about__value-cards">
          {sections.metrics.map(([value, label]) => (
            <article className="native-about__value-card" key={label}>
              <h3 className="native-about__metric">{value}</h3>
              <p>{label}</p>
            </article>
          ))}
        </div>

        <h2>{sections.groupTitle}</h2>
        <p>{sections.groupDescription}</p>
        <Link className="native-about__cta" to="/contact">{sections.action}</Link>
      </main>
    </>
  )
}

export default About
