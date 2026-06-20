import { useState, useCallback } from 'react'
import { wordCount, downloadTxt, downloadPdf } from '../utils/download'

const SKELETON_WIDTHS = [88, 72, 95, 60, 82, 76, 90, 55, 78, 68, 85]

function SkeletonLoader() {
  return (
    <div className="skeleton-wrap" aria-hidden="true">
      {SKELETON_WIDTHS.map((w, i) => (
        <div
          key={i}
          className="skeleton-line"
          style={{ width: `${w}%`, animationDelay: `${i * 0.06}s` }}
        />
      ))}
    </div>
  )
}

export function CoverCard({ style, content, loading, error, onRegenerate, jd, resume }) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const isDone = !loading && !!content && !error

  const handleCopy = useCallback(async () => {
    if (!content) return
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback for older browsers
      const ta = document.createElement('textarea')
      ta.value = content
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }, [content])

  const handleDownloadTxt = useCallback(() => {
    if (!content) return
    downloadTxt(content, `cover-letter-${style.id}.txt`)
  }, [content, style.id])

  const handleDownloadPdf = useCallback(async () => {
    if (!content || downloading) return
    setDownloading(true)
    try {
      downloadPdf(content, style.label)
    } finally {
      setTimeout(() => setDownloading(false), 1000)
    }
  }, [content, style.label, downloading])

  const wc = wordCount(content)
  const cc = content?.length || 0

  return (
    <article
      className="cover-card"
      aria-label={`${style.label} cover letter`}
      aria-busy={loading}
    >
      {/* Card Header */}
      <div
        className="cover-card-header"
        style={{ '--card-color': style.color, '--card-bg': style.bgColor }}
      >
        <div className="cover-card-meta">
          <span className="cover-card-icon" aria-hidden="true">{style.icon}</span>
          <div>
            <div className="cover-card-label">{style.label}</div>
            <div className="cover-card-desc">{style.desc}</div>
          </div>
        </div>

        {isDone && (
          <div className="cover-card-stats">
            <span className="stat-pill">{wc}w</span>
            <span className="stat-pill">{cc}c</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="cover-card-body">
        {loading && !content && <SkeletonLoader />}

        {loading && content && (
          <div className="cover-text streaming">
            {content.split('\n').map((line, i) =>
              line ? <p key={i}>{line}</p> : <br key={i} />
            )}
            <span className="cursor-blink" aria-hidden="true">▊</span>
          </div>
        )}

        {!loading && error && (
          <div className="cover-error-wrap" role="alert">
            <span className="cover-error-icon" aria-hidden="true">⚠️</span>
            <p className="cover-error">{error}</p>
            <button
              className="retry-btn"
              onClick={() => onRegenerate(style.id)}
              aria-label={`Retry generating ${style.label} cover letter`}
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && content && (
          <div className="cover-text">
            {content.split('\n').map((line, i) =>
              line ? <p key={i}>{line}</p> : <br key={i} />
            )}
          </div>
        )}
      </div>

      {/* Card Actions */}
      <div className="cover-card-actions">
        <button
          className={`action-btn action-btn--copy ${copied ? 'action-btn--success' : ''}`}
          onClick={handleCopy}
          disabled={!isDone}
          aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
        >
          {copied ? '✓ Copied' : '⎘ Copy'}
        </button>

        <button
          className="action-btn"
          onClick={handleDownloadTxt}
          disabled={!isDone}
          aria-label="Download as text file"
          title="Download as .txt"
        >
          ↓ TXT
        </button>

        <button
          className="action-btn"
          onClick={handleDownloadPdf}
          disabled={!isDone || downloading}
          aria-label="Download as PDF"
          title="Download as PDF"
        >
          {downloading ? '...' : '↓ PDF'}
        </button>

        <button
          className="action-btn action-btn--regen"
          onClick={() => onRegenerate(style.id)}
          disabled={loading}
          aria-label={`Regenerate ${style.label} cover letter`}
          title="Regenerate this style"
        >
          ↺ Redo
        </button>
      </div>
    </article>
  )
}
