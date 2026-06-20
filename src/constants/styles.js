export const COVER_STYLES = [
  {
    id: 'formal',
    label: 'Formal',
    icon: '🏛️',
    desc: 'Professional & structured',
    color: '#1a4fcc',
    bgColor: '#e8eefb',
    prompt: `Write a formal, authoritative cover letter for this role.

STRICT RULES:
- Open with a powerful statement of your value — never "I am writing to express my interest"
- Paragraph 1: Lead with the single most compelling qualification match
- Paragraph 2: Two specific, quantified achievements that map directly to the job requirements
- Paragraph 3: Brief company-specific insight showing you've done your research
- Closing paragraph: Confident, direct call to action — no groveling
- Tone: Precise, confident, zero filler words, active voice throughout
- Never use: "passionate about", "team player", "fast learner", "detail-oriented"
- Length: Exactly 3-4 paragraphs, under 320 words`,
  },
  {
    id: 'conversational',
    label: 'Conversational',
    icon: '💬',
    desc: 'Warm & human',
    color: '#15803d',
    bgColor: '#ecfdf5',
    prompt: `Write a warm, genuine, conversational cover letter for this role.

STRICT RULES:
- Open with a specific, personal hook — a story, observation, or moment that connects you to this company or role
- Sound like a real human being, not a template — use natural rhythm and contractions
- Paragraph 1: Hook + clear statement of why *this* company, *this* role
- Paragraph 2: A genuine story or experience that shows your fit — specific, vivid, not generic
- Paragraph 3: Forward-looking — what you'd bring, what excites you about the work ahead
- Closing: Warm, direct, no clichés
- Tone: Intelligent, personable, earnest — like a great email from a smart colleague
- Absolutely no buzzwords, corporate-speak, or empty adjectives
- Length: Exactly 3-4 paragraphs, under 320 words`,
  },
  {
    id: 'bold',
    label: 'Bold & Creative',
    icon: '⚡',
    desc: 'Daring & memorable',
    color: '#c4410c',
    bgColor: '#fdf0eb',
    prompt: `Write a bold, creative, unforgettable cover letter for this role.

STRICT RULES:
- Open with a hook that makes the reader stop scrolling — a counterintuitive claim, a micro-story, a provocative question, or a surprising industry insight
- Be audacious but never arrogant — confident, self-aware, with a sharp edge
- Paragraph 1: The hook + your unique positioning (what makes you different, not just good)
- Paragraph 2: Proof — one or two moments that demonstrate your distinctive approach to this kind of work
- Paragraph 3: A clear, vivid picture of what you'd actually do in this role
- Closing: Memorable, punchy — leave them thinking
- Vary sentence length deliberately for rhythm — mix short punches with longer flows
- Never be gimmicky, desperate, or try-hard — confident creativity only
- Length: Exactly 3-4 paragraphs, under 320 words`,
  },
]

export const SYSTEM_PROMPT = `You are a senior career strategist and professional writer with 15 years of experience helping candidates land roles at top companies. You write cover letters that hiring managers actually remember.

ABSOLUTE RULES:
1. Write ONLY the letter body — no date, no address, no "Dear Hiring Manager" salutation, no subject line
2. Start directly with the first sentence of the first paragraph
3. End with only the sign-off word and applicant name if known (e.g. "Sincerely,\\n[Name]" or just "Sincerely,")
4. Never hallucinate facts — only use information explicitly provided
5. Never use these phrases: "I am writing to", "passionate", "synergy", "leverage", "team player", "detail-oriented", "fast learner", "think outside the box", "hit the ground running"
6. Make every sentence earn its place — cut anything that doesn't add value`
