import { COVER_STYLES } from '../constants/styles'
import { CoverCard } from './CoverCard'

export function OutputView({ results, loading, errors, onRegenerate, onReset, jd, resume }) {
  const doneCount = COVER_STYLES.filter(s => results[s.id] && !loading[s.id]).length

  return (
    <div className="output-view">
      <div className="output-header">
        <div>
          <h2 className="output-title">Your cover letters</h2>
          <p className="output-sub">
            {doneCount < 3
              ? `Generating ${doneCount}/3…`
              : 'All 3 ready. Copy, download, or regenerate any style.'}
          </p>
        </div>
        <button
          className="back-btn"
          onClick={onReset}
          aria-label="Start over with new inputs"
        >
          ← Start over
        </button>
      </div>

      <div className="cards-grid">
        {COVER_STYLES.map(style => (
          <CoverCard
            key={style.id}
            style={style}
            content={results[style.id] || ''}
            loading={loading[style.id] || false}
            error={errors[style.id] || ''}
            onRegenerate={onRegenerate}
            jd={jd}
            resume={resume}
          />
        ))}
      </div>
    </div>
  )
}
