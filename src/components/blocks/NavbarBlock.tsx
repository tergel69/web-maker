import { useState } from 'react'
import type { ComponentNode } from '../../types'

export function NavbarBlock({ node }: { node: ComponentNode }) {
  const {
    brand = 'OpenBuilder',
    tagline = '',
    links = ['Features', 'Pricing', 'Blog'],
    ctaText = 'Get Started',
    ctaHref = '#',
    sticky = true,
    transparent = false,
    bgColor = '#0f172a',
    textColor = '#f8fafc',
    accentColor = '#6366f1',
  } = node.props

  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav style={{
      position: sticky ? 'sticky' : 'relative',
      top: 0, zIndex: 50,
      backgroundColor: transparent ? 'transparent' : bgColor,
      borderBottom: `1px solid ${textColor}10`,
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      ...node.styles,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9, flexShrink: 0,
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, color: '#fff', fontSize: '0.95rem',
            boxShadow: `0 4px 12px ${accentColor}40`,
          }}>
            {(brand as string)[0]}
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: textColor, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
              {brand}
            </div>
            {tagline && (
              <div style={{ fontSize: '0.65rem', color: `${textColor}55`, lineHeight: 1, marginTop: 1 }}>
                {tagline}
              </div>
            )}
          </div>
        </a>

        {/* Desktop nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {(links as string[]).map((link, i) => (
            <a key={i} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
              style={{
                padding: '7px 15px', borderRadius: 8, fontSize: '0.875rem',
                fontWeight: 500, color: `${textColor}80`, textDecoration: 'none',
                transition: 'color 0.15s, background 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = `${textColor}09` }}
              onMouseLeave={e => { e.currentTarget.style.color = `${textColor}80`; e.currentTarget.style.background = 'transparent' }}>
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a href={ctaHref} style={{
            padding: '9px 22px',
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
            color: '#fff', borderRadius: 9, textDecoration: 'none',
            fontSize: '0.875rem', fontWeight: 700,
            boxShadow: `0 4px 16px ${accentColor}40`,
            transition: 'opacity 0.2s, transform 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}>
            {ctaText}
          </a>
        </div>
      </div>
    </nav>
  )
}
