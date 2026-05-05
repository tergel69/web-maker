import { useState } from 'react'
import type { ComponentNode } from '../../types'

export function ContactFormBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Get in Touch',
    subheadline = "Have a question or want to work together? We'd love to hear from you.",
    submitText = 'Send Message',
    fields = ['name', 'email', 'subject', 'message'],
    bgColor = '#f8fafc',
    textColor = '#0f172a',
    accentColor = '#6366f1',
  } = node.props

  const [submitted, setSubmitted] = useState(false)
  const isDark = bgColor === '#0f172a' || bgColor === '#020617' || bgColor?.startsWith('#0') || bgColor?.startsWith('#1')

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
    borderRadius: 10, color: textColor, fontSize: '0.9rem',
    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  }

  const fieldLabels: Record<string, string> = {
    name: 'Full Name', email: 'Email Address', phone: 'Phone Number',
    subject: 'Subject', message: 'Message', company: 'Company',
    date: 'Preferred Date', website: 'Website',
  }

  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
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

        {submitted ? (
          <div style={{
            textAlign: 'center', padding: '48px 32px',
            background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
            borderRadius: 20,
          }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>✉️</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: textColor, marginBottom: 10 }}>
              Message Sent!
            </h3>
            <p style={{ fontSize: '0.95rem', color: `${textColor}60`, lineHeight: 1.7 }}>
              Thanks for reaching out. We'll get back to you within 24 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                marginTop: 24, padding: '10px 24px',
                background: 'transparent', border: `1.5px solid ${accentColor}40`,
                borderRadius: 8, color: accentColor, cursor: 'pointer',
                fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: 600,
              }}>
              Send Another
            </button>
          </div>
        ) : (
          <form
            onSubmit={e => { e.preventDefault(); setSubmitted(true) }}
            style={{
              background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
              borderRadius: 20, padding: '40px 40px',
              boxShadow: isDark ? 'none' : '0 4px 20px rgba(0,0,0,0.06)',
            }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {(fields as string[]).map((field, i) => (
                <div key={i}>
                  <label style={{
                    display: 'block', fontSize: '0.8rem', fontWeight: 700,
                    color: `${textColor}70`, marginBottom: 8, letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}>
                    {fieldLabels[field] || field}
                  </label>
                  {field === 'message' ? (
                    <textarea
                      placeholder={`Enter your ${fieldLabels[field]?.toLowerCase() || field}...`}
                      rows={5}
                      required
                      style={{ ...inputStyle, resize: 'vertical' }}
                      onFocus={e => { e.target.style.borderColor = accentColor; e.target.style.boxShadow = `0 0 0 3px ${accentColor}15` }}
                      onBlur={e => { e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                    />
                  ) : (
                    <input
                      type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : field === 'date' ? 'date' : 'text'}
                      placeholder={`Enter your ${fieldLabels[field]?.toLowerCase() || field}...`}
                      required={field === 'name' || field === 'email'}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = accentColor; e.target.style.boxShadow = `0 0 0 3px ${accentColor}15` }}
                      onBlur={e => { e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'; e.target.style.boxShadow = 'none' }}
                    />
                  )}
                </div>
              ))}

              <button type="submit" style={{
                padding: '14px 32px', width: '100%',
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
                border: 'none', borderRadius: 12, color: '#fff',
                fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: `0 6px 24px ${accentColor}40`,
                transition: 'opacity 0.15s, transform 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}>
                {submitText}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
