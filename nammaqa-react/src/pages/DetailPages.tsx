import { useState } from 'react'
import type { FormEvent, MouseEvent } from 'react'
import {
  ArrowLeft, ArrowRight, Bookmark, Check, Copy, Heart, MapPin, Share2, X,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { blogPosts, jobListings, staticContentPages, storeResources } from '../data/contentPages.ts'
import { interviewInsightsContent } from '../data/interviewInsights.ts'
import '../styles/additional-pages.css'

interface BreadcrumbItem {
  label: string
  to?: string
}

function PageBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="content-breadcrumb">
      {items.map((item, index) => (
        <span key={item.label}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}

interface DemoCheckoutProps {
  title: string
  price: string
  onClose: () => void
  onComplete: () => void
  complete: boolean
}

function DemoCheckout({ title, price, onClose, onComplete, complete }: DemoCheckoutProps) {
  return (
    <div className="content-modal-backdrop" onMouseDown={(event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section aria-labelledby="detail-checkout-title" aria-modal="true" className="content-modal" role="dialog">
        <button aria-label="Close checkout" className="content-modal__close" onClick={onClose} type="button"><X size={20} /></button>
        {complete ? (
          <div className="checkout-success">
            <span className="checkout-success__icon"><Check size={28} /></span>
            <p className="content-eyebrow">Demo checkout</p>
            <h2 id="detail-checkout-title">You&apos;re all set</h2>
            <p>This prototype does not collect payment or send a download link.</p>
            <button className="content-button" onClick={onClose} type="button">Done</button>
          </div>
        ) : (
          <>
            <p className="content-eyebrow">Secure checkout</p>
            <h2 id="detail-checkout-title">{title}</h2>
            <p className="checkout-product">One-time payment <strong>{price}</strong></p>
            <form className="content-form" onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault()
              onComplete()
            }}>
              <label>Email <small>(the access link would be sent here)</small><input autoComplete="email" required type="email" /></label>
              <label>Full name<input autoComplete="name" required /></label>
              <fieldset>
                <legend>Pay using</legend>
                <label><input defaultChecked name="detail-payment" type="radio" /> UPI</label>
                <label><input name="detail-payment" type="radio" /> Card</label>
                <label><input name="detail-payment" type="radio" /> Netbanking</label>
              </fieldset>
              <button className="content-button" type="submit">Continue to demo checkout</button>
              <p className="content-form-note">No payment is processed in this prototype.</p>
            </form>
          </>
        )}
      </section>
    </div>
  )
}

export function BlogPost() {
  const post = blogPosts.find((item) => item.article)
  if (!post?.article) return null

  const article = post.article
  const [likes, setLikes] = useState(post.likes)
  const [comments, setComments] = useState(article.comments)
  const [submitted, setSubmitted] = useState(false)
  const [shareMessage, setShareMessage] = useState('')

  async function shareArticle() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.')
      }

      await navigator.clipboard.writeText(window.location.href)
      setShareMessage('Article link copied to the clipboard.')
    } catch (error) {
      setShareMessage(error instanceof Error ? error.message : 'Unable to copy the article link.')
    }
  }

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const text = String(formData.get('comment') ?? '').trim()
    setComments((current) => [{ initials: name.slice(0, 2).toUpperCase(), name, date: 'Just now', text }, ...current])
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <main className="content-page detail-page">
      <div className="content-wrap detail-wrap">
        <PageBreadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: post.category }, { label: post.subcategory }]} />
        <article className="article-layout">
          <div className="article-main">
            <p className="content-eyebrow">{post.category} <span>·</span> {post.subcategory}</p>
            <h1>{post.title}</h1>
            <div className="detail-byline">
              <span className="detail-avatar">{article.authorInitials}</span><span><b>{post.author}</b><small>{post.date} · {post.readTime} read</small></span>
              <button className="icon-action" onClick={shareArticle} type="button"><Share2 size={16} /> Share</button>
            </div>
            <p className="article-lede">{article.lede}</p>
            {article.sections.slice(0, 3).map((section) => (
              <section className="article-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.code && (
                  <div className="article-code">
                    <p>{section.codeTitle}</p>
                    <pre><code>{section.code}</code></pre>
                  </div>
                )}
              </section>
            ))}
            <section className="article-section">
              <h2>{article.takeawaysTitle}</h2>
              <ul>{article.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
              <p>{article.conclusion}</p>
            </section>
            <div className="article-tags">{article.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="article-actions">
              <button className="content-button content-button--outline" onClick={() => setLikes((value) => value + 1)} type="button"><Heart size={16} /> Like {likes}</button>
              <button className="content-button content-button--outline" onClick={shareArticle} type="button"><Copy size={16} /> Share</button>
            </div>
            {shareMessage && <p className="content-form-note" role="status">{shareMessage}</p>}
            <section className="comments-section">
              <h2>Comments ({comments.length + post.comments - article.comments.length})</h2>
              <p className="comments-note">Showing the latest comments.</p>
              <div className="comment-list">
                {comments.map((comment, index) => (
                  <article className="comment-card" key={`${comment.name}-${index}`}>
                    <span className="detail-avatar">{comment.initials}</span>
                    <div><p><b>{comment.name}</b><time>{comment.date}</time></p><p>{comment.text}</p><button type="button">Reply</button></div>
                  </article>
                ))}
              </div>
              <form className="content-form comment-form" onSubmit={addComment}>
                <h3>Leave a comment</h3>
                <div className="content-form__row">
                  <label>Name<input name="name" required /></label>
                  <label>Email <small>(not published)</small><input name="email" required type="email" /></label>
                </div>
                <label>Comment<textarea name="comment" required rows={4} /></label>
                <button className="content-button" type="submit">Post comment</button>
                {submitted && <p className="content-form-note" role="status">Your comment was added to this local demo.</p>}
              </form>
            </section>
          </div>
          <aside className="article-sidebar">
            <div className="article-author">
              <span className="detail-avatar detail-avatar--large">{article.authorInitials}</span>
              <h2>{post.author}</h2>
              <p>{article.authorBio}</p>
              <Link className="content-text-link" to="/trainers">Meet our trainers <ArrowRight size={15} /></Link>
            </div>
            <div className="article-related">
              <p className="content-eyebrow">{article.relatedEyebrow}</p>
              {article.related.map((title) => <Link key={title} to="/blog">{title}</Link>)}
            </div>
          </aside>
        </article>
      </div>
    </main>
  )
}

