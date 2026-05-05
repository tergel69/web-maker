// ============================================================
// OpenBuilder - Main Editor Application Component
// ============================================================
import { useEffect } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { TopBar } from './TopBar'
import { LeftSidebar } from './LeftSidebar'
import { RightPanel } from './RightPanel'
import { EditorCanvasWithDnD } from './EditorCanvas'

export function EditorApp() {
  const { project, pushHistory } = useEditorStore()

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey
      if (meta && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        useEditorStore.getState().undo()
      }
      if (meta && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault()
        useEditorStore.getState().redo()
      }
      if (e.key === 'Escape') {
        useEditorStore.getState().selectNode(null)
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const target = e.target as HTMLElement
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') return
        const { selectedNodeId, deleteNode } = useEditorStore.getState()
        if (selectedNodeId) {
          e.preventDefault()
          deleteNode(selectedNodeId)
        }
      }
      if (meta && e.key === 'd') {
        e.preventDefault()
        const { selectedNodeId, duplicateNode } = useEditorStore.getState()
        if (selectedNodeId) duplicateNode(selectedNodeId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div
      id="app"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        background: '#020617',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Top toolbar */}
      <div style={{ position: 'relative', zIndex: 100 }}>
        <TopBar />
      </div>

      {/* Main editor layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left sidebar */}
        <LeftSidebar />

        {/* Canvas area */}
        <EditorCanvasWithDnD />

        {/* Right panel */}
        <RightPanel />
      </div>

      {/* Status bar */}
      <StatusBar />
    </div>
  )
}

function StatusBar() {
  const { project, getCurrentPage, selectedNodeId, getSelectedNode, zoom, previewMode } = useEditorStore()
  const page = getCurrentPage()
  const selectedNode = getSelectedNode()

  return (
    <div style={{
      height: 26,
      background: '#020617',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 20,
      flexShrink: 0,
    }}>
      {/* Left info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
          <span style={{ fontSize: '0.65rem', color: '#334155', fontWeight: 600 }}>OpenBuilder v1.0</span>
        </div>
        {page && (
          <span style={{ fontSize: '0.65rem', color: '#334155' }}>
            📄 {page.name} · {page.components.length} blocks
          </span>
        )}
      </div>

      <div style={{ flex: 1 }} />

      {/* Right info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {selectedNode && (
          <span style={{ fontSize: '0.65rem', color: '#475569' }}>
            Selected: <span style={{ color: '#a5b4fc', fontWeight: 600 }}>{selectedNode.label || selectedNode.type}</span>
          </span>
        )}
        <span style={{ fontSize: '0.65rem', color: '#334155' }}>
          {previewMode === 'desktop' ? '🖥️' : previewMode === 'tablet' ? '📲' : '📱'} {previewMode}
        </span>
        <span style={{ fontSize: '0.65rem', color: '#334155' }}>
          ⌘Z undo · ⌘D duplicate · Del delete
        </span>
      </div>
    </div>
  )
}
