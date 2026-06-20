import { useState, useCallback } from 'react'
import Groq from 'groq-sdk'
import { COVER_STYLES, SYSTEM_PROMPT } from '../constants/styles'

/**
 * Classifies Groq API errors into user-friendly messages.
 */
function parseGroqError(err) {
  const msg = err?.message || ''
  const status = err?.status || err?.statusCode

  if (status === 401 || msg.toLowerCase().includes('invalid api key') || msg.toLowerCase().includes('authentication')) {
    return 'Invalid API key. Please check your Groq key and try again.'
  }
  if (status === 429 || msg.toLowerCase().includes('rate limit')) {
    return 'Rate limit reached. Please wait a moment and try again.'
  }
  if (status === 503 || msg.toLowerCase().includes('service unavailable')) {
    return 'Groq service is temporarily unavailable. Please try again shortly.'
  }
  if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('fetch')) {
    return 'Network error. Check your internet connection and try again.'
  }
  return `Generation failed: ${msg || 'Unknown error'}`
}

export function useGenerate(apiKey) {
  const [results, setResults] = useState({})
  const [loading, setLoading] = useState({})
  const [errors, setErrors] = useState({})
  const [isAnyLoading, setIsAnyLoading] = useState(false)

  /**
   * Generates a single cover letter with streaming, updating state incrementally.
   */
  const generateOne = useCallback(async (client, style, jd, resume) => {
    setLoading(prev => ({ ...prev, [style.id]: true }))
    setErrors(prev => ({ ...prev, [style.id]: '' }))
    setResults(prev => ({ ...prev, [style.id]: '' }))

    const userPrompt = `${style.prompt}

---
JOB DESCRIPTION:
${jd.trim()}

---
APPLICANT BACKGROUND / RESUME:
${resume.trim()}

---
Write the cover letter now. Remember: start directly with the first paragraph, no salutation, no address.`

    try {
      const stream = await client.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 1024,
        temperature: 0.75,
        stream: true,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
      })

      let buffer = ''
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content || ''
        if (text) {
          buffer += text
          setResults(prev => ({ ...prev, [style.id]: buffer }))
        }
      }

      // Guard against empty responses
      if (!buffer.trim()) {
        throw new Error('Empty response received from API.')
      }
    } catch (err) {
      setErrors(prev => ({ ...prev, [style.id]: parseGroqError(err) }))
    } finally {
      setLoading(prev => ({ ...prev, [style.id]: false }))
    }
  }, [])

  /**
   * Generates all 3 cover letters in parallel.
   */
  const generateAll = useCallback(async (jd, resume) => {
    if (!apiKey || !jd.trim() || !resume.trim()) return

    const client = new Groq({ apiKey, dangerouslyAllowBrowser: true })

    setIsAnyLoading(true)
    setResults({})
    setErrors({})

    // Fire all 3 in parallel — Groq is fast enough to handle concurrent streams
    await Promise.allSettled(
      COVER_STYLES.map(style => generateOne(client, style, jd, resume))
    )

    setIsAnyLoading(false)
  }, [apiKey, generateOne])

  /**
   * Regenerates a single style without touching others.
   */
  const regenerateOne = useCallback(async (styleId, jd, resume) => {
    if (!apiKey || !jd.trim() || !resume.trim()) return

    const client = new Groq({ apiKey, dangerouslyAllowBrowser: true })
    const style = COVER_STYLES.find(s => s.id === styleId)
    if (!style) return

    await generateOne(client, style, jd, resume)
  }, [apiKey, generateOne])

  const reset = useCallback(() => {
    setResults({})
    setErrors({})
    setLoading({})
    setIsAnyLoading(false)
  }, [])

  return { results, loading, errors, isAnyLoading, generateAll, regenerateOne, reset }
}
