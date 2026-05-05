import type { ComponentNode } from '../../types'

export function FeaturesBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Everything You Need',
    subheadline = 'Powerful tools to build, customize, and launch your website.',
    columns = 3,
    items = [
      { icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed at every layer of the stack.' },
      { icon: '🔒', title: 'Secure by Default', description: 'Enterprise-grade security built into every feature.' },
      { icon: '🎨', title: 'Beautiful Design', description: 'Professionally crafted components that look great.' },
      { icon: '🤖', title: 'AI-Powered', description: 'Smart suggestions and automation that learn your style.' },
      { icon: '🔌', title: 'Easy Integrations', description: 'Connect with 200+ tools your team already uses.' },
      { icon: '📱', title: 'Mobile First', description: 'Pixel-perfect on every screen size, out of the box.' },
    ],
    bgColor = '#f8fafc',
    textColor = '#0f172a',
    accentColor = '#6366f1',
    layout = 'cards',
  } = node.props

  const cols = Math.min(Math.max(Number(columns) || 3, 2), 4)
  const isDark = bgColor === '#0f172a' || bgColor === '#020617' || bgColor?.includes('1e293b')

  if (layout === 'list') {
    return (
      <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {(headline || subheadline) && (
            <div style={{ marginBottom: 56 }}>
              {headline && <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 14, color: textColor }}>{headline}</h2>}
              {subheadline && <p style={{ fontSize: '1.1rem', color: `${textColor}65`, maxWidth: 560, lineHeight: 1.7 }}>{subheadline}</p>}
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {(items as any[]).map((item: any, i: number) => (
              <div key={i} style={{
                display: 'flex', gap: 24, padding: '28px 0',
                borderBottom: `1px solid ${textColor}08`,
                transition: 'opacity 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.8' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${accentColor}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: textColor, marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: `${textColor}60`, lineHeight: 1.7, margin: 0 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (layout === 'icons') {
    return (
      <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {(headline || subheadline) && (
            <div style={{ textAlign: 'center', marginBottom: 64 }}>
              {headline && <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 14, color: textColor }}>{headline}</h2>}
              {subheadline && <p style={{ fontSize: '1.1rem', color: `${textColor}65`, maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>{subheadline}</p>}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 40 }}>
            {(items as any[]).map((item: any, i: number) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: textColor, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: '0.875rem', color: `${textColor}60`, lineHeight: 1.7, margin: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Default: cards layout
  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            {headline && (
              <h2 style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800,
                letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: 16, color: textColor,
              }}>
                {headline}
              </h2>
            )}
            {subheadline && (
              <p style={{ fontSize: '1.1rem', color: `${textColor}65`, maxWidth: 560, margin: '0 auto', lineHeight: 1.75 }}>
                {subheadline}
              </p>
            )}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 24 }}>
          {(items as any[]).map((item: any, i: number) => (
            <div key={i} style={{
              padding: '32px 28px',
              background: isDark ? `rgba(255,255,255,0.04)` : `rgba(255,255,255,0.8)`,
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`,
              borderRadius: 20,
              boxShadow: isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
              transition: 'transform 0.22s, box-shadow 0.22s, border-color 0.22s',
              cursor: 'default',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-6px)'
                el.style.boxShadow = `0 20px 48px ${accentColor}18`
                el.style.borderColor = `${accentColor}30`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.04)'
                el.style.borderColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'
              }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}08)`,
                border: `1px solid ${accentColor}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.6rem', marginBottom: 20,
              }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: textColor, marginBottom: 10, lineHeight: 1.3 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: `${textColor}60`, lineHeight: 1.75, margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
