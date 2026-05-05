import type { ComponentNode } from '../../types'

export function CTABlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Ready to Get Started?',
    subheadline = 'Join thousands of teams shipping faster with less effort.',
    ctaText = 'Start Free Trial',
    ctaHref = '#',
    secondaryCtaText = 'Learn More',
    secondaryCtaHref = '#',
    bgColor = '#6366f1',
    textColor = '#ffffff',
    accentColor = '#ffffff',
    layout = 'centered',
  } = node.props

  return (
    <section style={{
      backgroundColor: bgColor, color: textColor,
      padding: '96px 24px', textAlign: 'center',
      position: 'relative', overflow: 'hidden',
      ...node.styles,
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-40%', left: '-10%', width: '60%', height: '180%',
        background: 'rgba(255,255,255,0.06)', borderRadius: '50%', pointerEvents: 'none',
        filter: 'blur(60px)',
      }} />
      <div style={{
        position: 'absolute', bottom: '-40%', right: '-10%', width: '50%', height: '150%',
        background: 'rgba(255,255,255,0.04)', borderRadius: '50%', pointerEvents: 'none',
        filter: 'blur(60px)',
      }} />

      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.75rem)', fontWeight: 900,
          letterSpacing: '-0.035em', lineHeight: 1.1, marginBottom: 20, color: textColor,
        }}>
          {headline}
        </h2>
        {subheadline && (
          <p style={{ fontSize: '1.15rem', opacity: 0.8, lineHeight: 1.75, marginBottom: 44, color: textColor, maxWidth: 560, margin: '0 auto 44px' }}>
            {subheadline}
          </p>
        )}
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={ctaHref} style={{
            padding: '15px 36px',
            background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
            border: '2px solid rgba(255,255,255,0.45)', color: textColor,
            borderRadius: 12, textDecoration: 'none', fontWeight: 800, fontSize: '1rem',
            transition: 'background 0.2s, transform 0.15s',
            display: 'inline-block',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.28)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            {ctaText}
          </a>
          {secondaryCtaText && (
            <a href={secondaryCtaHref} style={{
              padding: '15px 30px', color: textColor, opacity: 0.75,
              borderRadius: 12, textDecoration: 'none', fontWeight: 600, fontSize: '1rem',
              transition: 'opacity 0.2s', display: 'inline-block',
            }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '1' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '0.75' }}>
            {secondaryCtaText} →
          </a>
          )}
        </div>
      </div>
    </section>
  )
}
