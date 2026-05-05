# OpenBuilder — AI-Powered Visual Web Builder

## Project Overview
- **Name**: OpenBuilder
- **Goal**: Free, open-source AI web builder — describe any website and get a full layout instantly, edit visually, export clean Next.js code
- **License**: MIT — Zero vendor lock-in, free forever

## Live URLs
- **App**: https://3000-ihk7cnwjynty2ghmh8hoz-de59bda9.sandbox.novita.ai
- **Editor**: https://3000-ihk7cnwjynty2ghmh8hoz-de59bda9.sandbox.novita.ai/editor
- **Preview**: https://3000-ihk7cnwjynty2ghmh8hoz-de59bda9.sandbox.novita.ai/preview
- **GitHub**: https://github.com/tergel69/web-maker

## Features Completed
- ✅ AI page generation from natural language prompts
- ✅ 5 AI providers: OpenAI (GPT-4o), Groq (free), Google Gemini, OpenRouter (100+ models), Ollama (local)
- ✅ Smart Templates (no API key needed) — 6 industry types: SaaS, portfolio, restaurant, education, healthcare, e-commerce
- ✅ Iterative AI refinement ("make the hero darker", "add a FAQ section")
- ✅ 20+ component blocks: Navbar, Hero, Features, Testimonials, Pricing, Stats, CTA, FAQ, Gallery, Team, ContactForm, Footer + Primitives
- ✅ Visual drag-and-drop editor with real-time property editing
- ✅ Responsive preview — desktop / tablet / mobile
- ✅ Export to production-ready Next.js 14 ZIP
- ✅ Undo / redo history
- ✅ Multi-page project support
- ✅ World-class landing page with editor mockup and AI panel demo

## AI Providers
| Provider | Free Tier | Key Source |
|----------|-----------|------------|
| Smart Templates | ✅ No key needed | Built-in |
| Groq (Llama 3.3 70B) | ✅ Free tier | console.groq.com |
| OpenAI (GPT-4o) | ❌ Paid | platform.openai.com |
| Google Gemini | ✅ Free quota | aistudio.google.com |
| OpenRouter | ✅ Free credits | openrouter.ai |
| Ollama | ✅ Local | ollama.ai |

## Component Blocks
**Page Blocks**: Navbar, Hero, Features, Testimonials, Pricing, Stats, CTA, FAQ, Team, Gallery, ContactForm, Footer  
**Layout**: Section, Container, Grid, Divider, Spacer  
**Content**: Heading, Text, Paragraph, Button, Badge, Card, Image, Video, List

## Tech Stack
- **Framework**: Hono + TypeScript (backend)
- **Frontend**: React 19 + Jotai + Zustand
- **Drag & Drop**: @dnd-kit
- **Build**: Vite 6 + Wrangler
- **Deploy**: Cloudflare Pages
- **Export**: Next.js 14 + Tailwind CSS ZIP via JSZip

## Local Development
```bash
npm install
npm run build
npx wrangler pages dev dist --ip 0.0.0.0 --port 3000
```

## Deployment
```bash
npm run build
npx wrangler pages deploy dist --project-name openbuilder
```

## User Guide
1. **Open the Editor** → click "Open Editor" from the landing page
2. **Generate with AI** → click "✦ AI Generate", pick a provider, describe your site, hit Generate
3. **Edit visually** → click any block to select, edit props/styles in the right panel
4. **Reorder** → drag blocks up/down in the canvas
5. **Add blocks** → use the left sidebar Components tab
6. **Refine with AI** → use "Refine Current Page" mode to tweak specific parts
7. **Preview** → click "👁 Preview" to see the full-page preview
8. **Export** → click "📦 Export ZIP" to download a production Next.js project

## Deployment Status
- **Platform**: Cloudflare Pages compatible
- **Status**: ✅ Running in sandbox
- **Last Updated**: 2025-05-05
