// ============================================================
// OpenBuilder - Preview App (renders page from stored state)
// ============================================================
import { useEffect, useState } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { Canvas } from './Renderer'

export function PreviewApp() {
  const { getCurrentPage, project } = useEditorStore()
  const page = getCurrentPage()

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: "'Inter', sans-serif" }}>
      {/* Preview toolbar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        height: 44,
        background: 'rgba(2,6,23,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
          <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
            👁 Preview Mode — {page?.name || 'Home'} · {page?.components.length || 0} blocks
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/editor"
            style={{ padding: '6px 14px', background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8, color: '#a5b4fc', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.25)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.15)')}>
            ← Back to Editor
          </a>
        </div>
      </div>

      {/* Page content */}
      <div style={{ paddingTop: 44 }}>
        {page && page.components.length > 0 ? (
          <Canvas isPreview={true} />
        ) : (
          <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, color: '#94a3b8' }}>
            <div style={{ fontSize: '4rem' }}>🎨</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#475569' }}>Nothing to Preview Yet</h2>
            <p style={{ color: '#94a3b8', maxWidth: 360, textAlign: 'center', lineHeight: 1.6 }}>
              Go back to the editor and add some components or use AI to generate a full page.
            </p>
            <a href="/editor"
              style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem', boxShadow: '0 8px 20px rgba(99,102,241,0.35)' }}>
              Open Editor →
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
