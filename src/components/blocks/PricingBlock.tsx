import type { ComponentNode } from '../../types'

export function PricingBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Simple, Transparent Pricing',
    subheadline = 'No hidden fees. Cancel anytime.',
    plans = [
      { name: 'Starter', price: '$0', period: '/month', description: 'Perfect for side projects', highlighted: false, cta: 'Get Started Free', features: ['3 projects', 'Basic analytics', '5GB storage', 'Community support'] },
      { name: 'Pro', price: '$49', period: '/month', description: 'For growing teams', highlighted: true, cta: 'Start Free Trial', features: ['Unlimited projects', 'Advanced analytics', '100GB storage', 'Priority support', 'Team collaboration', 'API access'] },
      { name: 'Enterprise', price: 'Custom', period: '', description: 'For large organizations', highlighted: false, cta: 'Talk to Sales', features: ['Everything in Pro', 'Dedicated infrastructure', 'SLA guarantee', 'SSO / SAML', 'Custom contracts', 'Dedicated support'] },
    ],
    bgColor = '#f8fafc',
    textColor = '#0f172a',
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

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min((plans as any[]).length, 3)}, 1fr)`,
          gap: 20, alignItems: 'stretch',
        }}>
          {(plans as any[]).map((plan: any, i: number) => (
            <div key={i} style={{
              borderRadius: 24, padding: plan.highlighted ? '40px 32px' : '36px 28px',
              border: plan.highlighted ? `2px solid ${accentColor}` : `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)'}`,
              background: plan.highlighted
                ? `linear-gradient(160deg, ${accentColor}12 0%, ${accentColor}06 100%)`
                : isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)',
              position: 'relative', display: 'flex', flexDirection: 'column',
              boxShadow: plan.highlighted ? `0 8px 40px ${accentColor}20` : isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
              transition: 'transform 0.22s, box-shadow 0.22s',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-6px)'
                el.style.boxShadow = plan.highlighted ? `0 24px 60px ${accentColor}30` : `0 16px 40px rgba(0,0,0,0.1)`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = plan.highlighted ? `0 8px 40px ${accentColor}20` : isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.04)'
              }}>
              {plan.highlighted && (
                <div style={{
                  position: 'absolute', top: -13, left: '50%',
                  transform: 'translateX(-50%)',
                  background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
                  color: '#fff', fontSize: '0.7rem', fontWeight: 800,
                  padding: '5px 16px', borderRadius: 999,
                  letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                  boxShadow: `0 4px 14px ${accentColor}45`,
                }}>
                  ✦ Most Popular
                </div>
              )}

              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: textColor, marginBottom: 6 }}>{plan.name}</div>
                <div style={{ fontSize: '0.82rem', color: `${textColor}50`, marginBottom: 18 }}>{plan.description}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{
                    fontSize: 'clamp(2.2rem, 4.5vw, 3rem)', fontWeight: 900,
                    color: plan.highlighted ? accentColor : textColor, letterSpacing: '-0.04em',
                  }}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span style={{ fontSize: '0.9rem', color: `${textColor}50`, fontWeight: 500 }}>
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <a href="#" style={{
                display: 'block', width: '100%', padding: '13px 0',
                background: plan.highlighted ? `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)` : 'transparent',
                border: plan.highlighted ? 'none' : `1.5px solid ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
                color: plan.highlighted ? '#fff' : textColor,
                borderRadius: 12, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem',
                textAlign: 'center', marginBottom: 28,
                boxShadow: plan.highlighted ? `0 4px 20px ${accentColor}40` : 'none',
                transition: 'opacity 0.15s, transform 0.15s', boxSizing: 'border-box',
              }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}>
                {plan.cta}
              </a>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
                {(plan.features as string[]).map((f: string, fi: number) => (
                  <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.875rem', color: `${textColor}75` }}>
                    <span style={{
                      width: 19, height: 19, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                      background: plan.highlighted ? `${accentColor}20` : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                      color: plan.highlighted ? accentColor : textColor,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem', fontWeight: 800,
                    }}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
