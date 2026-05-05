// ============================================================
// OpenBuilder - AI Generation Service
// Supports: OpenAI, Groq, Gemini, Ollama + Smart Templates
// ============================================================
import type { ComponentNode, AIGenerateRequest, AIGenerateResponse } from '../types'

// ── System prompt ──────────────────────────────────────────
const SYSTEM_PROMPT = `You are an expert web designer and developer AI assistant embedded in OpenBuilder, a visual web builder.

Your task: Generate a complete, beautiful website component tree as a JSON array.

RESPOND WITH ONLY A RAW JSON ARRAY — no markdown, no code fences, no explanation.

ComponentNode schema:
{
  "id": "node_XXXXXXX" (7 random alphanumeric chars),
  "type": one of ["Navbar","Hero","Features","Testimonials","Pricing","Stats","CTA","FAQ","Team","Gallery","ContactForm","Footer","Container","Section","Grid","Heading","Paragraph","Button","Image","Divider","Spacer","Badge","Card","Video"],
  "props": { ...component-specific props },
  "styles": { ...camelCase CSS overrides },
  "classes": "",
  "children": [],
  "label": "human name",
  "hidden": false
}

COMPONENT PROPS REFERENCE:
- Navbar: { brand, tagline, links:string[], ctaText, ctaHref, sticky, bgColor, textColor, accentColor }
- Hero: { headline, subheadline, ctaText, ctaHref, secondaryCtaText, layout:"centered"|"split"|"minimal", bgColor, textColor, accentColor, imageUrl, badge }
- Features: { headline, subheadline, columns:2|3|4, items:[{icon,title,description}], bgColor, textColor, accentColor, layout:"cards"|"list"|"icons" }
- Testimonials: { headline, subheadline, items:[{name,role,company,quote,avatar,rating:5}], bgColor, textColor }
- Pricing: { headline, subheadline, plans:[{name,price,period,description,features:[],highlighted,cta}], bgColor, textColor, accentColor }
- Stats: { headline, items:[{value,label,prefix,suffix}], bgColor, textColor }
- CTA: { headline, subheadline, ctaText, ctaHref, secondaryCtaText, secondaryCtaHref, bgColor, textColor, accentColor }
- FAQ: { headline, subheadline, items:[{question,answer}], bgColor, textColor }
- Team: { headline, subheadline, items:[{name,role,bio,avatar,social:{twitter,linkedin}}], bgColor, textColor }
- Gallery: { headline, columns:3, images:[{url,alt,caption}], bgColor }
- ContactForm: { headline, subheadline, submitText, fields:["name","email","subject","message"], bgColor, textColor, accentColor }
- Footer: { brand, tagline, columns:[{title,links:[]}], social:["twitter","github"], copyright, bgColor, textColor }

RULES:
1. Always include Navbar as first item and Footer as last
2. Use realistic, specific copy — not lorem ipsum
3. Generate 5-8 meaningful sections
4. Match the user's requested theme, industry, and color palette
5. Generate unique IDs for each node: "node_" + 7 chars
6. Use real-world appropriate color palettes
7. Make it look stunning and production-ready

EXAMPLE:
[{"id":"node_ab12cd3","type":"Navbar","props":{"brand":"Acme","links":["Features","Pricing","Blog"],"ctaText":"Get Started","bgColor":"#0f172a","textColor":"#f8fafc","accentColor":"#6366f1"},"styles":{},"classes":"","children":[],"label":"Navbar","hidden":false}]`

const REFINE_PROMPT = `You are an expert web designer assistant in OpenBuilder.
The user wants to refine their existing page. Apply ONLY the requested changes and return the COMPLETE updated JSON array.
Keep all unchanged sections exactly as-is. RESPOND WITH ONLY RAW JSON — no markdown, no explanation.`

// ── ID generator ───────────────────────────────────────────
function uid(): string {
  return `node_${Math.random().toString(36).slice(2, 9)}`
}

