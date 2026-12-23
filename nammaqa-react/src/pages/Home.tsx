import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import BrandFigures from '../components/BrandFigures.tsx'
import {
  ArrowRight, Brain, Bug, ChartNoAxesCombined, Check, CheckCircle2,
  Code2, FileText, Megaphone, Palette, Server, ShieldCheck, Star,
  Target, Users,
} from 'lucide-react'
import { homeContent } from '../data/home.ts'
import '../styles/home.css'

const featureIcons: Record<string, LucideIcon> = {
  checkCircle: CheckCircle2,
  users: Users,
  target: Target,
  fileText: FileText,
}

const domainIcons: Record<string, LucideIcon> = {
  bug: Bug,
  code: Code2,
  palette: Palette,
  chart: ChartNoAxesCombined,
  server: Server,
  brain: Brain,
  shield: ShieldCheck,
  megaphone: Megaphone,
}

const chipIcons: Record<string, LucideIcon> = { check: Check, shield: ShieldCheck }

function Home() {
  const [batchType, setBatchType] = useState<'ongoing' | 'upcoming'>('ongoing')
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false)
  const { hero, partners, partnersLabel, labels, why, domains, batches, community, stories, articles, newsletter } = homeContent

  return (
    <div className="namma-home">
      <section className="nqa-hero">
        <div className="nqa-wrap nqa-hero-grid">
          <div className="nqa-hero-copy">
            <span className="nqa-eyebrow light">{hero.eyebrow}</span>
            <h1>{hero.title[0]} <em>{hero.title[1]}</em></h1>
            <p className="nqa-lede">{hero.lede}</p>
            <div className="nqa-hero-actions">
              {hero.actions.map((action) => (
                <Link
                  className={`nqa-btn nqa-btn-${action.style}`}
                  key={action.label}
                  to={action.to}
                >
                  {action.label} {action.arrow && <ArrowRight size={18} />}
                </Link>
              ))}
            </div>
            <div className="nqa-stats">
              {hero.stats.map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}
            </div>
          </div>
          <div className="nqa-hero-art" aria-hidden="true">
            <div className="nqa-halo" />
            <BrandFigures className="nqa-hero-logo" />
            {hero.chips.map(({ title, detail, icon, color }, index) => {
              const Icon = chipIcons[icon]
              return (
                <div className={`nqa-float-chip nqa-chip-${index === 0 ? 'one' : 'two'}`} key={title}>
                  <span className={`nqa-chip-icon ${color}`}><Icon size={16} /></span>
                  {title}<small>{detail}</small>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="nqa-placed">
        <p>{partnersLabel}</p>
        <div className="nqa-marquee">
          <div className="nqa-marquee-row">
            {[...partners, ...partners].map((partner, index) => <span key={`${partner}-${index}`}>{partner}</span>)}
          </div>
        </div>
      </div>

      <section className="nqa-section nqa-why" id="why">
        <div className="nqa-wrap">
          <div className="nqa-section-head">
            <span className="nqa-eyebrow">{why.eyebrow}</span>
            <h2>{why.title}</h2>
            <p>{why.description}</p>
          </div>
          <div className="nqa-why-grid">
            {why.cards.map(({ icon, title, text, color }) => {
              const Icon = featureIcons[icon]
              return (
              <article className="nqa-value-card" key={title}>
                <span className={`nqa-value-icon ${color}`}><Icon size={24} /></span>
                <h3>{title}</h3><p>{text}</p>
              </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="nqa-section" id="domains">
        <div className="nqa-wrap">
          <div className="nqa-section-head">
            <span className="nqa-eyebrow">{domains.eyebrow}</span>
            <h2>{domains.title}</h2>
            <p>{domains.description}</p>
          </div>
          <div className="nqa-domain-grid">
            {domains.items.map(({ icon, title, text, color }) => {
              const Icon = domainIcons[icon]
              return (
              <Link className={`nqa-domain-card ${color}`} to="/courses" key={title}>
                <span className="nqa-domain-icon"><Icon size={24} /></span>
                <h3>{title}</h3><p>{text}</p>
                <span className="nqa-card-more">{labels.viewCourses} <ArrowRight size={15} /></span>
              </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="nqa-section nqa-batches" id="batches">
        <div className="nqa-wrap">
          <div className="nqa-section-head compact">
            <span className="nqa-eyebrow">{batches.eyebrow}</span>
            <h2>{batches.title}</h2>
            <p>{batches.description}</p>
          </div>
          <div className="nqa-tabs" aria-label="Batch type">
            <button className={batchType === 'ongoing' ? 'active' : ''} onClick={() => setBatchType('ongoing')} type="button">{labels.ongoingBatches}</button>
            <button className={batchType === 'upcoming' ? 'active' : ''} onClick={() => setBatchType('upcoming')} type="button">{labels.upcomingBatches}</button>
          </div>
          <div className="nqa-batch-grid">
            {batches[batchType].map((batch) => (
              <article className="nqa-batch-card" key={batch.title}>
                <div className="nqa-batch-art"><span className={`nqa-mode ${batch.mode}`}>{batch.mode}</span><BrandFigures className="nqa-batch-logo" /></div>
                <div className="nqa-batch-body">
                  <h3>{batch.title}</h3>
                  <div className="nqa-batch-meta"><span>{batch.duration}</span><span className="nqa-rating"><Star size={13} fill="currentColor" /> {batch.rating}</span></div>
                  <a className="nqa-enroll" href="#newsletter">{labels.enrollNow}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nqa-section nqa-community">
        <div className="nqa-wrap nqa-community-grid">
          <div>
            <span className="nqa-eyebrow light">{community.eyebrow}</span>
            <h2>{community.title}</h2>
            <p>{community.description}</p>
            <Link className="nqa-btn nqa-btn-gold" to="/nademundhe">{community.action} <ArrowRight size={18} /></Link>
          </div>
          <div className="nqa-community-art"><BrandFigures /></div>
        </div>
      </section>

      <section className="nqa-section" id="stories">
        <div className="nqa-wrap">
          <div className="nqa-section-head">
            <span className="nqa-eyebrow">{stories.eyebrow}</span>
            <h2>{stories.title}</h2>
            <p>{stories.description}</p>
          </div>
          <div className="nqa-story-grid">
            {stories.items.map((story) => (
              <article className="nqa-story-card" key={story.name}>
                <span className="nqa-quote">“</span><p>{story.quote}</p>
                <div className="nqa-person"><span className={`nqa-avatar ${story.color}`}>{story.name[0]}</span><div><b>{story.name}</b><small>{story.role}</small></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nqa-section nqa-articles" id="articles">
        <div className="nqa-wrap">
          <div className="nqa-section-head">
            <span className="nqa-eyebrow">{articles.eyebrow}</span>
            <h2>{articles.title}</h2>
            <p>{articles.description}</p>
          </div>
          <div className="nqa-article-grid">
            {articles.items.map((article) => (
              <Link className="nqa-article-card" to="/blog" key={article.title}>
                <div className={`nqa-article-thumb ${article.color}`}><b>{article.tag}</b></div>
                <div className="nqa-article-copy"><h3>{article.title}</h3><span>{article.date} · {labels.articlePublisher}</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="nqa-section nqa-newsletter" id="newsletter">
        <div className="nqa-wrap nqa-newsletter-grid">
          <div><h2>{newsletter.title}</h2><p>{newsletter.description}</p></div>
          <form onSubmit={(event) => {
            event.preventDefault()
            setNewsletterSubmitted(true)
          }}>
            <input type="email" placeholder={newsletter.placeholder} aria-label="Email address" required />
            <button className="nqa-btn nqa-btn-primary" type="submit">{newsletter.submit}</button>
          </form>
          {newsletterSubmitted && <p className="nqa-newsletter-status" role="status">{newsletter.success}</p>}
        </div>
      </section>
    </div>
  )
}

export default Home
