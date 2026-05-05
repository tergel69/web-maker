// ============================================================
// OpenBuilder - Editor Canvas with Drag & Drop
// ============================================================
import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useEditorStore } from '../../store/editorStore'
import { Renderer } from './Renderer'
import { createDefaultLandingPage } from '../../lib/componentLibrary'
import type { ComponentNode } from '../../types'

interface SortableNodeProps {
  node: ComponentNode
  children: React.ReactNode
}

function SortableNode({ node, children }: SortableNodeProps) {
  const { selectedNodeId, selectNode, hoverNode, hoveredNodeId, deleteNode, duplicateNode } = useEditorStore()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const isSelected = selectedNodeId === node.id
  const isHovered = hoveredNodeId === node.id

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        position: 'relative',
        outline: `2px solid ${isSelected ? '#6366f1' : isHovered ? '#a5b4fc' : 'transparent'}`,
        outlineOffset: isSelected ? 2 : 0,
        transition: `outline-color 0.15s, ${style.transition || ''}`,
        zIndex: isSelected ? 1 : 'auto',
      }}
      onClick={(e) => { e.stopPropagation(); selectNode(node.id) }}
      onMouseEnter={(e) => { e.stopPropagation(); hoverNode(node.id) }}
      onMouseLeave={() => hoverNode(null)}
    >
      {children}

      {/* Drag handle */}
      {(isSelected || isHovered) && (
        <div
          {...listeners}
          {...attributes}
          title="Drag to reorder"
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            background: isSelected ? '#6366f1' : '#a5b4fc',
            color: '#fff',
            fontSize: '0.6rem',
            padding: '2px 12px',
            borderRadius: '0 0 6px 6px',
            cursor: 'grab',
            zIndex: 15,
            userSelect: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            letterSpacing: '0.05em',
          }}
        >
          ⣿ {node.label || node.type}
        </div>
      )}

      {/* Selected label + actions */}
      {(isSelected || isHovered) && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0,
              background: isSelected ? '#6366f1' : '#a5b4fc',
              color: '#fff',
              fontSize: '0.6rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '0 0 6px 0',
              pointerEvents: 'none',
              zIndex: 10,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            {node.label || node.type}
          </div>

          {isSelected && (
            <div
              style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: 4, padding: 4, zIndex: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => duplicateNode(node.id)} title="Duplicate"
                style={{ width: 28, height: 28, background: '#6366f1', border: 'none', borderRadius: 6, color: '#fff', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ⎘
              </button>
              <button onClick={() => deleteNode(node.id)} title="Delete"
                style={{ width: 28, height: 28, background: '#ef4444', border: 'none', borderRadius: 6, color: '#fff', fontSize: '0.7rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ✕
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

// ── Canvas with sortable drag-and-drop ─────────────────────
export function EditorCanvasWithDnD() {
  const {
    getCurrentPage,
    reorderNodes,
    selectNode,
    previewMode,
    setIsDragging,
    isDragging,
  } = useEditorStore()

  const page = getCurrentPage()
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
    setIsDragging(true)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)
    setIsDragging(false)

    if (!over || active.id === over.id || !page) return

    const oldIndex = page.components.findIndex(n => n.id === active.id)
    const newIndex = page.components.findIndex(n => n.id === over.id)

    if (oldIndex !== -1 && newIndex !== -1) {
      reorderNodes(null, oldIndex, newIndex)
    }
  }

  const widths: Record<string, string> = {
    desktop: '100%',
    tablet: '768px',
    mobile: '390px',
  }

  const activeNode = activeId && page
    ? page.components.find(n => n.id === activeId)
    : null

  if (!page) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e293b', color: '#475569' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>📄</div>
          <p>No page selected</p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      flex: 1,
      overflow: 'auto',
      background: '#1e293b',
      backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(99,102,241,0.15) 1px, transparent 0)',
      backgroundSize: '24px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 24px 80px',
    }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div
          style={{
            width: widths[previewMode],
            maxWidth: '100%',
            minHeight: '100vh',
            background: '#ffffff',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 20px 80px rgba(0,0,0,0.3)',
            borderRadius: previewMode !== 'desktop' ? 20 : 4,
            overflow: 'hidden',
            transition: 'width 0.3s ease',
          }}
          onClick={() => selectNode(null)}
        >
          {page.components.length === 0 ? (
            <EmptyCanvas />
          ) : (
            <SortableContext
              items={page.components.map(n => n.id)}
              strategy={verticalListSortingStrategy}
            >
              <SortablePageRenderer nodes={page.components} />
            </SortableContext>
          )}
        </div>

        <DragOverlay>
          {activeNode && (
            <div style={{
              background: 'rgba(99,102,241,0.15)',
              border: '2px dashed #6366f1',
              borderRadius: 8,
              padding: 20,
              color: '#a5b4fc',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backdropFilter: 'blur(10px)',
            }}>
              ⣿ {activeNode.label || activeNode.type}
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  )
}

// ── Sortable page renderer (top-level nodes only for DnD) ──
function SortablePageRenderer({ nodes }: { nodes: ComponentNode[] }) {
  const { renderBlock } = useSortableRenderer()
  return (
    <>
      {nodes.map(node => (
        <SortableNode key={node.id} node={node}>
          {renderBlock(node)}
        </SortableNode>
      ))}
    </>
  )
}

// ── Hook that exposes block renderer ──────────────────────
function useSortableRenderer() {
  const renderBlock = (node: ComponentNode) => {
    return <Renderer node={node} isPreview={true} />
  }
  return { renderBlock }
}

// ── Empty canvas state ────────────────────────────────────
function EmptyCanvas() {
  const { setNodes } = useEditorStore()

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 24,
      padding: 40,
    }}>
      <div style={{ fontSize: '5rem' }}>🎨</div>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>
          Start Building Your Page
        </h2>
        <p style={{ color: '#64748b', lineHeight: 1.6, maxWidth: 380, margin: '0 auto 24px' }}>
          Use the AI generator above to create a full page from a description, or add individual components from the sidebar.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => setNodes(createDefaultLandingPage())}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 10,
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            fontFamily: 'inherit',
            boxShadow: '0 8px 20px rgba(99,102,241,0.35)',
            transition: 'transform 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
        >
          🚀 Load Default Template
        </button>
      </div>
    </div>
  )
}
