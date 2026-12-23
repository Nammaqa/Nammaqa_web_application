import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Heart, MessageCircle, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import BrandFigures from '../components/BrandFigures.tsx'
import { MarketingPageHero } from '../components/MarketingPageLayout.tsx'
import { blogPosts, staticContentPages } from '../data/contentPages.ts'
import '../styles/additional-pages.css'

const blogContent = staticContentPages.blog
const allCategories = ['All', ...blogContent.categories.map(({ name }) => name)]

function getInitials(name: string) {
  return name.split(' ').map((word) => word[0]).slice(0, 2).join('')
}

function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSubcategory, setActiveSubcategory] = useState('')
  const [query, setQuery] = useState('')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const selectedCategory = blogContent.categories.find(({ name }) => name === activeCategory)

  const searchTerm = query.trim().toLowerCase()
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory
    const matchesSubcategory = !activeSubcategory || post.subcategory === activeSubcategory
    const matchesQuery = !searchTerm
      || `${post.title} ${post.excerpt} ${post.subcategory} ${post.category} ${post.author}`.toLowerCase().includes(searchTerm)
    return matchesCategory && matchesSubcategory && matchesQuery
  })

  const featuredPost = activeCategory === 'All'
    ? filteredPosts.find((post) => post.featured)
    : undefined
  const listedPosts = filteredPosts.filter((post) => post !== featuredPost)

  function selectCategory(category: string) {
    setActiveCategory(category)
    setActiveSubcategory('')
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  return (
    <main className="native-blog">
      <MarketingPageHero
        current="Namma Article"
        eyebrow={blogContent.eyebrow}
        lede={blogContent.lede}
        title={blogContent.title}
      />

      <nav aria-label="Blog categories" className="native-blog__filterbar">
        <div className="native-blog__filter-wrap">
          {allCategories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`native-blog__filter-chip${activeCategory === category ? ' is-active' : ''}`}
              key={category}
              onClick={() => selectCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      <div className="native-blog__wrap">
        {selectedCategory && (
          <div aria-label={`${activeCategory} subcategories`} className="native-blog__subcategory-row">
            {[`All ${activeCategory}`, ...selectedCategory.subcategories].map((subcategory, index) => {
              const value = index === 0 ? '' : subcategory
              return (
                <button
                  aria-pressed={activeSubcategory === value}
                  className={`native-blog__subcategory${activeSubcategory === value ? ' is-active' : ''}`}
                  key={subcategory}
                  onClick={() => setActiveSubcategory(value)}
                  style={{ '--blog-accent': selectedCategory.accent }}
                  type="button"
                >
                  {subcategory}
                </button>
              )
            })}
          </div>
        )}

        <div className="native-blog__layout">
          <div className="native-blog__main">
            {featuredPost && (
              <Link
                aria-label={`Read ${featuredPost.title}`}
                className="native-blog__featured"
                to="/blog-post"
                style={{ '--blog-accent': blogContent.categories.find(({ name }) => name === featuredPost.category)?.accent }}
              >
                <div className="native-blog__featured-art">
                  <span className="native-blog__featured-badge">Featured</span>
                  <BrandFigures className="native-blog__watermark" />
                </div>
                <div className="native-blog__featured-body">
                  <div className="native-blog__featured-category">{featuredPost.category} · {featuredPost.subcategory}</div>
                  <h2>{featuredPost.title}</h2>
                  <p>{featuredPost.excerpt}</p>
                  <div className="native-blog__post-meta">
                    <span className="native-blog__avatar">{getInitials(featuredPost.author)}</span>
                    {featuredPost.author}
                    <span className="native-blog__meta-dot" />
                    {featuredPost.date}
                    <span className="native-blog__meta-dot" />
                    {featuredPost.readTime} read
                  </div>
                </div>
              </Link>
            )}

            <div className="native-blog__post-grid">
              {listedPosts.map((post) => {
                const category = blogContent.categories.find(({ name }) => name === post.category)
                return (
                  <Link
                    aria-label={`Read ${post.title}`}
                    className="native-blog__post-card"
                    key={post.title}
                    style={{ '--blog-accent': category?.accent }}
                    to="/blog-post"
                  >
                    <div className="native-blog__cover">
                      <span className="native-blog__post-tag">{post.category}</span>
                      <BrandFigures className="native-blog__watermark" />
                    </div>
                    <div className="native-blog__post-body">
                      <h2>{post.title}</h2>
                      <p className="native-blog__excerpt">{post.excerpt}</p>
                      <div className="native-blog__post-meta">
                        <span className="native-blog__avatar">{getInitials(post.author)}</span>
                        {post.author}
                        <span className="native-blog__meta-dot" />
                        {post.readTime} read
                      </div>
                      <div className="native-blog__post-stats">
                        <span><Heart size={14} /> {post.likes}</span>
                        <span><MessageCircle size={14} /> {post.comments}</span>
                        <span className="native-blog__subcategory-label">{post.subcategory}</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
              {listedPosts.length === 0 && !featuredPost && (
                <p className="native-blog__empty" role="status">
                  {query.trim() ? blogContent.emptyState : blogContent.noArticles}
                </p>
              )}
            </div>
          </div>

          <aside className="native-blog__sidebar">
            <section className="native-blog__widget">
              <h2>{blogContent.searchTitle}</h2>
              <form className="native-blog__search" onSubmit={(event) => event.preventDefault()}>
                <label className="visually-hidden" htmlFor="blog-search">{blogContent.searchTitle}</label>
                <input
                  id="blog-search"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={blogContent.searchPlaceholder}
                  value={query}
                />
                <button aria-label={blogContent.searchTitle} type="submit"><Search size={16} /></button>
              </form>
            </section>

            <section className="native-blog__widget">
              <h2>{blogContent.categoriesTitle}</h2>
              <div className="native-blog__category-list">
                {blogContent.categories.map(({ accent, name }) => (
                  <button
                    aria-pressed={activeCategory === name}
                    key={name}
                    onClick={() => selectCategory(name)}
                    type="button"
                  >
                    <span><i style={{ backgroundColor: accent }} />{name}</span>
                    <span className="native-blog__category-count">{blogPosts.filter((post) => post.category === name).length}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="native-blog__widget">
              <h2>{blogContent.popularTitle}</h2>
              {blogPosts.slice().sort((first, second) => second.likes - first.likes).slice(0, 4).map((post, index) => (
                <Link className="native-blog__popular-link" key={post.title} to="/blog-post">
                  <b>{index + 1}</b>
                  <span>{post.title}<small>{post.category} · {post.readTime}</small></span>
                </Link>
              ))}
            </section>

            <section className="native-blog__widget native-blog__newsletter">
              <h2>{blogContent.subscribeEyebrow}</h2>
              <p>{blogContent.subscribeDescription}</p>
              <form onSubmit={subscribe}>
                <label className="visually-hidden" htmlFor="blog-email">Email address</label>
                <input
                  id="blog-email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={blogContent.subscribePlaceholder}
                  required
                  type="email"
                  value={email}
                />
                <button type="submit">{blogContent.subscribeButton} <ArrowRight size={15} /></button>
              </form>
              {subscribed && <p className="native-blog__subscribe-note" role="status">{blogContent.subscribeSuccess}</p>}
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Blog
