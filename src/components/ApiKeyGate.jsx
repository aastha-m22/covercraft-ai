import { useState, useId } from 'react'

export function ApiKeyGate({ onKey }) {
  const [val, setVal] = useState('')
  const [err, setErr] = useState('')
  const [showKey, setShowKey] = useState(false)
  const inputId = useId()

  const handleSubmit = (e) => {
    e.preventDefault()
    const key = val.trim()

    if (!key) {
      setErr('Please enter your Groq API key.')
      return
    }
    if (!key.startsWith('gsk_')) {
      setErr('This doesn\'t look like a valid Groq key. Groq keys start with gsk_')
      return
    }
    if (key.length < 40) {
      setErr('This key looks too short. Please copy your full Groq API key.')
      return
    }

    onKey(key)
  }

  return (
    <div className="gate-wrap">
      <div className="gate-card">
        <div className="gate-logo">
          <span className="gate-logo-icon" aria-hidden="true">✍️</span>
          <h1 className="gate-title">
            CoverCraft <span className="gate-title-accent">AI</span>
          </h1>
        </div>

        <p className="gate-tagline">
          Three tailored cover letters — formal, conversational, and bold — generated in seconds.
        </p>

        <div className="gate-divider" aria-hidden="true" />

        <form onSubmit={handleSubmit} className="gate-form" noValidate>
          <div className="gate-field">
            <label htmlFor={inputId} className="gate-label">
              Groq API Key
            </label>
            <div className="gate-input-wrap">
              <input
                id={inputId}
                type={showKey ? 'text' : 'password'}
                value={val}
                onChange={e => { setVal(e.target.value); setErr('') }}
                placeholder="gsk_..."
                className={`gate-input ${err ? 'gate-input--error' : ''}`}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby={err ? 'gate-err' : 'gate-hint'}
                aria-invalid={!!err}
              />
              <button
                type="button"
                className="gate-toggle"
                onClick={() => setShowKey(v => !v)}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? '🙈' : '👁️'}
              </button>
            </div>

            {err && (
              <p id="gate-err" className="gate-err" role="alert">
                {err}
              </p>
            )}
          </div>

          <p id="gate-hint" className="gate-hint">
            🔒 Your key is stored only in this browser (localStorage) and sent exclusively to
            Groq's API. It never touches our servers.{' '}
            <a
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a free key →
            </a>
          </p>

          <button type="submit" className="gate-btn">
            Start crafting
            <span className="gate-btn-arrow" aria-hidden="true">→</span>
          </button>
        </form>

        <div className="gate-features">
          <div className="gate-feature">
            <span aria-hidden="true">⚡</span> Powered by Llama 3.3 70B via Groq
          </div>
          <div className="gate-feature">
            <span aria-hidden="true">🆓</span> Free tier available
          </div>
          <div className="gate-feature">
            <span aria-hidden="true">⬇️</span> Download as TXT or PDF
          </div>
        </div>
      </div>
    </div>
  )
}
