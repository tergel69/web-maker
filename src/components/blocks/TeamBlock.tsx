import type { ComponentNode } from '../../types'

export function TeamBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Meet the Team',
    subheadline = 'The passionate people behind the product.',
    items = [
      { name: 'Alex Rivera', role: 'CEO & Co-founder', bio: 'Previously at Google and Stripe. Obsessed with developer experience and beautiful design.', avatar: 'https://i.pravatar.cc/200?img=11', social: { twitter: '#', linkedin: '#' } },
      { name: 'Maya Chen', role: 'CTO & Co-founder', bio: 'Built infrastructure at scale for 100M+ users. Loves distributed systems and fast code.', avatar: 'https://i.pravatar.cc/200?img=47', social: { twitter: '#', github: '#' } },
      { name: 'Jordan Smith', role: 'Head of Design', bio: 'Award-winning designer who believes great UX is invisible. Figma power user.', avatar: 'https://i.pravatar.cc/200?img=52', social: { twitter: '#', linkedin: '#' } },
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
              <p style={{ fontSize: '1.05rem', color: `${textColor}60`, lineHeight: 1.7 }}>
                {subheadline}
              </p>
            )}
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min((items as any[]).length, 4)}, 1fr)`,
          gap: 24,
        }}>
          {(items as any[]).map((member: any, i: number) => (
            <div key={i} style={{
              borderRadius: 20, overflow: 'hidden',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`,
              background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.8)',
              transition: 'transform 0.22s, box-shadow 0.22s',
              cursor: 'default',
            }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-6px)'; el.style.boxShadow = `0 20px 48px ${accentColor}14` }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none' }}>
              {/* Avatar */}
              <div style={{ position: 'relative', overflow: 'hidden', height: 220, background: `linear-gradient(160deg, ${accentColor}15, ${accentColor}06)` }}>
                <img
                  src={member.avatar || `https://i.pravatar.cc/200?img=${i + 15}`}
                  alt={member.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {/* Social links overlay */}
                {member.social && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)',
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
                    padding: 14, gap: 6,
                  }}>
                    {Object.entries(member.social).map(([platform, href]: [string, any]) => (
                      <a key={platform} href={href} title={platform}
                        style={{
                          width: 30, height: 30, borderRadius: 7,
                          background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)',
                          border: '1px solid rgba(255,255,255,0.25)',
                          color: '#fff', textDecoration: 'none',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.72rem', fontWeight: 700,
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = `${accentColor}cc` }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)' }}>
                        {platform === 'twitter' ? '𝕏' : platform === 'github' ? '⌥' : platform === 'linkedin' ? 'in' : platform[0].toUpperCase()}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '20px 22px 22px' }}>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: textColor, marginBottom: 4 }}>
                  {member.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: accentColor, fontWeight: 600, marginBottom: 10, letterSpacing: '0.02em' }}>
                  {member.role}
                </div>
                {member.bio && (
                  <p style={{ fontSize: '0.85rem', color: `${textColor}60`, lineHeight: 1.7, margin: 0 }}>
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
