import { useMemo, useState } from 'react'
import { ArrowRight, Search, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { staticContentPages, storeResources } from '../data/contentPages.js'
import '../styles/additional-pages.css'

const resourceTypes = ['All', ...new Set(storeResources.map(({ type }) => type))]

function Store() {
  const [activeType, setActiveType] = useState('All')
  const [query, setQuery] = useState('')
  const content = staticContentPages.store

  const filteredResources = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return storeResources.filter((resource) => {
      const matchesType = activeType === 'All' || resource.type === activeType
      const matchesSearch = !searchTerm
        || `${resource.title} ${resource.description} ${resource.type}`.toLowerCase().includes(searchTerm)
      return matchesType && matchesSearch
    })
  }, [activeType, query])

  return (
    <main className="content-page store-page">
      <header className="content-hero">
        <div className="content-wrap">
          <nav aria-label="Breadcrumb" className="store-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">nStore</span>
          </nav>
          <p className="content-eyebrow">nStore</p>
          <h1>{content.heroTitle}</h1>
          <p className="content-lede">{content.heroDescription}</p>
          <div className="content-stats">
            {content.stats.map(([value, label]) => <span key={value}><b>{value}</b> {label}</span>)}
          </div>
        </div>
      </header>

      <section className="content-section">
        <div className="content-wrap">
          <div className="section-heading">
            <div>
              <p className="content-eyebrow">{content.stepsEyebrow}</p>
              <h2>{content.stepsTitle}</h2>
            </div>
            <p>{content.stepsDescription}</p>
          </div>
          <div className="steps-grid">
            {content.steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section content-section--tint" id="resources">
        <div className="content-wrap">
          <div className="section-heading">
            <div>
              <p className="content-eyebrow">{content.resourceEyebrow}</p>
              <h2>{content.resourceTitle}</h2>
            </div>
            <label className="content-search">
              <Search size={18} aria-hidden="true" />
              <span className="visually-hidden">Search resources</span>
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder={content.searchPlaceholder}
                value={query}
              />
            </label>
          </div>
          <div className="content-filter-row" aria-label="Filter resources">
            {resourceTypes.map((type) => (
              <button
                aria-pressed={activeType === type}
                className={activeType === type ? 'is-active' : ''}
                key={type}
                onClick={() => setActiveType(type)}
                type="button"
              >
                {type}
              </button>
            ))}
          </div>
          <div className="resource-grid">
            {filteredResources.map((resource, index) => (
              <article className={`resource-card${resource.featured ? ' is-featured' : ''}`} key={resource.title}>
                <div className={`resource-card__art resource-card__art--${index % 5}`}>
                  <span>{resource.type}</span><strong>{resource.format}</strong>
                </div>
                <div className="resource-card__content">
                  <p className="resource-card__meta">★ {resource.rating} <span>·</span> {resource.downloads} downloads</p>
                  <h3><Link to={`/nstore-resource/${resource.slug}`}>{resource.title}</Link></h3>
                  <p>{resource.description}</p>
                  <div className="resource-card__footer">
                    <span className="resource-price">
                      {resource.price ? `₹${resource.price}` : 'Free'}
                      {resource.oldPrice && <del>₹{resource.oldPrice}</del>}
                    </span>
                    <Link
                      className="content-button content-button--small"
                      to={`/nstore-resource/${resource.slug}`}
                    >
                      {resource.price ? 'Get resource' : 'Get for free'} <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredResources.length === 0 && (
            <p className="content-empty" role="status">{content.emptyState}</p>
          )}
        </div>
      </section>

      <section className="content-section">
        <div className="content-wrap store-assurance">
          <ShieldCheck size={30} aria-hidden="true" />
          <div><h2>{content.assuranceTitle}</h2><p>{content.assuranceDescription}</p></div>
          <Link className="content-text-link" to="/contact">{content.assuranceAction} <ArrowRight size={16} /></Link>
        </div>
      </section>

    </main>
  )
}

export default Store
