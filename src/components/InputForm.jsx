import { useId } from 'react'
import { COVER_STYLES } from '../constants/styles'

const JD_MIN = 100
const RESUME_MIN = 80

export function InputForm({ jd, resume, onJdChange, onResumeChange, onGenerate, isLoading }) {
  const jdId = useId()
  const resumeId = useId()

  const jdOk = jd.trim().length >= JD_MIN
  const resumeOk = resume.trim().length >= RESUME_MIN
  const canGenerate = jdOk && resumeOk && !isLoading

  return (
    <div className="input-view">
      {/* Hero */}
      <header className="hero">
        <div className="hero-badge">Powered by Llama 3.3 70B via Groq</div>
        <h2 className="hero-title">
          One job. <em>Three voices.</em>
        </h2>
        <p className="hero-sub">
          Paste the job description and your background — get a formal, conversational,
          and bold cover letter streaming simultaneously.
        </p>
      </header>

      {/* Style preview chips */}
      <div className="style-chips" aria-label="Cover letter styles that will be generated">
        {COVER_STYLES.map(s => (
          <div
            key={s.id}
            className="style-chip"
            style={{ '--c': s.color, '--bg': s.bgColor }}
          >
            <span aria-hidden="true">{s.icon}</span>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Textareas */}
      <div className="input-grid">
        <div className="input-block">
          <label htmlFor={jdId} className="input-label">
            <span className="input-label-text">Job Description</span>
            <span
              className={`input-label-count ${!jdOk && jd.length > 0 ? 'input-label-count--warn' : ''}`}
              aria-live="polite"
            >
              {jd.length > 0
                ? jdOk
                  ? `${jd.length} chars ✓`
                  : `${jd.length} / ${JD_MIN} min`
                : `min. ${JD_MIN} chars`}
            </span>
          </label>
          <textarea
            id={jdId}
            className="textarea"
            value={jd}
            onChange={e => onJdChange(e.target.value)}
            placeholder="Paste the full job posting here — role, responsibilities, requirements, company info. More detail = better letters."
            rows={13}
            aria-required="true"
            aria-describedby={`${jdId}-hint`}
          />
          <p id={`${jdId}-hint`} className="textarea-hint">
            Include the full posting — company description, role overview, requirements.
          </p>
        </div>

        <div className="input-block">
          <label htmlFor={resumeId} className="input-label">
            <span className="input-label-text">Your Background</span>
            <span
              className={`input-label-count ${!resumeOk && resume.length > 0 ? 'input-label-count--warn' : ''}`}
              aria-live="polite"
            >
              {resume.length > 0
                ? resumeOk
                  ? `${resume.length} chars ✓`
                  : `${resume.length} / ${RESUME_MIN} min`
                : `min. ${RESUME_MIN} chars`}
            </span>
          </label>
          <textarea
            id={resumeId}
            className="textarea"
            value={resume}
            onChange={e => onResumeChange(e.target.value)}
            placeholder="Paste your resume, LinkedIn About section, or bullet-point your experience, projects, skills, and achievements. Specifics make the AI write better letters."
            rows={13}
            aria-required="true"
            aria-describedby={`${resumeId}-hint`}
          />
          <p id={`${resumeId}-hint`} className="textarea-hint">
            The more specific your background, the more tailored your letters.
          </p>
        </div>
      </div>

      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={!canGenerate}
        aria-disabled={!canGenerate}
        aria-label="Generate 3 cover letters"
      >
        {isLoading ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Generating…
          </>
        ) : (
          <>Generate 3 cover letters →</>
        )}
      </button>
    </div>
  )
}
