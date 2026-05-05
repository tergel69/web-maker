import type { ComponentNode } from '../../types'

interface Props { node: ComponentNode }

export function HeadingBlock({ node }: Props) {
  const { text = 'Your Heading Here', level = 'h2', align = 'left', gradient = false, accentColor = '#6366f1' } = node.props
  const sizes: Record<string, string> = {
    h1: 'clamp(2.5rem, 6vw, 4rem)', h2: 'clamp(1.75rem, 4vw, 2.75rem)',
    h3: 'clamp(1.25rem, 3vw, 1.75rem)', h4: '1.25rem', h5: '1.1rem', h6: '1rem',
  }
  const Tag = level as keyof JSX.IntrinsicElements
  const gradientStyle = gradient ? {
    background: `linear-gradient(135deg, currentColor 40%, ${accentColor} 100%)`,
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
  } : {}
  return (
    <Tag style={{ fontSize: sizes[level] || '2rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.02em', textAlign: align as any, padding: '8px 16px', margin: 0, ...gradientStyle, ...node.styles }}>
      {text}
    </Tag>
  )
}

export function TextBlock({ node }: Props) {
  const { text = 'Add your text here.' } = node.props
  return (
    <p style={{ fontSize: '1rem', lineHeight: 1.7, color: '#475569', padding: '6px 16px', margin: 0, ...node.styles }}>
      {text}
    </p>
  )
}

export function ParagraphBlock({ node }: Props) {
  const { text = 'This is a paragraph. Click to edit.' } = node.props
  return (
    <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#64748b', padding: '8px 16px', margin: 0, ...node.styles }}>
      {text}
    </p>
  )
}

export function ButtonBlock({ node }: Props) {
  const { text = 'Click Me', href = '#', variant = 'primary', size = 'md', accentColor = '#6366f1' } = node.props
  const sizes: Record<string, string> = { sm: '8px 20px', md: '12px 28px', lg: '16px 40px' }
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`, color: '#fff', border: 'none', boxShadow: `0 4px 15px ${accentColor}40` },
    secondary: { background: 'transparent', color: accentColor, border: `2px solid ${accentColor}` },
    ghost: { background: 'transparent', color: '#64748b', border: '2px solid #e2e8f0' },
    danger: { background: '#ef4444', color: '#fff', border: 'none', boxShadow: '0 4px 15px rgba(239,68,68,0.4)' },
    outline: { background: 'transparent', color: '#0f172a', border: '2px solid #0f172a' },
  }
  return (
    <div style={{ padding: '8px 16px' }}>
      <a href={href} style={{ display: 'inline-block', padding: sizes[size] || sizes.md, borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', transition: 'opacity 0.2s, transform 0.15s', fontFamily: 'inherit', ...(variantStyles[variant] || variantStyles.primary), ...node.styles }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}>
        {text}
      </a>
    </div>
  )
}

export function ImageBlock({ node }: Props) {
  const { src = '', alt = 'Image', objectFit = 'cover', borderRadius = '12px', caption = '' } = node.props
  return (
    <div style={{ padding: '8px 16px' }}>
      <figure style={{ margin: 0 }}>
        <img src={src || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80'} alt={alt}
          style={{ width: '100%', borderRadius, objectFit, display: 'block', ...node.styles }} />
        {caption && <figcaption style={{ textAlign: 'center', fontSize: '0.8rem', color: '#94a3b8', marginTop: 8 }}>{caption}</figcaption>}
      </figure>
    </div>
  )
}

export function DividerBlock({ node }: Props) {
  const { thickness = '1px', color = '#e2e8f0', style: divStyle = 'solid', margin = '32px' } = node.props
  return <hr style={{ border: 'none', borderTop: `${thickness} ${divStyle} ${color}`, margin: `${margin} 16px`, width: 'calc(100% - 32px)', ...node.styles }} />
}

export function SpacerBlock({ node }: Props) {
  const { height = '48px' } = node.props
  return <div style={{ height, width: '100%', display: 'block', ...node.styles }} />
}

export function BadgeBlock({ node }: Props) {
  const { text = 'New', variant = 'primary', accentColor = '#6366f1' } = node.props
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { background: `${accentColor}18`, color: accentColor, border: `1px solid ${accentColor}35` },
    success: { background: '#dcfce7', color: '#16a34a', border: '1px solid #bbf7d0' },
    warning: { background: '#fef3c7', color: '#d97706', border: '1px solid #fde68a' },
    danger: { background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' },
    ghost: { background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0' },
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.04em', margin: '4px 16px', ...(variantStyles[variant] || variantStyles.primary), ...node.styles }}>
      {text}
    </span>
  )
}

export function CardBlock({ node }: Props) {
  const { title = 'Card Title', description = 'Card description goes here.', image = '', ctaText = '', ctaHref = '#', accentColor = '#6366f1' } = node.props
  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 20px rgba(0,0,0,0.07)', border: '1px solid #f1f5f9', transition: 'transform 0.2s, box-shadow 0.2s', margin: '8px 16px', ...node.styles }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 20px rgba(0,0,0,0.07)' }}>
      {image && <img src={image} alt={title} style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />}
      <div style={{ padding: 24 }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 8, color: '#0f172a' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.65, marginBottom: ctaText ? 16 : 0 }}>{description}</p>
        {ctaText && (
          <a href={ctaHref} style={{ fontSize: '0.85rem', color: accentColor, textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
            onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
            onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}>
            {ctaText} →
          </a>
        )}
      </div>
    </div>
  )
}

export function VideoBlock({ node }: Props) {
  const { src = '', type = 'youtube', aspectRatio = '16/9', autoplay = false } = node.props
  const embedUrl = src.includes('youtu.be')
    ? src.replace('youtu.be/', 'youtube.com/embed/')
    : src.includes('youtube.com/watch')
    ? src.replace('watch?v=', 'embed/')
    : src
  return (
    <div style={{ margin: '8px 16px' }}>
      <div style={{ width: '100%', aspectRatio, borderRadius: 16, overflow: 'hidden', background: '#000', ...node.styles }}>
        {(type === 'youtube' || src.includes('youtube') || src.includes('youtu.be')) ? (
          <iframe src={embedUrl + (autoplay ? '?autoplay=1' : '')} style={{ width: '100%', height: '100%', border: 'none' }} allowFullScreen title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
        ) : (
          <video src={src} controls autoPlay={autoplay} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </div>
    </div>
  )
}

export function ContainerBlock({ node, children }: Props & { children?: React.ReactNode }) {
  const { maxWidth = '1200px', centered = true, padding = '40px 20px' } = node.props
  return (
    <div style={{ maxWidth, margin: centered ? '0 auto' : undefined, padding, ...node.styles }}>
      {children}
    </div>
  )
}

export function SectionBlock({ node, children }: Props & { children?: React.ReactNode }) {
  const { padding = '80px 24px', bgColor = 'transparent' } = node.props
  return (
    <section style={{ padding, backgroundColor: bgColor, ...node.styles }}>
      {children}
    </section>
  )
}

export function GridBlock({ node, children }: Props & { children?: React.ReactNode }) {
  const { columns = 3, gap = '24px', minWidth = '200px' } = node.props
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}, 1fr))`, gap, padding: '8px 16px', ...node.styles }}>
      {children}
    </div>
  )
}
