import type { ComponentNode } from '../../types'

export function HeroBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Build Beautiful Websites',
    subheadline = 'The AI-powered web builder that turns your ideas into stunning websites in seconds.',
    ctaText = 'Get Started Free',
    ctaHref = '#',
    secondaryCtaText = 'Watch Demo',
    secondaryCtaHref = '#',
    imageUrl = '',
    layout = 'centered',
    bgColor = '#0f172a',
    textColor = '#ffffff',
    accentColor = '#6366f1',
    badge = '',
  } = node.props

  const isSplit = layout === 'split'
  const isMinimal = layout === 'minimal'

  if (isMinimal) {
    return (
      <section style={{ backgroundColor: bgColor, color: textColor, padding: '80px 24px', borderBottom: `1px solid ${textColor}08`, ...node.styles }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {badge && (
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: accentColor, marginBottom: 16, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {badge}
            </div>
          )}
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 20, color: textColor }}>
            {headline}
          </h1>
          <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <p style={{ flex: 1, minWidth: 280, fontSize: '1.1rem', color: `${textColor}70`, lineHeight: 1.7, margin: 0 }}>
              {subheadline}
            </p>
            <div style={{ display: 'flex', gap: 12, flexShrink: 0, flexWrap: 'wrap' }}>
              <a href={ctaHref} style={{ padding: '12px 28px', background: textColor, color: bgColor, borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', display: 'inline-block', transition: 'opacity 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.88' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}>
                {ctaText}
              </a>
              {secondaryCtaText && (
                <a href={secondaryCtaHref} style={{ padding: '12px 24px', color: `${textColor}70`, borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', display: 'inline-block', transition: 'color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = textColor }}
                  onMouseLeave={e => { e.currentTarget.style.color = `${textColor}70` }}>
                  {secondaryCtaText} →
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section style={{
      backgroundColor: bgColor,
      color: textColor,
      position: 'relative',
      overflow: 'hidden',
      ...node.styles,
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 80% 60% at ${isSplit ? '30%' : '50%'} -10%, ${accentColor}22 0%, transparent 70%)`,
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: isSplit ? '100px 24px' : '120px 24px 100px',
        display: isSplit ? 'grid' : 'flex',
        gridTemplateColumns: isSplit ? '1fr 1fr' : undefined,
        gap: isSplit ? 80 : undefined,
        flexDirection: isSplit ? undefined : 'column',
        alignItems: 'center',
        textAlign: isSplit ? 'left' : 'center',
        position: 'relative',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: isSplit ? 'flex-start' : 'center' }}>
          {badge && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 16px', borderRadius: 999,
              background: `${accentColor}15`, border: `1px solid ${accentColor}35`,
              marginBottom: 28, fontSize: '0.8rem', fontWeight: 600, color: accentColor,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e99', display: 'inline-block', flexShrink: 0 }} />
              {badge}
            </div>
          )}

          <h1 style={{
            fontSize: 'clamp(2.8rem, 6vw, 5rem)',
            fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.035em',
            marginBottom: 24,
            background: `linear-gradient(160deg, ${textColor} 30%, ${accentColor} 100%)`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            {headline}
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: `${textColor}70`,
            lineHeight: 1.8, maxWidth: isSplit ? 480 : 600, marginBottom: 44,
          }}>
            {subheadline}
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: isSplit ? 'flex-start' : 'center' }}>
            <a href={ctaHref} style={{
              padding: '15px 34px',
              background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColor}cc 100%)`,
              color: '#fff', borderRadius: 12, textDecoration: 'none',
              fontWeight: 700, fontSize: '1rem',
              boxShadow: `0 8px 32px ${accentColor}45`,
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 16px 44px ${accentColor}55` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 8px 32px ${accentColor}45` }}>
              {ctaText}
            </a>
            {secondaryCtaText && (
              <a href={secondaryCtaHref} style={{
                padding: '15px 30px',
                border: `1.5px solid ${textColor}22`,
                color: `${textColor}90`, borderRadius: 12, textDecoration: 'none',
                fontWeight: 600, fontSize: '1rem',
                transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                display: 'inline-flex', alignItems: 'center', gap: 8, backdropFilter: 'blur(4px)',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${textColor}50`; e.currentTarget.style.color = textColor; e.currentTarget.style.background = `${textColor}08` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = `${textColor}22`; e.currentTarget.style.color = `${textColor}90`; e.currentTarget.style.background = 'transparent' }}>
                <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>▶</span>
                {secondaryCtaText}
              </a>
            )}
          </div>
        </div>

        {(imageUrl || isSplit) && (
          <div style={{
            borderRadius: 24, overflow: 'hidden',
            boxShadow: `0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px ${textColor}10`,
            marginTop: isSplit ? 0 : 72, flexShrink: 0,
            background: `linear-gradient(135deg, ${accentColor}18, ${accentColor}06)`,
          }}>
            {imageUrl ? (
              <img src={imageUrl} alt="Hero" style={{ width: '100%', height: isSplit ? 440 : 420, objectFit: 'cover', display: 'block' }} />
            ) : (
              <div style={{ width: '100%', height: 440, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontSize: '4rem', opacity: 0.5 }}>🌟</div>
                <div style={{ fontSize: '0.75rem', color: `${textColor}40`, fontStyle: 'italic' }}>Add an image URL in the Props panel</div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
