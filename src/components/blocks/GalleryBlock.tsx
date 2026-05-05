import type { ComponentNode } from '../../types'

export function GalleryBlock({ node }: { node: ComponentNode }) {
  const {
    headline = 'Our Work',
    subheadline = '',
    columns = 3,
    images = [
      { url: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80', alt: 'Project 1', caption: '' },
      { url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', alt: 'Project 2', caption: '' },
      { url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&q=80', alt: 'Project 3', caption: '' },
      { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', alt: 'Project 4', caption: '' },
      { url: 'https://images.unsplash.com/photo-1416339134316-0e91dc9ded92?w=600&q=80', alt: 'Project 5', caption: '' },
      { url: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&q=80', alt: 'Project 6', caption: '' },
    ],
    bgColor = '#f8fafc',
    textColor = '#0f172a',
    accentColor = '#6366f1',
  } = node.props

  const cols = Math.min(Math.max(Number(columns) || 3, 2), 4)
  const isDark = bgColor === '#0f172a' || bgColor === '#020617' || bgColor?.startsWith('#0') || bgColor?.startsWith('#1')

  return (
    <section style={{ backgroundColor: bgColor, color: textColor, padding: '96px 24px', ...node.styles }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {(headline || subheadline) && (
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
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
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
        }}>
          {(images as any[]).map((img: any, i: number) => (
            <div key={i} style={{
              position: 'relative', borderRadius: 16, overflow: 'hidden',
              aspectRatio: '4/3',
              background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
              cursor: 'pointer',
              boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.06)',
              transition: 'transform 0.25s, box-shadow 0.25s',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'scale(1.02)'
                el.style.boxShadow = '0 16px 40px rgba(0,0,0,0.15)'
                const overlay = el.querySelector('.gallery-overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '1'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'scale(1)'
                el.style.boxShadow = isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.06)'
                const overlay = el.querySelector('.gallery-overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '0'
              }}>
              <img
                src={img.url}
                alt={img.alt || `Gallery image ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }}
              />
              {img.caption && (
                <div className="gallery-overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)',
                  display: 'flex', alignItems: 'flex-end', padding: 16,
                  opacity: 0, transition: 'opacity 0.25s',
                }}>
                  <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>
                    {img.caption}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
