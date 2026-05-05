// ============================================================
// OpenBuilder - Left Sidebar: Component Library + Layers
// ============================================================
import { useState } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { COMPONENT_CATEGORIES, COMPONENT_META, createNode } from '../../lib/componentLibrary'
import type { ComponentNode, ComponentType } from '../../types'

export function LeftSidebar() {
  const { sidebarTab, setSidebarTab } = useEditorStore()

  return (
    <aside style={{
      width: 260,
      flexShrink: 0,
      background: '#0f172a',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {(['components', 'layers', 'pages'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setSidebarTab(tab)}
            style={{
              flex: 1,
              padding: '12px 4px',
              background: 'none',
              border: 'none',
              borderBottom: sidebarTab === tab ? '2px solid #6366f1' : '2px solid transparent',
              color: sidebarTab === tab ? '#a5b4fc' : '#64748b',
              fontSize: '0.7rem',
              fontWeight: 600,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: 'inherit',
              transition: 'color 0.2s',
            }}
          >
            {tab === 'components' ? '🧱' : tab === 'layers' ? '📋' : '📄'} {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {sidebarTab === 'components' && <ComponentsPanel />}
        {sidebarTab === 'layers' && <LayersPanel />}
        {sidebarTab === 'pages' && <PagesPanel />}
      </div>
    </aside>
  )
}

// ── Components Panel ───────────────────────────────────────
function ComponentsPanel() {
  const { addNode } = useEditorStore()
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string[]>(['blocks', 'layout'])

  const handleAddComponent = (type: ComponentType) => {
    const node = createNode(type)
    addNode(node, null)
  }

  const toggleCategory = (id: string) => {
    setExpanded(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const filteredCategories = COMPONENT_CATEGORIES.map(cat => ({
    ...cat,
    types: cat.types.filter(t => {
      const meta = COMPONENT_META[t]
      return !search || (meta?.label || t).toLowerCase().includes(search.toLowerCase())
    }),
  })).filter(cat => !search || cat.types.length > 0)

  return (
    <div>
      {/* Search */}
      <div style={{ padding: '12px 12px 8px' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#475569', fontSize: '0.8rem' }}>🔍</span>
          <input
            type="text"
            placeholder="Search components..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 10px 8px 30px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 8,
              color: '#e2e8f0',
              fontSize: '0.8rem',
              outline: 'none',
              fontFamily: 'inherit',
              boxSizing: 'border-box',
            }}
          />
        </div>
      </div>

      {/* Categories */}
      {filteredCategories.map(cat => (
        <div key={cat.id}>
          <button
            onClick={() => toggleCategory(cat.id)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: 'inherit',
              textAlign: 'left',
            }}
          >
            <span>{cat.icon} {cat.label}</span>
            <span style={{ transform: expanded.includes(cat.id) ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', fontSize: '0.6rem' }}>▶</span>
          </button>

          {expanded.includes(cat.id) && (
            <div style={{ padding: '0 8px 8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {cat.types.map(type => {
                const meta = COMPONENT_META[type]
                return (
                  <button
                    key={type}
                    onClick={() => handleAddComponent(type)}
                    title={`Add ${meta?.label || type}`}
                    style={{
                      padding: '10px 8px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: 8,
                      color: '#cbd5e1',
                      fontSize: '0.72rem',
                      cursor: 'pointer',
                      textAlign: 'center',
                      fontFamily: 'inherit',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                      transition: 'background 0.15s, border-color 0.15s, color 0.15s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(99,102,241,0.15)'
                      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'
                      e.currentTarget.style.color = '#a5b4fc'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                      e.currentTarget.style.color = '#cbd5e1'
                    }}
                  >
                    <span style={{ fontSize: '1.2rem' }}>{meta?.icon || '□'}</span>
                    <span style={{ fontWeight: 600, fontSize: '0.68rem', lineHeight: 1.2 }}>{meta?.label || type}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Layers Panel ───────────────────────────────────────────
function LayersPanel() {
  const { getCurrentPage, selectedNodeId, selectNode, deleteNode, updateNode } = useEditorStore()
  const page = getCurrentPage()

  if (!page) return (
    <div style={{ padding: 20, color: '#475569', textAlign: 'center', fontSize: '0.85rem' }}>No page selected</div>
  )

  return (
    <div style={{ padding: '8px 0' }}>
      {page.components.length === 0 ? (
        <div style={{ padding: '24px 16px', color: '#475569', textAlign: 'center', fontSize: '0.8rem' }}>
          No components yet. Add some from the Components tab.
        </div>
      ) : (
        page.components.map((node, i) => (
          <LayerItem
            key={node.id}
            node={node}
            depth={0}
            index={i}
            selectedNodeId={selectedNodeId}
            onSelect={selectNode}
            onDelete={deleteNode}
            onToggleHide={(id) => {
              const n = page.components.find(c => c.id === id)
              if (n) updateNode(id, { hidden: !n.hidden })
            }}
          />
        ))
      )}
    </div>
  )
}

function LayerItem({
  node, depth, selectedNodeId, onSelect, onDelete, onToggleHide,
}: {
  node: ComponentNode
  depth: number
  index: number
  selectedNodeId: string | null
  onSelect: (id: string | null) => void
  onDelete: (id: string) => void
  onToggleHide: (id: string) => void
}) {
  const [hovered, setHovered] = useState(false)
  const isSelected = selectedNodeId === node.id
  const meta = COMPONENT_META[node.type]

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: `6px ${12 + depth * 16}px 6px 12px`,
          gap: 8,
          cursor: 'pointer',
          background: isSelected ? 'rgba(99,102,241,0.15)' : hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
          borderLeft: isSelected ? '2px solid #6366f1' : '2px solid transparent',
          transition: 'background 0.15s',
          paddingLeft: 12 + depth * 16,
        }}
        onClick={() => onSelect(node.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span style={{ fontSize: '0.9rem', opacity: node.hidden ? 0.3 : 1 }}>{meta?.icon || '□'}</span>
        <span style={{
          flex: 1,
          fontSize: '0.78rem',
          fontWeight: isSelected ? 600 : 400,
          color: isSelected ? '#a5b4fc' : '#94a3b8',
          opacity: node.hidden ? 0.4 : 1,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {node.label || meta?.label || node.type}
        </span>

        {/* Actions */}
        {(hovered || isSelected) && (
          <div style={{ display: 'flex', gap: 2 }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => onToggleHide(node.id)}
              title={node.hidden ? 'Show' : 'Hide'}
              style={{ width: 20, height: 20, background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace' }}
            >
              {node.hidden ? '👁' : '◉'}
            </button>
            <button
              onClick={() => onDelete(node.id)}
              title="Delete"
              style={{ width: 20, height: 20, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Children */}
      {node.children.map((child, ci) => (
        <LayerItem key={child.id} node={child} depth={depth + 1} index={ci}
          selectedNodeId={selectedNodeId} onSelect={onSelect} onDelete={onDelete} onToggleHide={onToggleHide} />
      ))}
    </div>
  )
}

// ── Pages Panel ────────────────────────────────────────────
function PagesPanel() {
  const { project, currentPageId, setCurrentPage, addPage, deletePage, updatePageName } = useEditorStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')

  if (!project) return null

  return (
    <div style={{ padding: '8px 0' }}>
      {project.pages.map(page => (
        <div
          key={page.id}
          onClick={() => setCurrentPage(page.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 12px',
            cursor: 'pointer',
            background: currentPageId === page.id ? 'rgba(99,102,241,0.15)' : 'transparent',
            borderLeft: currentPageId === page.id ? '2px solid #6366f1' : '2px solid transparent',
          }}
        >
          <span style={{ color: '#64748b', fontSize: '0.85rem' }}>📄</span>
          {editingId === page.id ? (
            <input
              autoFocus
              value={editingName}
              onChange={e => setEditingName(e.target.value)}
              onBlur={() => { updatePageName(page.id, editingName); setEditingId(null) }}
              onKeyDown={e => { if (e.key === 'Enter') { updatePageName(page.id, editingName); setEditingId(null) } if (e.key === 'Escape') setEditingId(null) }}
              onClick={e => e.stopPropagation()}
              style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid #6366f1', borderRadius: 4, color: '#e2e8f0', fontSize: '0.8rem', padding: '2px 6px', outline: 'none', fontFamily: 'inherit' }}
            />
          ) : (
            <span style={{ flex: 1, fontSize: '0.8rem', color: currentPageId === page.id ? '#a5b4fc' : '#94a3b8', fontWeight: currentPageId === page.id ? 600 : 400 }}>{page.name}</span>
          )}
          <div style={{ display: 'flex', gap: 2 }} onClick={e => e.stopPropagation()}>
            <button onClick={() => { setEditingId(page.id); setEditingName(page.name) }}
              style={{ width: 20, height: 20, background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✎</button>
            {project.pages.length > 1 && (
              <button onClick={() => deletePage(page.id)}
                style={{ width: 20, height: 20, background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            )}
          </div>
        </div>
      ))}
      <div style={{ padding: '8px 12px' }}>
        <button onClick={addPage}
          style={{ width: '100%', padding: '8px', background: 'rgba(99,102,241,0.1)', border: '1px dashed rgba(99,102,241,0.3)', borderRadius: 8, color: '#6366f1', fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, transition: 'background 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.2)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.1)')}>
          + Add Page
        </button>
      </div>
    </div>
  )
}
