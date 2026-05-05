import type { ComponentNode } from '../../types'

export function TestimonialsBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Loved by Thousands',
    subheadline = 'Join builders worldwide who trust OpenBuilder.',
    items = [
      { name: 'Sarah Chen', role: 'Frontend Developer', company: 'Vercel', quote: 'Absolutely game-changing. I shipped 3x faster this quarter than any previous tool I\'ve used.', avatar: 'https://i.pravatar.cc/100?img=47', rating: 5 },
      { name: 'Marcus Johnson', role: 'Indie Developer', company: '', quote: 'Finally a builder that exports REAL code. Zero vendor lock-in, full control. This is what we\'ve been waiting for.', avatar: 'https://i.pravatar.cc/100?img=52', rating: 5 },
      { name: 'Priya Patel', role: 'Growth Lead', company: 'Moonshot', quote: 'Reduced landing page production time from 2 weeks to 2 hours. Our team can\'t imagine working without it.', avatar: 'https://i.pravatar.cc/100?img=44', rating: 5 },
    ],
    bgColor = '#0f172a',
    textColor = '#f8fafc',
    accentColor = '#6366f1',
  } = node.props

  const isDark = bgColor === '#0f172a' || bgColor === '#020617' || bgColor?.startsWith('#0') || bgColor?.startsWith('#1')

  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            {headline && (
              <h2 style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800,
                letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: 14, color: textColor,
              }}>
                {headline}
              </h2>
            )}
            {subheadline && (
              <p style={{ fontSize: '1.05rem', color: `${textColor}65`, lineHeight: 1.7 }}>
                {subheadline}
              </p>
            )}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {(items as any[]).map((item: any, i: number) => (
            <div key={i} style={{
              background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.85)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
              borderRadius: 20, padding: '28px 28px 24px',
              display: 'flex', flexDirection: 'column', gap: 0,
              boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.05)',
              transition: 'transform 0.22s, box-shadow 0.22s, border-color 0.22s',
              cursor: 'default',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-5px)'
                el.style.boxShadow = `0 20px 44px rgba(0,0,0,0.15)`
                el.style.borderColor = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.1)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.05)'
                el.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'
              }}>
              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 18 }}>
                {Array.from({ length: Math.min(item.rating || 5, 5) }).map((_, si) => (
                  <span key={si} style={{ color: '#f59e0b', fontSize: '0.95rem' }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p style={{
                fontSize: '0.95rem', color: `${textColor}80`,
                lineHeight: 1.8, fontStyle: 'italic', flex: 1, marginBottom: 24,
              }}>
                "{item.quote}"
              </p>

              {/* Divider */}
              <div style={{ height: 1, background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)', marginBottom: 20 }} />

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={item.avatar || `https://i.pravatar.cc/100?img=${i + 10}`}
                  alt={item.name}
                  style={{
                    width: 44, height: 44, borderRadius: '50%', objectFit: 'cover',
                    border: `2px solid ${accentColor}30`, flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: textColor, lineHeight: 1.3 }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: `${textColor}50`, marginTop: 2 }}>
                    {item.role}{item.company ? ` · ${item.company}` : ''}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
