// ============================================================
// OpenBuilder - Recursive Canvas Renderer
// ============================================================
import { useEditorStore } from '../../store/editorStore'
import type { ComponentNode } from '../../types'
import { NavbarBlock } from '../blocks/NavbarBlock'
import { HeroBlock } from '../blocks/HeroBlock'
import { FeaturesBlock } from '../blocks/FeaturesBlock'
import { TestimonialsBlock } from '../blocks/TestimonialsBlock'
import { PricingBlock } from '../blocks/PricingBlock'
import { StatsBlock } from '../blocks/StatsBlock'
import { CTABlock } from '../blocks/CTABlock'
import { FooterBlock } from '../blocks/FooterBlock'
import { ContactFormBlock } from '../blocks/ContactFormBlock'
import { FAQBlock } from '../blocks/FAQBlock'
import { GalleryBlock } from '../blocks/GalleryBlock'
import { TeamBlock } from '../blocks/TeamBlock'
import {
  HeadingBlock, TextBlock, ParagraphBlock, ButtonBlock,
  ImageBlock, DividerBlock, SpacerBlock, BadgeBlock,
  CardBlock, VideoBlock, ContainerBlock, SectionBlock, GridBlock,
} from '../blocks/PrimitiveBlocks'

interface RendererProps {
  node: ComponentNode
  isPreview?: boolean
  depth?: number
}

