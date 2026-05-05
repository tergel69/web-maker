import type { ComponentNode } from '../../types'

export function StatsBlock({ node }: { node: ComponentNode }) {
  const {
    headline = '',
    subheadline = '',
    items = [
      { value: '50K+', label: 'Active Users', prefix: '', suffix: '' },
      { value: '99.9%', label: 'Uptime SLA', prefix: '', suffix: '' },
      { value: '4.9', label: 'Avg. Rating', prefix: '', suffix: '/5' },
      { value: '150', label: 'Countries', prefix: '', suffix: '+' },
    ],
    bgColor = '#6366f1',
    textColor = '#ffffff',
    accentColor = '#ffffff',
  } = node.props

  const isDark = true // stats block is usually colorful / dark

  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '72px 24px', position: 'relative', overflow: 'hidden', ...node.styles }}>
      {/* Background pattern */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.08)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            {headline && (
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: 10, color: textColor, opacity: 0.95 }}>
                {headline}
              </h2>
            )}
            {subheadline && (
              <p style={{ fontSize: '1rem', opacity: 0.7, lineHeight: 1.6 }}>{subheadline}</p>
            )}
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min((items as any[]).length, 4)}, 1fr)`,
          gap: 0,
        }}>
          {(items as any[]).map((item: any, i: number) => (
            <div key={i} style={{
              textAlign: 'center', padding: '16px 24px',
              borderRight: i < (items as any[]).length - 1 ? `1px solid rgba(255,255,255,0.15)` : 'none',
            }}>
              <div style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 900,
                lineHeight: 1, letterSpacing: '-0.04em', marginBottom: 10, color: textColor,
                display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2,
              }}>
                {item.prefix && <span style={{ fontSize: '60%', opacity: 0.7 }}>{item.prefix}</span>}
                <span>{item.value}</span>
                {item.suffix && <span style={{ fontSize: '55%', opacity: 0.7 }}>{item.suffix}</span>}
              </div>
              <div style={{ fontSize: '0.95rem', opacity: 0.72, fontWeight: 500, color: textColor, letterSpacing: '0.01em' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
