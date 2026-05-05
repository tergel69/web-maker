import { useState } from 'react'
import type { ComponentNode } from '../../types'

export function FAQBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Frequently Asked Questions',
    subheadline = "Can't find what you're looking for? We're here to help.",
    items = [
      { question: 'How does the AI generation work?', answer: 'Simply describe your website in natural language. Our AI analyzes your prompt, detects the industry and style, then generates a complete page layout with real copy, proper sections, and beautiful design in seconds.' },
      { question: 'Is there a free plan?', answer: 'Yes! OpenBuilder is completely free and open source under the MIT license. No account required, no credit card needed. Just open the editor and start building.' },
      { question: 'Can I export my code?', answer: 'Absolutely. Export a production-ready Next.js 14 project with TypeScript, Tailwind CSS, and all dependencies configured. Your code belongs to you — no lock-in, ever.' },
      { question: 'Which AI providers are supported?', answer: 'We support OpenAI (GPT-4o), Groq (Llama 3 — free tier available), Google Gemini, OpenRouter (100+ models), and local Ollama. Bring your own API key.' },
      { question: 'Can I self-host OpenBuilder?', answer: 'Yes! OpenBuilder is designed to be self-hostable. Deploy to Cloudflare Pages, Vercel, or any hosting provider. Full Docker support is available for on-premise setups.' },
    ],
    bgColor = '#f8fafc',
    textColor = '#0f172a',
    accentColor = '#6366f1',
  } = node.props

  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const isDark = bgColor === '#0f172a' || bgColor === '#020617' || bgColor?.startsWith('#0') || bgColor?.startsWith('#1')

  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            {headline && (
              <h2 style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800,
                letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: 14, color: textColor,
              }}>
                {headline}
              </h2>
            )}
            {subheadline && (
              <p style={{ fontSize: '1.05rem', color: `${textColor}60`, lineHeight: 1.7 }}>
                {subheadline}
              </p>
            )}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(items as any[]).map((item: any, i: number) => {
            const isOpen = openIndex === i
            return (
              <div key={i} style={{
                borderRadius: 14,
                border: `1px solid ${isOpen ? accentColor + '40' : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)'}`,
                background: isOpen
                  ? isDark ? `${accentColor}0a` : `${accentColor}05`
                  : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.8)',
                overflow: 'hidden',
                transition: 'border-color 0.2s, background 0.2s',
                boxShadow: isOpen ? `0 4px 24px ${accentColor}12` : 'none',
              }}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  style={{
                    width: '100%', padding: '20px 24px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                    textAlign: 'left', fontFamily: 'inherit',
                  }}>
                  <span style={{
                    fontSize: '1rem', fontWeight: 700,
                    color: isOpen ? accentColor : textColor,
                    lineHeight: 1.4, flex: 1,
                    transition: 'color 0.15s',
                  }}>
                    {item.question}
                  </span>
                  <span style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: isOpen ? `${accentColor}20` : isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.9rem', color: isOpen ? accentColor : `${textColor}50`,
                    transition: 'transform 0.25s, background 0.15s, color 0.15s',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  }}>
                    +
                  </span>
                </button>
                {isOpen && (
                  <div style={{ padding: '0 24px 22px' }}>
                    <p style={{
                      fontSize: '0.925rem', color: `${textColor}68`,
                      lineHeight: 1.8, margin: 0,
                    }}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