export function Renderer({ node, isPreview = false, depth = 0 }: RendererProps) {
  const { selectedNodeId, hoveredNodeId, selectNode, hoverNode, deleteNode, duplicateNode } = useEditorStore()

  const isSelected = !isPreview && selectedNodeId === node.id
  const isHovered = !isPreview && hoveredNodeId === node.id

  const handleClick = (e: React.MouseEvent) => {
    if (isPreview) return
    e.stopPropagation()
    selectNode(node.id)
  }

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (isPreview) return
    e.stopPropagation()
    hoverNode(node.id)
  }

  const handleMouseLeave = () => {
    if (isPreview) return
    hoverNode(null)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    deleteNode(node.id)
  }

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation()
    duplicateNode(node.id)
  }

  if (node.hidden) return null

  // Render children recursively
  const renderedChildren = node.children.map((child) => (
    <Renderer key={child.id} node={child} isPreview={isPreview} depth={depth + 1} />
  ))

  // Get the block component
  const blockContent = renderBlock(node, renderedChildren)

  if (isPreview) return <>{blockContent}</>

  // Editor overlay wrapper
  const outlineColor = isSelected ? '#6366f1' : isHovered ? '#a5b4fc' : 'transparent'
  const showOverlay = isSelected || isHovered

  return (
    <div
      data-node-id={node.id}
      data-node-type={node.type}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        outline: `2px solid ${outlineColor}`,
        outlineOffset: isSelected ? 2 : 0,
        transition: 'outline-color 0.15s',
        zIndex: isSelected ? 1 : 'auto',
      }}
    >
      {blockContent}

      {/* Selection overlay / toolbar */}
      {showOverlay && (
        <>
          {/* Label badge */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              background: isSelected ? '#6366f1' : '#a5b4fc',
              color: '#ffffff',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '0 0 6px 0',
              pointerEvents: 'none',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              zIndex: 10,
            }}
          >
            {node.label || node.type}
          </div>

          {/* Action toolbar (only when selected) */}
          {isSelected && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                display: 'flex',
                gap: 4,
                padding: 4,
                zIndex: 20,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleDuplicate}
                title="Duplicate"
                style={{
                  width: 28, height: 28,
                  background: '#6366f1',
                  border: 'none',
                  borderRadius: 6,
                  color: '#fff',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'monospace',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#4f46e5')}
                onMouseLeave={e => (e.currentTarget.style.background = '#6366f1')}
              >
                ⎘
              </button>
              <button
                onClick={handleDelete}
                title="Delete"
                style={{
                  width: 28, height: 28,
                  background: '#ef4444',
                  border: 'none',
                  borderRadius: 6,
                  color: '#fff',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#dc2626')}
                onMouseLeave={e => (e.currentTarget.style.background = '#ef4444')}
              >
                ✕
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

// ── Block switcher ─────────────────────────────────────────
function renderBlock(node: ComponentNode, children: React.ReactNode) {
  switch (node.type) {
    case 'Navbar':       return <NavbarBlock node={node} />
    case 'Hero':         return <HeroBlock node={node} />
    case 'Features':     return <FeaturesBlock node={node} />
    case 'Testimonials': return <TestimonialsBlock node={node} />
    case 'Pricing':      return <PricingBlock node={node} />
    case 'Stats':        return <StatsBlock node={node} />
    case 'CTA':          return <CTABlock node={node} />
    case 'Footer':       return <FooterBlock node={node} />
    case 'ContactForm':  return <ContactFormBlock node={node} />
    case 'FAQ':          return <FAQBlock node={node} />
    case 'Gallery':      return <GalleryBlock node={node} />
    case 'Team':         return <TeamBlock node={node} />
    case 'Heading':      return <HeadingBlock node={node} />
    case 'Text':         return <TextBlock node={node} />
    case 'Paragraph':    return <ParagraphBlock node={node} />
    case 'Button':       return <ButtonBlock node={node} />
    case 'Image':        return <ImageBlock node={node} />
    case 'Divider':      return <DividerBlock node={node} />
    case 'Spacer':       return <SpacerBlock node={node} />
    case 'Badge':        return <BadgeBlock node={node} />
    case 'Card':         return <CardBlock node={node} />
    case 'Video':        return <VideoBlock node={node} />
    case 'Container':    return <ContainerBlock node={node}>{children}</ContainerBlock>
    case 'Section':      return <SectionBlock node={node}>{children}</SectionBlock>
    case 'Grid':         return <GridBlock node={node}>{children}</GridBlock>
    default:
      return (
        <div style={{ padding: 20, border: '2px dashed #e2e8f0', borderRadius: 8, background: '#f8fafc', ...node.styles }} className={node.classes || ''}>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8', textAlign: 'center' }}>
            Unknown block: <strong>{node.type}</strong>
          </div>
          {children}
        </div>
      )
  }
}

// ── Canvas: renders the full page ─────────────────────────
export function Canvas({ isPreview = false }: { isPreview?: boolean }) {
  const { getCurrentPage, selectNode, previewMode } = useEditorStore()
  const page = getCurrentPage()

  const widths: Record<string, string> = {
    desktop: '100%',
    tablet: '768px',
    mobile: '390px',
  }

  if (!page) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>📄</div>
          <p>No page selected</p>
        </div>
      </div>
    )
  }

  const canvasWidth = isPreview ? '100%' : widths[previewMode]

  return (
    <div
      style={{
        width: canvasWidth,
        maxWidth: isPreview ? '100%' : canvasWidth,
        margin: '0 auto',
        minHeight: '100vh',
        background: '#ffffff',
        transition: 'max-width 0.3s ease',
        boxShadow: isPreview ? 'none' : '0 0 0 1px rgba(0,0,0,0.05), 0 20px 60px rgba(0,0,0,0.1)',
      }}
      onClick={isPreview ? undefined : () => selectNode(null)}
    >
      {page.components.length === 0 ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80vh',
            gap: 16,
            color: '#94a3b8',
          }}
        >
          <div style={{ fontSize: '4rem' }}>🎨</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#475569' }}>Start building your page</h3>
          <p style={{ maxWidth: 320, textAlign: 'center', lineHeight: 1.6, fontSize: '0.9rem' }}>
            Use the AI prompt above to generate a page, or drag components from the left sidebar.
          </p>
        </div>
      ) : (
        page.components.map((node) => (
          <Renderer key={node.id} node={node} isPreview={isPreview} />
        ))
      )}
    </div>
  )
}
