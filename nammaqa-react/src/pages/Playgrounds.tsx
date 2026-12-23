import { useState } from 'react'
import { ArrowRight, Code2, Copy, X } from 'lucide-react'
import { playgroundPageContent, playgrounds } from '../data/playgrounds.ts'
import '../styles/additional-pages.css'

type Playground = (typeof playgrounds)[number]

function Playgrounds() {
  const [selected, setSelected] = useState<Playground | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  async function copyTemplate() {
    if (!selected) return

    try {
      await navigator.clipboard.writeText(selected.sample)
      setCopied(true)
      setCopyError('')
    } catch (error) {
      setCopyError(error instanceof Error ? error.message : 'Unable to copy this template.')
    }
  }

  function closeEditor() {
    setSelected(null)
    setCopied(false)
    setCopyError('')
  }

  return (
    <main className="content-page playground-page">
      <header className="content-hero"><div className="content-wrap">
        <p className="content-eyebrow">{playgroundPageContent.eyebrow}</p>
        <h1>{playgroundPageContent.title}</h1>
        <p className="content-lede">{playgroundPageContent.description}</p>
      </div></header>
      <section className="content-section"><div className="content-wrap">
        <div className="playground-grid">
          {playgrounds.map((playground, index) => (
            <article className={`playground-card playground-card--${index % 5}`} key={playground.title}>
              <span className="playground-card__icon"><Code2 size={22} /> {playground.format}</span>
              <h2>{playground.title}</h2><p>{playground.detail}</p>
              <button className="content-text-link" onClick={() => setSelected(playground)} type="button">Open playground <ArrowRight size={16} /></button>
            </article>
          ))}
        </div>
      </div></section>
      {selected && (
        <div className="content-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeEditor()
        }}>
          <section aria-labelledby="playground-title" aria-modal="true" className="content-modal playground-modal" role="dialog">
            <button aria-label="Close playground" className="content-modal__close" onClick={closeEditor} type="button"><X size={20} /></button>
            <p className="content-eyebrow">{selected.format} sandbox</p><h2 id="playground-title">{selected.title}</h2>
            <label className="playground-editor-label">Starter template<textarea aria-label={`${selected.title} starter template`} defaultValue={selected.sample} rows={12} /></label>
            <div className="playground-editor-footer"><p>This local preview does not execute code or send requests.</p><button className="content-button content-button--outline" onClick={copyTemplate} type="button"><Copy size={15} /> {copied ? 'Copied' : 'Copy template'}</button></div>
            {copyError && <p className="content-form-note" role="alert">{copyError}</p>}
          </section>
        </div>
      )}
    </main>
  )
}

export default Playgrounds
