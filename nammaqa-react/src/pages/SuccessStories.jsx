import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MarketingPageHero } from '../components/MarketingPageLayout.jsx'
import { successStoriesContent } from '../data/successStories.js'

function SuccessStories() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Success Stories — NammaQA'
    return () => {
      document.title = previousTitle
    }
  }, [])
  const { hero, statistics, stories, callToAction } = successStoriesContent

  return (
    <>
      <MarketingPageHero
        current={hero.current}
        eyebrow={hero.eyebrow}
        lede={hero.lede}
        title={hero.title}
      />
      <main className="native-success__content">
        <div className="native-success__stats">
          {statistics.map(([value, label]) => (
            <div className="native-success__stat" key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="native-success__grid">
          {stories.map((story) => (
            <article
              className="native-success__card"
              key={story.name}
              style={{ '--accent': story.accent }}
            >
              <div className="native-success__person">
                <span className="native-success__avatar">{story.initials}</span>
                <div>
                  <b>{story.name}</b>
                  <span>{story.role}</span>
                </div>
              </div>
              <div className="native-success__body">
                <div aria-label="5 out of 5 stars" className="native-success__stars">★★★★★</div>
                <p className="native-success__quote">&quot;{story.quote}&quot;</p>
                <div className="native-success__meta">
                  <span className="native-success__pill native-success__pill--course">{story.course}</span>
                  <span className="native-success__pill native-success__pill--company">{story.company}</span>
                  <span className="native-success__pill native-success__pill--package">{story.package}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <section className="native-success__cta">
          <h2>{callToAction.title}</h2>
          <p>{callToAction.description}</p>
          <div className="native-success__actions">
            <Link className="native-success__action native-success__action--primary" to="/batches">
              {callToAction.primary}
            </Link>
            <Link className="native-success__action native-success__action--ghost" to="/contact">
              {callToAction.secondary}
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}

export default SuccessStories
