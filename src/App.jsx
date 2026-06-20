import { useState } from 'react'
import { ApiKeyGate } from './components/ApiKeyGate'
import { InputForm } from './components/InputForm'
import { OutputView } from './components/OutputView'
import { useGenerate } from './hooks/useGenerate'
import './App.css'

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('groq_key') || '')
  const [jd, setJd] = useState('')
  const [resume, setResume] = useState('')
  const [view, setView] = useState('input') // 'input' | 'output'

  const { results, loading, errors, isAnyLoading, generateAll, regenerateOne, reset } = useGenerate(apiKey)

  const handleKey = (key) => {
    localStorage.setItem('groq_key', key)
    setApiKey(key)
  }

  const handleGenerate = async () => {
    setView('output')
    await generateAll(jd, resume)
  }

  const handleRegenerate = (styleId) => {
    regenerateOne(styleId, jd, resume)
  }

  const handleReset = () => {
    reset()
    setView('input')
  }

  const handleChangeKey = () => {
    localStorage.removeItem('groq_key')
    setApiKey('')
    reset()
    setView('input')
  }

  if (!apiKey) return <ApiKeyGate onKey={handleKey} />

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo" aria-label="CoverCraft AI">
            <span className="logo-icon" aria-hidden="true">✍️</span>
            <span className="logo-text">
              CoverCraft <strong>AI</strong>
            </span>
          </div>

          <nav className="header-nav" aria-label="Header actions">
            {view === 'output' && (
              <button className="nav-btn" onClick={handleReset}>
                ← New letter
              </button>
            )}
            <button
              className="nav-btn nav-btn--subtle"
              onClick={handleChangeKey}
              aria-label="Change Groq API key"
            >
              Change key
            </button>
          </nav>
        </div>
      </header>

      <main className="main" id="main-content">
        {view === 'input' ? (
          <InputForm
            jd={jd}
            resume={resume}
            onJdChange={setJd}
            onResumeChange={setResume}
            onGenerate={handleGenerate}
            isLoading={isAnyLoading}
          />
        ) : (
          <OutputView
            results={results}
            loading={loading}
            errors={errors}
            onRegenerate={handleRegenerate}
            onReset={handleReset}
            jd={jd}
            resume={resume}
          />
        )}
      </main>

      <footer className="footer">
        <p>
          Built with{' '}
          <a href="https://groq.com" target="_blank" rel="noopener noreferrer">
            Groq
          </a>{' '}
          (Llama 3.3 70B) · Open source on{' '}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  )
}
