# ✍️ CoverCraft AI

> **Three tailored cover letters. One job description. Zero writer's block.**

CoverCraft AI generates three distinct, high-quality cover letters simultaneously — **Formal**, **Conversational**, and **Bold & Creative** — using Llama 3.3 70B via Groq's ultra-fast inference API. Letters stream in real-time, side by side.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Groq](https://img.shields.io/badge/Groq-Llama_3.3_70B-F55036)](https://groq.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🚀 **3 simultaneous streams** | All three letters generate in parallel via Groq |
| 🏛️ **Formal** | Authoritative, structured, traditional professional tone |
| 💬 **Conversational** | Warm, human, story-driven — feels genuinely written |
| ⚡ **Bold & Creative** | Unexpected hooks, distinct voice, memorable |
| 📊 **Word & character count** | Live stats per letter |
| ⎘ **Copy to clipboard** | One click, works in all modern browsers |
| ↓ **Download as TXT** | Instant plain-text file |
| ↓ **Download as PDF** | Browser print-to-PDF with clean formatting |
| ↺ **Regenerate** | Re-run any single style without losing the others |
| 🔒 **Key stays local** | API key stored in localStorage, never hits your servers |

---

## 📸 Screenshots

> _Add screenshots here after deploying_

```
[Input Screen]      [Generating — all 3 streaming]      [Results — 3 cards]
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** — [download](https://nodejs.org)
- **Groq API key** — free at [console.groq.com](https://console.groq.com/keys)

### Run locally

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/covercraft-ai.git
cd covercraft-ai

# Install
npm install

# Start dev server
npm run dev
# → http://localhost:5173
```

Enter your Groq API key on first launch. It's stored in `localStorage` and never leaves your browser.

---

## 📁 Project Structure

```
covercraft-ai/
├── index.html                    # Entry HTML with SEO meta tags
├── vite.config.js                # Vite config with chunk splitting
├── package.json
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root component — orchestration only
    ├── App.css                   # All component styles
    ├── index.css                 # Global design tokens + resets
    ├── constants/
    │   └── styles.js             # Cover letter styles config + system prompt
    ├── hooks/
    │   └── useGenerate.js        # Groq streaming logic, error handling, regenerate
    ├── utils/
    │   └── download.js           # TXT download, PDF print, word count
    └── components/
        ├── ApiKeyGate.jsx        # Groq key entry with validation
        ├── InputForm.jsx         # JD + resume textareas with validation
        ├── CoverCard.jsx         # Individual letter card with actions
        └── OutputView.jsx        # 3-column card grid
```

---

## 🌐 Deploy to Vercel (Recommended)

**Option A — Vercel CLI:**
```bash
npm install -g vercel
vercel
# Follow prompts: Framework = Vite, build = npm run build, output = dist
```

**Option B — GitHub integration:**
1. Push to GitHub (see below)
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Vite** | Build: `npm run build` | Output: `dist`
4. Click Deploy

No environment variables needed — the API key is entered by users at runtime.

---

## 📦 Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

Then: GitHub repo → Settings → Pages → Source: `gh-pages` branch.

---

## 📤 Push to GitHub

```bash
cd covercraft-ai

# Initialize git
git init
git add .
git commit -m "feat: initial CoverCraft AI v1.1.0"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/covercraft-ai.git
git branch -M main
git push -u origin main
```

---

## 🔐 Security Architecture

### Current: Browser-direct (what's implemented)
```
User Browser → Groq API (direct)
```
The Groq API key is stored in `localStorage` and sent directly from the browser. This means **the key is visible to anyone who opens DevTools**. This is acceptable for personal use or demos, but not recommended for a production product serving other users.

### Recommended: Backend proxy
```
User Browser → Your Backend (e.g. Vercel Edge Function) → Groq API
```

**Files to create for secure architecture:**

`api/generate.js` (Vercel Edge Function):
```js
import Groq from 'groq-sdk'

export const config = { runtime: 'edge' }

export default async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 })

  const { jd, resume, styleId } = await req.json()
  const client = new Groq({ apiKey: process.env.GROQ_API_KEY })

  // Add rate limiting, auth, input validation here

  const stream = await client.chat.completions.create({ /* ... */ stream: true })
  return new Response(stream.toReadableStream())
}
```

`.env.local`:
```
GROQ_API_KEY=gsk_your_key_here
```

`Frontend change`: Remove `dangerouslyAllowBrowser: true` and call `/api/generate` instead.

---

## 🔧 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3 | UI framework |
| Vite | 5.4 | Build tool & dev server |
| groq-sdk | 1.2+ | Groq streaming API client |
| Llama 3.3 70B | — | Language model via Groq |
| DM Serif Display | — | Display typography |
| Inter | — | Body typography |

---

## 🗺️ Future Improvements

- [ ] Backend API proxy for secure key management
- [ ] Rate limiting and usage tracking
- [ ] User accounts to save letter history
- [ ] Tone slider (adjust formality within each style)
- [ ] Job description URL parser (auto-fetch from LinkedIn, etc.)
- [ ] Multi-language support
- [ ] A/B style comparison view
- [ ] Chrome extension for one-click use on job boards

---

## 📄 License

MIT — use it, fork it, ship it.

---

_Built by [Aastha](https://github.com/YOUR_USERNAME) · Powered by [Groq](https://groq.com)_