export function StoreResource() {
  const { slug } = useParams()
  const resource = slug
    ? storeResources.find((item) => item.slug === slug)
    : storeResources[0]
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [checkoutComplete, setCheckoutComplete] = useState(false)
  const price = resource?.price ? `₹${resource.price}` : 'Free'
  const discount = resource?.oldPrice
    ? `${Math.round((1 - resource.price / resource.oldPrice) * 100)}% off`
    : null
  const relatedResources = resource
    ? storeResources.filter((item) => item.slug !== resource.slug).slice(0, 3)
    : []

  if (!resource) {
    const content = staticContentPages.store
    return (
      <main className="content-page detail-page">
        <div className="content-wrap detail-wrap">
          <h1>{content.notFoundTitle}</h1>
          <p className="content-lede">{content.notFoundDescription}</p>
          <Link className="content-button" to="/store">{content.notFoundAction} <ArrowRight size={16} /></Link>
        </div>
      </main>
    )
  }

  const detail = resource.detail

  return (
    <main className="content-page detail-page">
      <div className="content-wrap detail-wrap">
        <PageBreadcrumb items={[{ label: 'Home', to: '/' }, { label: 'nStore', to: '/store' }, { label: resource.title }]} />
        <div className="product-layout">
          <article className="product-main">
            <div className="product-cover"><span>{resource.type} · {resource.format}</span><b>{resource.format}</b><small>NammaQA mentor resource</small></div>
            <p className="content-eyebrow">{resource.type} · {resource.format}</p>
            <h1>{resource.title}</h1>
            <p className="content-lede">{resource.description}</p>
            <p className="product-meta">★ {resource.rating} <span>·</span> {resource.downloads} downloads <span>·</span> {resource.format}</p>
            <section className="content-card">
              <h2>{detail?.aboutTitle || 'About this resource'}</h2>
              <p>{detail?.about || resource.description}</p>
            </section>
            {detail ? (
              <>
                <section className="content-section--compact">
                  <h2>{detail.featuresTitle}</h2>
                  <div className="product-feature-grid">
                    {detail.features.map(([title, description]) => <div className="product-feature" key={title}><Check size={17} /><span><b>{title}</b><small>{description}</small></span></div>)}
                  </div>
                </section>
                <section className="content-section--compact">
                  <h2>{detail.audienceTitle}</h2>
                  <div className="product-feature-grid">
                    {detail.audiences.map(([title, description]) => <div className="product-feature" key={title}><Check size={17} /><span><b>{title}</b><small>{description}</small></span></div>)}
                  </div>
                </section>
              </>
            ) : (
              <section className="content-section--compact">
                <h2>Resource details</h2>
                <div className="product-feature-grid">
                  <div className="product-feature"><Check size={17} /><span><b>Resource type</b><small>{resource.type}</small></span></div>
                  <div className="product-feature"><Check size={17} /><span><b>Format</b><small>{resource.format}</small></span></div>
                  <div className="product-feature"><Check size={17} /><span><b>Downloads</b><small>{resource.downloads}</small></span></div>
                </div>
              </section>
            )}
            <section className="content-section--compact">
              <h2>{detail?.ratingTitle || detail?.genericRatingTitle || 'Learner rating'}</h2>
              <div className="rating-summary">
                <strong>{resource.rating}</strong>
                <span>★★★★★<small>{resource.downloads} downloads</small></span>
                {detail?.reviewDistribution?.map(([rating, percentage]) => <span key={rating}>{rating} <b>{percentage}</b></span>)}
              </div>
              {detail?.reviews && (
                <div className="review-grid">
                  {detail.reviews.map(([name, text]) => <blockquote key={name}><span>★★★★★</span><p>{text}</p><cite>{name}</cite></blockquote>)}
                </div>
              )}
            </section>
          </article>
          <aside className="product-buy-card">
            <p>{resource.format} · {resource.type}</p>
            <strong>{price} {resource.oldPrice && <del>₹{resource.oldPrice}</del>}</strong>
            {discount && <span className="product-discount">{discount}</span>}
            <p>One-time payment · lifetime access</p>
            <button className="content-button" onClick={() => {
              setCheckoutOpen(true)
              setCheckoutComplete(false)
            }} type="button">{resource.price ? 'Get instant access' : 'Get for free'} <ArrowRight size={16} /></button>
            <ul><li>Digital {resource.format} resource</li><li>Instant access after checkout</li><li>Lifetime access &amp; free updates</li><li>Secure demo checkout</li></ul>
            <p className="content-form-note">Secure checkout is a demo; no payment is processed.</p>
            <p className="payment-brands">UPI · Visa · Mastercard · RuPay · Netbanking</p>
          </aside>
        </div>
        <section className="content-section--compact">
          <h2>More from nStore</h2>
          <div className="related-resource-grid">
            {relatedResources.map((item) => (
              <Link key={item.slug} to={`/nstore-resource/${item.slug}`}>
                {item.title}<span>{item.type} · {item.price ? `₹${item.price}` : 'Free'}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      {checkoutOpen && <DemoCheckout complete={checkoutComplete} onClose={() => setCheckoutOpen(false)} onComplete={() => setCheckoutComplete(true)} price={price} title={resource.title} />}
    </main>
  )
}

export function JobDetail() {
  const job = jobListings.find((item) => item.detail)
  if (!job?.detail) return null

  const detail = job.detail
  const [applyOpen, setApplyOpen] = useState(false)
  const [applicationSent, setApplicationSent] = useState(false)
  const [saved, setSaved] = useState(false)

  function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setApplicationSent(true)
  }

  return (
    <main className="content-page detail-page">
      <div className="content-wrap detail-wrap">
        <PageBreadcrumb items={[{ label: 'Home', to: '/' }, { label: 'nJobs', to: '/jobs' }, { label: job.role }]} />
        <div className="job-detail-layout">
          <article className="job-detail-main">
            <div className="job-company-banner"><span className="job-card__mark">{job.company.slice(0, 1)}</span><span><b>{job.company}</b><small>{job.type}</small></span></div>
            <h1>{job.role}</h1>
            <p className="job-detail-meta"><MapPin size={16} /> {job.location} · {job.mode} <span>·</span> 2–5 years <span>·</span> Posted today</p>
            <div className="job-detail-actions">
              <button className="content-button" onClick={() => {
                setApplyOpen(true)
                setApplicationSent(false)
              }} type="button">Apply now <ArrowRight size={16} /></button>
              <button aria-pressed={saved} className="content-button content-button--outline" onClick={() => setSaved((value) => !value)} type="button"><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save job'}</button>
              <Link className="content-text-link" to="/jobs"><ArrowLeft size={16} /> All jobs</Link>
            </div>
            {saved && <p className="content-form-note" role="status">{detail.savedMessage}</p>}
            <section className="content-section--compact"><h2>{detail.aboutTitle}</h2><p>{detail.about}</p></section>
            <section className="content-section--compact"><h2>{detail.responsibilitiesTitle}</h2><div className="product-feature-grid">{detail.responsibilities.map(([title, description]) => <div className="product-feature" key={title}><Check size={17} /><span><b>{title}</b><small>{description}</small></span></div>)}</div></section>
            <section className="content-section--compact"><h2>{detail.requirementsTitle}</h2><div className="product-feature-grid">{detail.requirements.map(([title, description]) => <div className="product-feature" key={title}><Check size={17} /><span><b>{title}</b><small>{description}</small></span></div>)}</div></section>
            <section className="content-section--compact"><h2>Skills</h2><div className="job-card__skills">{detail.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
          </article>
          <aside className="job-overview-card">
            <h2>{detail.overviewTitle}</h2>
            <p><b>Experience</b><span>2–5 years</span></p>
            <p><b>Location</b><span>{job.location} · {job.mode}</span></p>
            <p><b>Type</b><span>{job.type}</span></p>
            <p><b>Salary</b><span>{detail.salary}</span></p>
            <button className="content-button" onClick={() => setApplyOpen(true)} type="button">Apply now</button>
            <small>{detail.note}</small>
          </aside>
        </div>
        <section className="content-section--compact">
          <h2>{detail.similarTitle}</h2>
          <div className="related-resource-grid">
            {detail.similar.map(({ role, meta }) => <Link key={role} to="/njob-detail">{role} <span>{meta}</span></Link>)}
          </div>
        </section>
      </div>
      {applyOpen && (
        <div className="content-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setApplyOpen(false)
        }}>
          <section aria-labelledby="job-apply-title" aria-modal="true" className="content-modal" role="dialog">
            <button aria-label="Close application" className="content-modal__close" onClick={() => setApplyOpen(false)} type="button"><X size={20} /></button>
            {applicationSent ? (
              <div className="checkout-success"><span className="checkout-success__icon"><Check size={28} /></span><p className="content-eyebrow">Application sent</p><h2 id="job-apply-title">{detail.applicationSuccessTitle}</h2><p>{detail.applicationSuccessDescription}</p><button className="content-button" onClick={() => setApplyOpen(false)} type="button">Done</button></div>
            ) : (
              <><p className="content-eyebrow">{detail.applicationEyebrow}</p><h2 id="job-apply-title">{detail.applicationTitle}</h2><form className="content-form" onSubmit={submitApplication}>
                <label>Full name<input autoComplete="name" required /></label>
                <label>Email<input autoComplete="email" required type="email" /></label>
                <label>Phone / WhatsApp<input autoComplete="tel" required type="tel" /></label>
                <label>Resume / LinkedIn link<input placeholder="https://" required type="url" /></label>
                <button className="content-button" type="submit">Submit application</button>
                <p className="content-form-note">{detail.demoNote}</p>
              </form></>
            )}
          </section>
        </div>
      )}
    </main>
  )
}

export function InterviewQuestion() {
  type AnswerFormat = 'generic' | 'star' | 'experience'
  const [format, setFormat] = useState<AnswerFormat>('generic')
  const [unlockOpen, setUnlockOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const question = interviewInsightsContent.questions.find((item) => item.id === 'test-automation')
  if (!question || !('answerFormats' in question) || !question.primer || !question.related) {
    return null
  }
  const content = interviewInsightsContent.questionPage

  return (
    <main className="content-page detail-page">
      <div className="content-wrap detail-wrap">
        <PageBreadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Interview Insights', to: '/interview-insights' }, { label: question.domain }, { label: content.displaySkill }]} />
        <div className="question-layout">
          <article className="question-main">
            <p className="content-eyebrow">{question.domain} <span>·</span> {content.displaySkill} <span className="premium-tag">{content.premiumLabel}</span></p>
            <h1>{question.question}</h1>
            <p className="content-lede">{content.lede}</p>
            <section className="question-primer">
              <h2>{content.primerTitle} <span>{content.freeLabel}</span></h2>
              {question.primer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
            <section className="question-answers">
              <div className="section-heading">
                <div><p className="content-eyebrow">{content.formatsEyebrow}</p><h2>{content.formatsTitle}</h2></div>
                <p>{content.formatsDescription}</p>
              </div>
              <div className="content-tabs" aria-label="Answer format">
                {content.formatOptions.map(([value, label]) => (
                  <button aria-pressed={format === value} className={format === value ? 'is-active' : ''} key={value} onClick={() => setFormat(value)} type="button">{label}</button>
                ))}
              </div>
              {unlocked ? (
                <div className="answer-list">{question.answerFormats[format].map(([label, text]) => <article key={label}><b>{label}</b><p>{text}</p></article>)}</div>
              ) : (
                <div className="answer-locked">
                  <div className="answer-locked__preview">{question.answerFormats[format].map(([label, text]) => <p key={label}><b>{label}</b> {text}</p>)}</div>
                  <button className="content-button" onClick={() => setUnlockOpen(true)} type="button">{content.unlockAction} <ArrowRight size={16} /></button>
                  <p className="content-form-note">{content.paymentNote}</p>
                </div>
              )}
            </section>
            <section className="content-section--compact">
              <h2>{content.relatedTitle}</h2>
              <div className="related-resource-grid">
                {question.related.map((item) => <Link key={item.title} to="/interview-question">{item.title} <span>{item.detail}</span></Link>)}
              </div>
            </section>
          </article>
          <aside className="question-side-card">
            <p className="content-eyebrow">{content.sidebarEyebrow}</p><h2>{content.sidebarTitle}</h2>
            <p>{content.sidebarDescription}</p>
            <Link className="content-button" to="/interview-insights">{content.sidebarAction} <ArrowRight size={16} /></Link>
          </aside>
        </div>
      </div>
      {unlockOpen && (
        <DemoCheckout complete={unlocked} onClose={() => setUnlockOpen(false)} onComplete={() => setUnlocked(true)} price="₹49" title="AI-crafted answers · 3 formats" />
      )}
    </main>
  )
}