// ── Sanitize nodes from AI ─────────────────────────────────
function sanitize(nodes: any[]): ComponentNode[] {
  return nodes.map(n => ({
    id: n.id || uid(),
    type: n.type || 'Section',
    props: n.props || {},
    styles: n.styles || {},
    classes: n.classes || '',
    children: n.children ? sanitize(n.children) : [],
    label: n.label || n.type || 'Block',
    hidden: n.hidden || false,
    locked: n.locked || false,
  }))
}

// ── JSON extractor (handles markdown fences, extra text) ───
function extractJSON(text: string): any[] {
  const t = text.trim()
  if (t.startsWith('[')) return JSON.parse(t)
  const fenced = t.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenced) return JSON.parse(fenced[1].trim())
  const arr = t.match(/\[[\s\S]*\]/)
  if (arr) return JSON.parse(arr[0])
  const obj = t.match(/\{[\s\S]*\}/)
  if (obj) {
    const parsed = JSON.parse(obj[0])
    return parsed.nodes || parsed.components || parsed.page || [parsed]
  }
  throw new Error('No valid JSON array found in AI response')
}

// ── OpenAI-compatible (OpenAI, Groq, Ollama with /v1) ─────
async function callOpenAICompat(
  messages: { role: string; content: string }[],
  apiKey: string,
  model: string,
  baseURL: string,
): Promise<string> {
  const body: any = { model, messages, temperature: 0.8, max_tokens: 6000 }
  // Only add json_object format for models that support it
  const supportsJsonMode = model.includes('gpt-4') || model.includes('gpt-3.5') || model.includes('llama') || model.includes('mixtral') || model.includes('gemma')
  if (supportsJsonMode) body.response_format = { type: 'json_object' }

  const res = await fetch(`${baseURL}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`API ${res.status}: ${err.slice(0, 200)}`)
  }
  const data = await res.json() as any
  return data.choices?.[0]?.message?.content || ''
}

// ── Google Gemini ──────────────────────────────────────────
async function callGemini(
  prompt: string,
  systemPrompt: string,
  apiKey: string,
  model: string = 'gemini-1.5-flash',
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${systemPrompt}\n\nUser request: ${prompt}` }] }],
      generationConfig: { temperature: 0.8, maxOutputTokens: 6000 },
    }),
  })
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`)
  const data = await res.json() as any
  return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
}

// ── Detect provider from config ────────────────────────────
type Provider = 'openai' | 'groq' | 'gemini' | 'ollama' | 'openrouter' | 'together' | 'custom'

function detectProvider(model: string, baseURL?: string): Provider {
  if (baseURL?.includes('generativelanguage.googleapis.com')) return 'gemini'
  if (baseURL?.includes('groq.com')) return 'groq'
  if (baseURL?.includes('openrouter.ai')) return 'openrouter'
  if (baseURL?.includes('together')) return 'together'
  if (baseURL?.includes('localhost') || baseURL?.includes('127.0.0.1') || baseURL?.includes('ollama')) return 'ollama'
  if (model?.startsWith('gemini')) return 'gemini'
  if (model?.includes('llama') || model?.includes('mixtral') || model?.includes('gemma') || model?.includes('qwen')) return 'ollama'
  return 'openai'
}

// ── Smart template generator (no API key needed) ───────────
export function generateTemplate(prompt: string): ComponentNode[] {
  const p = prompt.toLowerCase()

  // Detect intent
  const isDark = p.includes('dark') || p.includes('night') || p.includes('noir') || p.includes('black')
  const isLight = p.includes('light') || p.includes('white') || p.includes('clean') || p.includes('minimal')
  const isPortfolio = p.includes('portfolio') || p.includes('photographer') || p.includes('artist') || p.includes('designer') || p.includes('freelance')
  const isSaas = p.includes('saas') || p.includes('software') || p.includes('app') || p.includes('platform') || p.includes('tool') || p.includes('dashboard')
  const isAgency = p.includes('agency') || p.includes('studio') || p.includes('creative') || p.includes('marketing')
  const isRestaurant = p.includes('restaurant') || p.includes('food') || p.includes('cafe') || p.includes('bistro') || p.includes('bakery') || p.includes('coffee')
  const isEcommerce = p.includes('shop') || p.includes('store') || p.includes('ecommerce') || p.includes('product') || p.includes('fashion') || p.includes('retail')
  const isStartup = p.includes('startup') || p.includes('launch') || p.includes('mvp') || p.includes('landing')
  const isHealthcare = p.includes('health') || p.includes('medical') || p.includes('clinic') || p.includes('doctor') || p.includes('wellness')
  const isEducation = p.includes('course') || p.includes('learn') || p.includes('education') || p.includes('academy') || p.includes('school') || p.includes('tutor')

  // Extract brand name
  const brandMatch = prompt.match(/(?:for|called|named?)\s+["']?([A-Z][a-zA-Z0-9\s]+?)["']?(?:\s|,|\.)/i)
  const brand = brandMatch?.[1]?.trim() || derivesBrand(p, isPortfolio, isAgency, isSaas, isRestaurant, isEcommerce)

  // Color palette
  let bg = isDark ? '#0f172a' : '#ffffff'
  let text = isDark ? '#f8fafc' : '#0f172a'
  let accent = '#6366f1'
  let secondBg = isDark ? '#1e293b' : '#f8fafc'

  if (isRestaurant) { accent = '#d97706'; bg = isDark ? '#1c0a00' : '#fffbf0'; secondBg = isDark ? '#2d1a08' : '#fff8f0' }
  if (isHealthcare) { accent = '#0ea5e9'; bg = isDark ? '#0c1a2e' : '#ffffff'; secondBg = isDark ? '#162035' : '#f0f9ff' }
  if (isEducation) { accent = '#8b5cf6'; bg = isDark ? '#0d0b1e' : '#ffffff'; secondBg = isDark ? '#1a1630' : '#faf5ff' }
  if (isEcommerce) { accent = '#ec4899'; bg = isDark ? '#0f0a14' : '#ffffff'; secondBg = isDark ? '#1a1225' : '#fdf2f8' }

  // Shared helpers
  const n = (type: ComponentNode['type'], props: any): ComponentNode => ({
    id: uid(), type, props, styles: {}, classes: '', children: [], label: type, hidden: false, locked: false,
  })

  if (isPortfolio) return [
    n('Navbar', { brand, links: ['Work', 'About', 'Services', 'Contact'], ctaText: 'Hire Me', bgColor: bg, textColor: text, accentColor: accent }),
    n('Hero', { headline: `Hi, I'm ${brand} — I craft digital experiences`, subheadline: 'I design and build beautiful products that live at the intersection of design and engineering.', ctaText: 'View My Work', secondaryCtaText: 'Download CV', layout: 'centered', bgColor: bg, textColor: text, accentColor: accent, badge: 'Open to opportunities' }),
    n('Gallery', { headline: 'Selected Work', columns: 3, images: [{ url: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80', alt: 'Brand Identity' }, { url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', alt: 'UI Design' }, { url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80', alt: 'Web App' }, { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', alt: 'Mobile App' }, { url: 'https://images.unsplash.com/photo-1416339134316-0e91dc9ded92?w=600&q=80', alt: 'Photography' }, { url: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&q=80', alt: 'Product Design' }], bgColor: secondBg }),
    n('Features', { headline: 'What I Do', subheadline: 'End-to-end creative and technical services.', columns: 3, items: [{ icon: '🎨', title: 'UI/UX Design', description: 'Pixel-perfect interfaces built with Figma. Accessible, intuitive, and delightful.' }, { icon: '⚡', title: 'Web Development', description: 'React, Next.js, TypeScript. Fast, scalable, and maintainable code.' }, { icon: '📱', title: 'Mobile Apps', description: 'React Native apps that feel native on iOS and Android.' }], bgColor, textColor: text, accentColor: accent }),
    n('Testimonials', { headline: 'Client Love', subheadline: 'What my clients say.', items: [{ name: 'Sarah Thompson', role: 'CEO', company: 'Luminary Labs', quote: 'Absolutely exceptional work. Delivered beyond every expectation and on time.', avatar: 'https://i.pravatar.cc/100?img=47', rating: 5 }, { name: 'Marcus Lee', role: 'CTO', company: 'PixelWave', quote: 'The best design-developer collaboration I\'ve experienced in 10 years.', avatar: 'https://i.pravatar.cc/100?img=52', rating: 5 }], bgColor: secondBg, textColor: text }),
    n('CTA', { headline: "Let's Build Something Great", subheadline: 'Currently available for freelance projects and full-time roles.', ctaText: 'Get In Touch', ctaHref: '#contact', bgColor: accent, textColor: '#ffffff' }),
    n('ContactForm', { headline: 'Start a Conversation', subheadline: 'Tell me about your project.', submitText: 'Send Message', fields: ['name', 'email', 'subject', 'message'], bgColor, textColor: text, accentColor: accent }),
    n('Footer', { brand, tagline: 'Crafting digital experiences with care.', columns: [{ title: 'Services', links: ['UI Design', 'Development', 'Consulting', 'Workshops'] }, { title: 'Connect', links: ['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'] }], copyright: `© ${new Date().getFullYear()} ${brand}. All rights reserved.`, bgColor: isDark ? '#020617' : '#0f172a', textColor: '#94a3b8' }),
  ]

  if (isRestaurant) return [
    n('Navbar', { brand, links: ['Menu', 'About', 'Reservations', 'Gallery', 'Contact'], ctaText: 'Reserve a Table', bgColor: bg, textColor: text, accentColor: accent }),
    n('Hero', { headline: 'Flavors That Tell a Story', subheadline: 'Seasonal cuisine crafted with passion, using the finest local ingredients — served in an atmosphere you\'ll never forget.', ctaText: 'Book a Table', secondaryCtaText: 'View Menu', layout: 'centered', bgColor: bg, textColor: text, accentColor: accent, imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80' }),
    n('Features', { headline: 'The Experience', columns: 3, items: [{ icon: '👨‍🍳', title: 'Master Chefs', description: 'Award-winning culinary team with combined experience across Michelin-starred kitchens worldwide.' }, { icon: '🌿', title: 'Farm to Table', description: 'Ingredients sourced daily from local farms and artisan producers within 50 miles.' }, { icon: '🍷', title: 'Curated Cellar', description: 'Over 300 wines selected by our sommelier to perfectly complement every dish.' }], bgColor: secondBg, textColor: text, accentColor: accent }),
    n('Gallery', { headline: 'From Our Kitchen', columns: 3, images: [{ url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', alt: 'Signature Dish' }, { url: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&q=80', alt: 'Fresh Pasta' }, { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80', alt: 'Chef at Work' }, { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', alt: 'Dining Room' }, { url: 'https://images.unsplash.com/photo-1428515613728-6b4607e44363?w=600&q=80', alt: 'Desserts' }, { url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80', alt: 'Wine Selection' }], bgColor }),
    n('Testimonials', { headline: 'What Our Guests Say', items: [{ name: 'Marie Dupont', role: 'Food Critic', company: 'Bon Vivant Magazine', quote: 'The best dining experience in the city, bar none. Every course was a revelation.', avatar: 'https://i.pravatar.cc/100?img=20', rating: 5 }, { name: 'James Chen', role: 'Regular Guest', company: '', quote: 'We celebrate every anniversary here. The staff remembers us by name. Pure magic.', avatar: 'https://i.pravatar.cc/100?img=33', rating: 5 }, { name: 'Isabella Romano', role: 'Travel Blogger', company: 'Wanderlust Weekly', quote: 'Worth flying in from abroad for. The ambiance and food are simply divine.', avatar: 'https://i.pravatar.cc/100?img=23', rating: 5 }], bgColor: secondBg, textColor: text }),
    n('ContactForm', { headline: 'Reserve Your Table', subheadline: 'For parties of 6+, please call us directly.', submitText: 'Request Reservation', fields: ['name', 'email', 'date', 'message'], bgColor, textColor: text, accentColor: accent }),
    n('Footer', { brand, tagline: 'Fine dining, unforgettable moments.', columns: [{ title: 'Hours', links: ['Mon–Thu: 12pm–10pm', 'Fri–Sat: 12pm–11pm', 'Sunday: 12pm–9pm'] }, { title: 'Visit Us', links: ['123 Gourmet Ave', 'New York, NY 10001', '+1 (555) 123-4567'] }], copyright: `© ${new Date().getFullYear()} ${brand}. All rights reserved.`, bgColor: '#0d0500', textColor: '#d4a574' }),
  ]

  if (isEducation) return [
    n('Navbar', { brand, links: ['Courses', 'Instructors', 'Pricing', 'Community', 'Blog'], ctaText: 'Start Learning Free', bgColor: bg, textColor: text, accentColor: accent }),
    n('Hero', { headline: 'Master In-Demand Skills. Get Hired.', subheadline: 'Expert-led courses in tech, design, and business. Learn at your own pace with a community of 200,000+ learners.', ctaText: 'Explore Courses', secondaryCtaText: 'Try for Free', layout: 'centered', bgColor: bg, textColor: text, accentColor: accent, badge: '🎓 Join 200,000+ learners' }),
    n('Stats', { headline: '', items: [{ value: '200K+', label: 'Active Learners', suffix: '' }, { value: '500+', label: 'Expert Courses', suffix: '' }, { value: '4.9', label: 'Avg. Rating', suffix: '/5' }, { value: '95%', label: 'Completion Rate', suffix: '' }], bgColor: accent, textColor: '#ffffff' }),
    n('Features', { headline: 'Why Learners Choose Us', subheadline: 'We built the learning platform we wished existed.', columns: 3, items: [{ icon: '🎥', title: 'HD Video Lessons', description: 'Studio-quality video with closed captions, variable speed, and offline downloads.' }, { icon: '👨‍🏫', title: 'Expert Instructors', description: 'Learn from practitioners actively working in top companies — not just academics.' }, { icon: '🏆', title: 'Verified Certificates', description: 'Industry-recognized credentials that employers actually check and value.' }, { icon: '💬', title: 'Live Q&A Sessions', description: 'Weekly live sessions with instructors. Get your questions answered in real time.' }, { icon: '🤝', title: 'Peer Community', description: 'Join study groups, get accountability partners, and network with fellow learners.' }, { icon: '♾️', title: 'Lifetime Access', description: 'Pay once, access forever. Including all future updates and new content.' }], bgColor: secondBg, textColor: text, accentColor: accent }),
    n('Pricing', { headline: 'Simple Pricing', subheadline: 'No hidden fees. Cancel anytime.', plans: [{ name: 'Free', price: '$0', period: '/month', description: 'Try before you commit', highlighted: false, cta: 'Get Started', features: ['5 courses per month', 'Community access', 'Mobile app', '720p video quality'] }, { name: 'Pro', price: '$29', period: '/month', description: 'For serious learners', highlighted: true, cta: 'Start Free Trial', features: ['Unlimited courses', 'Certificates included', 'Offline downloads', '4K video quality', 'Live Q&A access', 'Priority support'] }, { name: 'Teams', price: '$19', period: '/seat/month', description: 'For organizations (min 5)', highlighted: false, cta: 'Contact Sales', features: ['Everything in Pro', 'Admin dashboard', 'Progress tracking', 'Custom learning paths', 'Dedicated CSM', 'Invoice billing'] }], bgColor, textColor: text, accentColor: accent }),
    n('Testimonials', { headline: 'Success Stories', items: [{ name: 'Aisha Patel', role: 'Software Engineer', company: 'Google', quote: 'Went from marketing to software engineering in 8 months. The React course changed my life.', avatar: 'https://i.pravatar.cc/100?img=44', rating: 5 }, { name: 'Carlos Rivera', role: 'UX Designer', company: 'Airbnb', quote: 'The design curriculum is the most practical I\'ve found anywhere. Worth every penny.', avatar: 'https://i.pravatar.cc/100?img=8', rating: 5 }, { name: 'Yuki Tanaka', role: 'Data Scientist', company: 'Netflix', quote: 'I landed my dream job after completing the ML track. The instructors are phenomenal.', avatar: 'https://i.pravatar.cc/100?img=35', rating: 5 }], bgColor: secondBg, textColor: text }),
    n('CTA', { headline: 'Your Career Transformation Starts Today', subheadline: 'Join 200,000+ learners. Start free, no credit card required.', ctaText: 'Start Learning Free', secondaryCtaText: 'See All Courses', bgColor: accent, textColor: '#ffffff' }),
    n('Footer', { brand, tagline: 'Learn skills. Build things. Get hired.', columns: [{ title: 'Courses', links: ['Web Development', 'Data Science', 'UI/UX Design', 'Machine Learning', 'Business'] }, { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press', 'Partners'] }, { title: 'Support', links: ['Help Center', 'Student Community', 'Accessibility', 'Contact Us'] }], copyright: `© ${new Date().getFullYear()} ${brand}. All rights reserved.`, bgColor: isDark ? '#020617' : '#0f172a', textColor: '#94a3b8' }),
  ]

  // Default: SaaS / startup / generic
  const isB2B = isSaas || isAgency || isStartup
  return [
    n('Navbar', { brand, links: ['Features', 'Pricing', isB2B ? 'Customers' : 'Gallery', 'Blog'], ctaText: isB2B ? 'Start Free Trial' : 'Get Started', bgColor: bg, textColor: text, accentColor: accent }),
    n('Hero', { headline: isSaas ? `The ${brand} Platform — Built for Teams That Ship` : isAgency ? `We Build Digital Products That Win Markets` : `Introducing ${brand}`, subheadline: isSaas ? 'AI-powered workflows, real-time collaboration, and enterprise-grade security — all in one platform used by 50,000+ teams.' : isAgency ? 'Strategy-led, design-obsessed, engineering-driven. We turn your vision into products your users love.' : 'A better way to get things done. Simple, powerful, and built for modern teams.', ctaText: isB2B ? 'Start Free Trial' : 'Get Started', secondaryCtaText: 'See Demo', layout: 'centered', bgColor: bg, textColor: text, accentColor: accent, badge: isB2B ? '🚀 Trusted by 50,000+ teams' : '✨ New — Just Launched' }),
    n('Stats', { headline: '', items: isSaas ? [{ value: '50K+', label: 'Teams' }, { value: '99.9%', label: 'Uptime' }, { value: '4.9/5', label: 'Rating' }, { value: '150+', label: 'Countries' }] : [{ value: '10K+', label: 'Customers' }, { value: '98%', label: 'Satisfaction' }, { value: '24/7', label: 'Support' }, { value: '5★', label: 'Reviews' }], bgColor: accent, textColor: '#ffffff' }),
    n('Features', { headline: 'Built for How You Actually Work', subheadline: 'Every feature designed based on feedback from thousands of real users.', columns: 3, items: [{ icon: '⚡', title: 'Blazing Performance', description: 'Sub-100ms response times. Deployed on 200+ edge locations for near-zero latency globally.' }, { icon: '🤖', title: 'AI-Powered', description: 'Smart suggestions, automated workflows, and AI assistants built directly into your experience.' }, { icon: '🔒', title: 'Enterprise Security', description: 'SOC 2 Type II, GDPR compliant, end-to-end encryption. Your data is safe with us.' }, { icon: '🤝', title: 'Real-time Collaboration', description: 'Work together seamlessly. See changes live, leave comments, and ship as a team.' }, { icon: '🔌', title: '200+ Integrations', description: 'Connect with Slack, GitHub, Notion, Jira, Figma, and every tool your team already uses.' }, { icon: '📊', title: 'Deep Analytics', description: 'Custom dashboards, automated reports, and actionable insights to drive smarter decisions.' }], bgColor: secondBg, textColor: text, accentColor: accent }),
    n('Testimonials', { headline: 'Loved by Teams Worldwide', subheadline: `Join thousands already using ${brand}.`, items: [{ name: 'Alexandra Kim', role: 'Head of Engineering', company: 'Stripe', quote: `${brand} cut our deployment time by 60%. The DX is genuinely the best I've seen.`, avatar: 'https://i.pravatar.cc/100?img=44', rating: 5 }, { name: 'James O\'Brien', role: 'VP of Product', company: 'Linear', quote: 'We replaced three separate tools with this one platform. Our team has never been more aligned.', avatar: 'https://i.pravatar.cc/100?img=12', rating: 5 }, { name: 'Priya Nair', role: 'Founder', company: 'Moonshot Labs', quote: 'Built our entire product on top of it. Saved months of engineering time. Absolutely worth it.', avatar: 'https://i.pravatar.cc/100?img=29', rating: 5 }], bgColor, textColor: text }),
    n('Pricing', { headline: 'Simple, Transparent Pricing', subheadline: 'Start free. Scale as you grow. No surprises.', plans: [{ name: 'Starter', price: '$0', period: '/month', description: 'For individuals & side projects', highlighted: false, cta: 'Get Started Free', features: ['3 projects', 'Basic analytics', '5GB storage', 'Community support'] }, { name: 'Pro', price: '$49', period: '/month', description: 'For growing teams', highlighted: true, cta: 'Start 14-day Trial', features: ['Unlimited projects', 'Advanced analytics', '100GB storage', 'Priority support', 'Team collaboration', 'API access', 'Custom integrations'] }, { name: 'Enterprise', price: 'Custom', period: '', description: 'For large organizations', highlighted: false, cta: 'Talk to Sales', features: ['Everything in Pro', 'Dedicated infrastructure', 'SLA guarantee (99.99%)', 'SSO / SAML', 'Custom contracts', 'Dedicated support team', 'On-premise option'] }], bgColor: secondBg, textColor: text, accentColor: accent }),
    n('FAQ', { headline: 'Frequently Asked Questions', subheadline: "Can't find what you're looking for? We're here to help.", items: [{ question: `How does ${brand} differ from competitors?`, answer: `${brand} is built ground-up with developer experience in mind. We ship faster, integrate deeper, and our support actually responds within the hour.` }, { question: 'Is there a free trial?', answer: 'Yes — our Starter plan is permanently free. Pro plans come with a 14-day trial, no credit card required.' }, { question: 'Can I cancel anytime?', answer: 'Absolutely. No lock-in contracts. Cancel with one click from your dashboard, effective immediately.' }, { question: 'What security certifications do you hold?', answer: 'SOC 2 Type II certified, GDPR compliant, ISO 27001 in progress. Full security whitepaper available on request.' }], bgColor, textColor: text }),
    n('CTA', { headline: 'Ready to Transform How You Work?', subheadline: 'Join 50,000+ teams shipping faster with confidence.', ctaText: 'Start Free Trial', ctaHref: '#', secondaryCtaText: 'Schedule Demo', bgColor: accent, textColor: '#ffffff' }),
    n('Footer', { brand, tagline: 'The platform that grows with you.', columns: [{ title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'] }, { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] }, { title: 'Resources', links: ['Documentation', 'API Reference', 'Community', 'Templates', 'Webinars'] }, { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'] }], social: ['twitter', 'github', 'discord', 'linkedin'], copyright: `© ${new Date().getFullYear()} ${brand}, Inc. All rights reserved.`, bgColor: isDark ? '#020617' : '#0f172a', textColor: '#94a3b8' }),
  ]
}

function derivesBrand(p: string, isPortfolio: boolean, isAgency: boolean, isSaas: boolean, isRestaurant: boolean, isEcommerce: boolean): string {
  if (isPortfolio) return 'Alex Design'
  if (isAgency) return 'Studio Craft'
  if (isSaas) return 'FlowAI'
  if (isRestaurant) return 'Maison'
  if (isEcommerce) return 'Boutique'
  return 'Launchpad'
}

// ── Main generate function ─────────────────────────────────
export async function generateWebsite(req: AIGenerateRequest & { provider?: string; baseURL?: string }): Promise<AIGenerateResponse> {
  const { prompt, currentNodes, apiKey, model = 'gpt-4o-mini', provider: providerOverride, baseURL } = req

  if (!apiKey) {
    const nodes = generateTemplate(prompt)
    return { nodes, message: '✦ Generated with smart templates — add an AI API key for custom AI generation.' }
  }

  const provider = providerOverride || detectProvider(model, baseURL)

  try {
    let rawText = ''
    const isRefinement = Array.isArray(currentNodes) && currentNodes.length > 0

    const userContent = isRefinement
      ? `Current page JSON:\n${JSON.stringify(currentNodes, null, 2)}\n\nRefinement instruction: ${prompt}\n\nReturn the complete updated JSON array.`
      : `Create a complete, beautiful website for: ${prompt}`

    if (provider === 'gemini') {
      const sys = isRefinement ? REFINE_PROMPT : SYSTEM_PROMPT
      rawText = await callGemini(userContent, sys, apiKey, model || 'gemini-1.5-flash')
    } else {
      const baseUrl = baseURL || (provider === 'groq' ? 'https://api.groq.com/openai/v1' : provider === 'openrouter' ? 'https://openrouter.ai/api/v1' : provider === 'together' ? 'https://api.together.xyz/v1' : 'https://api.openai.com/v1')
      const sys = isRefinement ? REFINE_PROMPT : SYSTEM_PROMPT
      rawText = await callOpenAICompat(
        [{ role: 'system', content: sys }, { role: 'user', content: userContent }],
        apiKey,
        model,
        baseUrl,
      )
    }

    const parsed = extractJSON(rawText)
    const nodes = sanitize(Array.isArray(parsed) ? parsed : parsed.nodes || parsed.components || [parsed])
    return { nodes }
  } catch (err: any) {
    console.warn('AI call failed, falling back to templates:', err.message)
    const nodes = generateTemplate(prompt)
    return { nodes, message: `⚠️ AI error (${err.message?.slice(0, 80)}). Using smart templates instead.` }
  }
}

// ── Prompt suggestions ─────────────────────────────────────
export const PROMPT_SUGGESTIONS = [
  { emoji: '🚀', label: 'SaaS Product', prompt: 'A dark-themed SaaS platform called FlowAI for automating business workflows with AI, with pricing and testimonials' },
  { emoji: '🎨', label: 'Portfolio', prompt: 'A minimal dark portfolio for a UX designer specializing in fintech and healthcare products' },
  { emoji: '🍽️', label: 'Restaurant', prompt: 'An elegant restaurant called Maison with warm amber tones, farm-to-table philosophy, and reservation system' },
  { emoji: '🛒', label: 'E-commerce', prompt: 'A luxury fashion brand called Noir with dark aesthetic, editorial photography feel, and minimalist design' },
  { emoji: '📚', label: 'Education', prompt: 'An online learning platform called SkillUp for tech professionals, with course catalog and pricing' },
  { emoji: '🏥', label: 'Healthcare', prompt: 'A modern telehealth clinic called CareConnect with trust-focused design, blue palette, and appointment booking' },
  { emoji: '🏢', label: 'Agency', prompt: 'A creative digital agency called Craft Studio specializing in brand identity and web products' },
  { emoji: '⚡', label: 'Startup', prompt: 'A B2B startup landing page for a tool that helps engineering teams ship code 3x faster' },
]

export const AI_MODELS = {
  openai: [
    { id: 'gpt-4o', label: 'GPT-4o (Best)', provider: 'openai' },
    { id: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast)', provider: 'openai' },
    { id: 'gpt-4-turbo', label: 'GPT-4 Turbo', provider: 'openai' },
  ],
  groq: [
    { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B (Free/Fast)', provider: 'groq' },
    { id: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B (Fastest)', provider: 'groq' },
    { id: 'mixtral-8x7b-32768', label: 'Mixtral 8x7B', provider: 'groq' },
    { id: 'gemma2-9b-it', label: 'Gemma 2 9B', provider: 'groq' },
  ],
  gemini: [
    { id: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash (Fast)', provider: 'gemini' },
    { id: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro (Best)', provider: 'gemini' },
  ],
  openrouter: [
    { id: 'meta-llama/llama-3.3-70b-instruct', label: 'Llama 3.3 70B (OR)', provider: 'openrouter' },
    { id: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet (OR)', provider: 'openrouter' },
    { id: 'google/gemini-flash-1.5', label: 'Gemini Flash (OR)', provider: 'openrouter' },
  ],
  ollama: [
    { id: 'llama3', label: 'Llama 3 (Local)', provider: 'ollama' },
    { id: 'llama3.1', label: 'Llama 3.1 (Local)', provider: 'ollama' },
    { id: 'mistral', label: 'Mistral (Local)', provider: 'ollama' },
    { id: 'codellama', label: 'CodeLlama (Local)', provider: 'ollama' },
  ],
}
