import type { ComponentNode } from '../../types'

export function FooterBlock({ node }: { node: ComponentNode }) {
  const {
    brand = 'OpenBuilder',
    tagline = 'The free, open-source AI web builder.',
    columns = [
      { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
      { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
      { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'MIT License'] },
    ],
    social = ['twitter', 'github', 'discord'],
    copyright = `© ${new Date().getFullYear()} OpenBuilder. All rights reserved.`,
    bgColor = '#0f172a',
    textColor = '#94a3b8',
    accentColor = '#6366f1',
  } = node.props

  const socialIcons: Record<string, string> = {
    twitter: '𝕏', github: '⌥', discord: '◈', linkedin: 'in',
    youtube: '▶', instagram: '◉', facebook: 'f', tiktok: '♪',
  }

  return (
    <footer style={{ backgroundColor: bgColor, color: textColor, padding: '64px 24px 32px', ...node.styles }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `240px repeat(${Math.min((columns as any[]).length, 4)}, 1fr)`,
          gap: 48, marginBottom: 56,
        }}>
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 900, color: '#fff', fontSize: '0.9rem',
              }}>
                {(brand as string)[0]}
              </div>
              <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#e2e8f0' }}>{brand}</span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.75, color: textColor, maxWidth: 210, marginBottom: 22 }}>
              {tagline}
            </p>
            {(social as string[]).length > 0 && (
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {(social as string[]).map((s, i) => (
                  <a key={i} href="#" title={s}
                    style={{
                      width: 34, height: 34, borderRadius: 8,
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: textColor, textDecoration: 'none',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.85rem', fontWeight: 700,
                      transition: 'background 0.15s, color 0.15s, border-color 0.15s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = `${accentColor}22`
                      e.currentTarget.style.color = accentColor
                      e.currentTarget.style.borderColor = `${accentColor}30`
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.color = textColor
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    }}>
                    {socialIcons[s.toLowerCase()] || s[0].toUpperCase()}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {(columns as any[]).map((col: any, i: number) => (
            <div key={i}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 700, color: '#e2e8f0',
                textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 18,
              }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                {(col.links as string[]).map((link: string, li: number) => (
                  <li key={li}>
                    <a href="#" style={{
                      fontSize: '0.875rem', color: textColor, textDecoration: 'none',
                      transition: 'color 0.15s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0' }}
                      onMouseLeave={e => { e.currentTarget.style.color = textColor }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 24, display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.25)' }}>{copyright}</div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service'].map((link, i) => (
              <a key={i} href="#" style={{
                fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)',
                textDecoration: 'none', transition: 'color 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = '#64748b' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.25)' }}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
