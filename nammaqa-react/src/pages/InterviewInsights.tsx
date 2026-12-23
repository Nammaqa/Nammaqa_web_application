import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MarketingPageHero } from '../components/MarketingPageLayout.tsx'
import { interviewInsightsContent } from '../data/interviewInsights.ts'

const { domains, questions, aiTeaser, hero } = interviewInsightsContent
type Domain = keyof typeof domains
const domainNames: Array<Domain | 'All'> = ['All', ...(Object.keys(domains) as Domain[])]

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <rect height="11" rx="2" stroke="currentColor" strokeWidth="2" width="16" x="4" y="10" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" />
    </svg>
  )
}

type Question = (typeof questions)[number]

interface InterviewQuestionProps {
  expanded: boolean
  index: number
  onToggle: () => void
  question: Question
}

function InterviewQuestion({ expanded, index, onToggle, question }: InterviewQuestionProps) {
  return (
    <article className={`native-interview__question${expanded ? ' is-open' : ''}`}>
      <button
        aria-expanded={expanded}
        className="native-interview__question-head"
        onClick={onToggle}
        type="button"
      >
        <span className="native-interview__number">Q{index + 1}</span>
        <h2>{question.question}</h2>
        <span className="native-interview__skill">{question.domain} · {question.skill}</span>
        <span className={`native-interview__badge ${question.free ? 'is-free' : 'is-premium'}`}>
          {question.free ? 'Free' : 'Premium'}
        </span>
        <ChevronIcon className="native-interview__question-chevron" />
      </button>
      {question.free ? (
        <div className="native-interview__answer">
          <div className="native-interview__answer-label">{interviewInsightsContent.questionPage.answerLabel}</div>
          {question.answer.map((part, index) => {
            if (part.type === 'strong') return <b key={index}>{part.text}</b>
            if (part.type === 'code') return <code key={index}>{part.text}</code>
            if (part.type === 'br') return <br key={index} />
            return <span key={index}>{part.text}</span>
          })}
        </div>
      ) : (
        <div className="native-interview__locked">
          <div className="native-interview__blur-wrap">
            <div aria-hidden="true" className="native-interview__blur">{aiTeaser}</div>
          </div>
          <div className="native-interview__lock-cta">
            <span className="native-interview__lock-icon"><LockIcon /></span>
            <div className="native-interview__lock-copy">
              <b>{interviewInsightsContent.questionPage.lockedTitle}</b>
              <span>{interviewInsightsContent.questionPage.lockedFormats}</span>
            </div>
            <Link className="native-interview__unlock" to="/interview-question">
              {interviewInsightsContent.questionPage.unlockPrice} <ArrowIcon />
            </Link>
          </div>
        </div>
      )}
    </article>
  )
}

function InterviewInsights() {
  const [domain, setDomain] = useState<Domain | 'All'>('All')
  const [skill, setSkill] = useState<string | null>(null)
  const [expandedQuestions, setExpandedQuestions] = useState(() => new Set())
  const visibleQuestions = questions.filter(
    (item) => (domain === 'All' || item.domain === domain) && (!skill || item.skill === skill),
  )

  function selectDomain(nextDomain: Domain | 'All') {
    setDomain(nextDomain)
    setSkill(null)
    setExpandedQuestions(new Set())
  }

  function selectSkill(nextSkill: string | null) {
    setSkill(nextSkill)
    setExpandedQuestions(new Set())
  }

  function toggleQuestion(id: string) {
    setExpandedQuestions((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <>
      <MarketingPageHero
        current={hero.current}
        eyebrow={hero.eyebrow}
        lede={hero.lede}
        title={hero.title}
      />
      <div className="native-interview__filterbar">
        <div aria-label="Filter questions by domain" className="native-interview__filters">
          {domainNames.map((name) => (
            <button
              aria-pressed={domain === name}
              className={`native-interview__filter${domain === name ? ' is-active' : ''}`}
              key={name}
              onClick={() => selectDomain(name)}
              type="button"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {domain !== 'All' && (
        <div aria-label={`Filter ${domain} questions by skill`} className="native-interview__subbar">
          <button
            aria-pressed={!skill}
            className={`native-interview__subchip${!skill ? ' is-active' : ''}`}
            onClick={() => selectSkill(null)}
            style={{ '--accent': domains[domain].accent }}
            type="button"
          >
            All {domain}
          </button>
          {domains[domain].skills.map((item) => (
            <button
              aria-pressed={skill === item}
              className={`native-interview__subchip${skill === item ? ' is-active' : ''}`}
              key={item}
              onClick={() => selectSkill(item)}
              style={{ '--accent': domains[domain].accent }}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      )}
      <section className="native-interview__list-section" aria-label="Interview questions">
        <div className="native-interview__list">
          {visibleQuestions.map((question, index) => (
            <InterviewQuestion
              expanded={expandedQuestions.has(question.id)}
              index={index}
              key={question.id}
              onToggle={() => toggleQuestion(question.id)}
              question={question}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default InterviewInsights
