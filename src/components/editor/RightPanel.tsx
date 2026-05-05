// ============================================================
// OpenBuilder - Right Properties Panel
// ============================================================
import { useState } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { COMPONENT_META } from '../../lib/componentLibrary'
import type { ComponentNode } from '../../types'

export function RightPanel() {
  const { getSelectedNode, rightPanelTab, setRightPanelTab } = useEditorStore()
  const node = getSelectedNode()

  if (!node) {
    return (
      <aside style={{ width: 272, flexShrink: 0, background: '#0a1628', borderLeft: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, color: '#334155', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', opacity: 0.5 }}>🎯</div>
        <p style={{ fontSize: '0.82rem', lineHeight: 1.65, color: '#334155' }}>Click any component on the canvas to edit its properties</p>
      </aside>
    )
  }

  const meta = COMPONENT_META[node.type]

  return (
    <aside style={{ width: 272, flexShrink: 0, background: '#0a1628', borderLeft: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '1.1rem' }}>{meta?.icon || '□'}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0', lineHeight: 1.2 }}>{meta?.label || node.type}</div>
          <div style={{ fontSize: '0.62rem', color: '#334155', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.id}</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {(['style', 'props', 'advanced'] as const).map(tab => (
          <button key={tab} onClick={() => setRightPanelTab(tab)}
            style={{ flex: 1, padding: '9px 4px', background: 'none', border: 'none', borderBottom: rightPanelTab === tab ? '2px solid #6366f1' : '2px solid transparent', color: rightPanelTab === tab ? '#a5b4fc' : '#475569', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'inherit', transition: 'color 0.15s' }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {rightPanelTab === 'style' && <StylePanel node={node} />}
        {rightPanelTab === 'props' && <PropsPanel node={node} />}
        {rightPanelTab === 'advanced' && <AdvancedPanel node={node} />}
      </div>
    </aside>
  )
}

// ── Style Panel ────────────────────────────────────────────
function StylePanel({ node }: { node: ComponentNode }) {
  const { updateNodeStyles, updateNodeProps } = useEditorStore()

  return (
    <div style={{ padding: '12px 0' }}>
      {/* Colors — smart per block type */}
      {['bgColor', 'textColor', 'accentColor'].some(k => k in (node.props || {})) && (
        <Group label="Colors">
          {node.props.bgColor !== undefined && (
            <ColorRow label="Background" value={node.props.bgColor || '#ffffff'}
              onChange={v => updateNodeProps(node.id, { bgColor: v })} />
          )}
          {node.props.textColor !== undefined && (
            <ColorRow label="Text" value={node.props.textColor || '#0f172a'}
              onChange={v => updateNodeProps(node.id, { textColor: v })} />
          )}
          {node.props.accentColor !== undefined && (
            <ColorRow label="Accent" value={node.props.accentColor || '#6366f1'}
              onChange={v => updateNodeProps(node.id, { accentColor: v })} />
          )}
        </Group>
      )}

      {/* CSS overrides */}
      <Group label="CSS Overrides">
        <StyleField label="Padding" cssKey="padding" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 48px 24px" />
        <StyleField label="Margin" cssKey="margin" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 0 auto" />
        <StyleField label="Border Radius" cssKey="borderRadius" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 12px" />
        <StyleField label="Border" cssKey="border" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 1px solid #e2e8f0" />
        <StyleField label="Box Shadow" cssKey="boxShadow" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 0 4px 20px rgba(0,0,0,0.1)" />
        <StyleField label="Min Height" cssKey="minHeight" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 500px" />
        <StyleField label="Max Width" cssKey="maxWidth" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 1200px" />
      </Group>

      {/* Layout */}
      <Group label="Layout">
        <SelectField label="Display" cssKey="display" node={node} updateNodeStyles={updateNodeStyles}
          options={['', 'block', 'flex', 'grid', 'inline', 'inline-block', 'none']} />
        <SelectField label="Flex Dir" cssKey="flexDirection" node={node} updateNodeStyles={updateNodeStyles}
          options={['', 'row', 'column', 'row-reverse', 'column-reverse']} />
        <SelectField label="Align" cssKey="alignItems" node={node} updateNodeStyles={updateNodeStyles}
          options={['', 'flex-start', 'center', 'flex-end', 'stretch']} />
        <SelectField label="Justify" cssKey="justifyContent" node={node} updateNodeStyles={updateNodeStyles}
          options={['', 'flex-start', 'center', 'flex-end', 'space-between', 'space-around']} />
      </Group>

      {/* Typography */}
      <Group label="Typography">
        <StyleField label="Font Size" cssKey="fontSize" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 1.5rem" />
        <StyleField label="Font Weight" cssKey="fontWeight" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 700" />
        <SelectField label="Text Align" cssKey="textAlign" node={node} updateNodeStyles={updateNodeStyles}
          options={['', 'left', 'center', 'right', 'justify']} />
        <StyleField label="Line Height" cssKey="lineHeight" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. 1.7" />
        <StyleField label="Letter Spacing" cssKey="letterSpacing" node={node} updateNodeStyles={updateNodeStyles} placeholder="e.g. -0.02em" />
      </Group>
    </div>
  )
}

// ── Props Panel ────────────────────────────────────────────
function PropsPanel({ node }: { node: ComponentNode }) {
  const { updateNodeProps } = useEditorStore()

  // Render editable prop fields based on node type
  const renderPropFields = () => {
    const p = node.props
    const fields: React.ReactNode[] = []

    // Text fields
    const textProps = ['headline', 'subheadline', 'brand', 'tagline', 'ctaText', 'secondaryCtaText', 'submitText', 'badge', 'copyright']
    textProps.forEach(key => {
      if (key in p) {
        fields.push(
          <PropField key={key} label={key} value={p[key] || ''} multiline={key === 'subheadline'}
            onChange={v => updateNodeProps(node.id, { [key]: v })} />
        )
      }
    })

    // URL fields
    const urlProps = ['ctaHref', 'secondaryCtaHref', 'imageUrl']
    urlProps.forEach(key => {
      if (key in p) {
        fields.push(
          <PropField key={key} label={key} value={p[key] || ''} placeholder="https://"
            onChange={v => updateNodeProps(node.id, { [key]: v })} />
        )
      }
    })

    // Number / select fields
    if ('columns' in p) {
      fields.push(
        <div key="columns" style={{ padding: '6px 14px' }}>
          <div style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Columns</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[2, 3, 4].map(n => (
              <button key={n} onClick={() => updateNodeProps(node.id, { columns: n })}
                style={{ flex: 1, padding: '5px', background: p.columns === n ? '#6366f1' : 'rgba(255,255,255,0.05)', border: `1px solid ${p.columns === n ? '#6366f1' : 'rgba(255,255,255,0.08)'}`, borderRadius: 6, color: p.columns === n ? '#fff' : '#64748b', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', fontWeight: 600 }}>
                {n}
              </button>
            ))}
          </div>
        </div>
      )
    }

    if ('layout' in p && node.type === 'Hero') {
      fields.push(
        <div key="layout" style={{ padding: '6px 14px' }}>
          <div style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Layout</div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['centered', 'split', 'minimal'].map(l => (
              <button key={l} onClick={() => updateNodeProps(node.id, { layout: l })}
                style={{ flex: 1, padding: '5px 4px', background: p.layout === l ? '#6366f1' : 'rgba(255,255,255,0.05)', border: `1px solid ${p.layout === l ? '#6366f1' : 'rgba(255,255,255,0.08)'}`, borderRadius: 6, color: p.layout === l ? '#fff' : '#64748b', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.7rem', fontWeight: 600 }}>
                {l}
              </button>
            ))}
          </div>
        </div>
      )
    }

    // Boolean toggles
    if ('sticky' in p) {
      fields.push(
        <ToggleProp key="sticky" label="Sticky Navbar" value={!!p.sticky}
          onChange={v => updateNodeProps(node.id, { sticky: v })} />
      )
    }

    if (fields.length === 0) {
      return (
        <div style={{ padding: '24px 14px', color: '#334155', fontSize: '0.8rem', textAlign: 'center' }}>
          No editable props for this block type.<br />
          <span style={{ color: '#475569', fontSize: '0.75rem' }}>Use the Style tab to customize appearance.</span>
        </div>
      )
    }

    return fields
  }

  return <div style={{ padding: '8px 0' }}>{renderPropFields()}</div>
}

// ── Advanced Panel ─────────────────────────────────────────
function AdvancedPanel({ node }: { node: ComponentNode }) {
  const { updateNode, updateNodeClasses, deleteNode, duplicateNode } = useEditorStore()
  const [classInput, setClassInput] = useState(node.classes || '')

  return (
    <div style={{ padding: '12px 0' }}>
      <Group label="CSS Classes">
        <div style={{ padding: '0 14px 8px' }}>
          <input value={classInput} onChange={e => setClassInput(e.target.value)}
            onBlur={() => updateNodeClasses(node.id, classInput)}
            placeholder="e.g. shadow-lg rounded-xl"
            style={{ width: '100%', padding: '8px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, color: '#e2e8f0', fontSize: '0.8rem', outline: 'none', fontFamily: 'monospace', boxSizing: 'border-box' }} />
          <div style={{ fontSize: '0.68rem', color: '#334155', marginTop: 6 }}>Tailwind or custom CSS classes</div>
        </div>
      </Group>

      <Group label="Visibility">
        <ToggleProp label="Hidden" value={!!node.hidden} onChange={v => updateNode(node.id, { hidden: v })} />
        <ToggleProp label="Locked" value={!!node.locked} onChange={v => updateNode(node.id, { locked: v })} />
      </Group>

      <Group label="Node ID">
        <div style={{ padding: '0 14px 4px', fontFamily: 'monospace', fontSize: '0.72rem', color: '#475569', wordBreak: 'break-all' }}>{node.id}</div>
      </Group>

      <Group label="Actions">
        <div style={{ padding: '0 14px 8px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button onClick={() => duplicateNode(node.id)}
            style={{ width: '100%', padding: '8px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, color: '#a5b4fc', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', fontWeight: 600, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.2)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.1)')}>
            ⎘ Duplicate Block
          </button>
          <button onClick={() => deleteNode(node.id)}
            style={{ width: '100%', padding: '8px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#fca5a5', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', fontWeight: 600, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.18)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}>
            ✕ Delete Block
          </button>
        </div>
      </Group>
    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────
function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ padding: '8px 14px 4px', fontSize: '0.65rem', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
      {children}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.04)', margin: '8px 0 0' }} />
    </div>
  )
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 14px' }}>
      <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <input type="color" value={value.startsWith('#') ? value : '#6366f1'} onChange={e => onChange(e.target.value)}
          style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(255,255,255,0.1)', background: 'none', cursor: 'pointer', padding: 1 }} />
        <input type="text" value={value} onChange={e => onChange(e.target.value)}
          style={{ width: 76, padding: '3px 6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 6, color: '#94a3b8', fontSize: '0.72rem', outline: 'none', fontFamily: 'monospace' }} />
      </div>
    </div>
  )
}

function StyleField({ label, cssKey, node, updateNodeStyles, placeholder }: { label: string; cssKey: string; node: ComponentNode; updateNodeStyles: (id: string, s: Record<string, string>) => void; placeholder?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 14px' }}>
      <span style={{ fontSize: '0.72rem', color: '#64748b', width: 76, flexShrink: 0 }}>{label}</span>
      <input type="text" defaultValue={(node.styles as any)[cssKey] || ''} placeholder={placeholder}
        onBlur={e => updateNodeStyles(node.id, { [cssKey]: e.target.value })}
        style={{ flex: 1, padding: '4px 8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 6, color: '#94a3b8', fontSize: '0.75rem', outline: 'none', fontFamily: 'monospace' }}
        onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')}
        onBlurCapture={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')} />
    </div>
  )
}

function SelectField({ label, cssKey, node, updateNodeStyles, options }: { label: string; cssKey: string; node: ComponentNode; updateNodeStyles: (id: string, s: Record<string, string>) => void; options: string[] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 14px' }}>
      <span style={{ fontSize: '0.72rem', color: '#64748b', width: 76, flexShrink: 0 }}>{label}</span>
      <select defaultValue={(node.styles as any)[cssKey] || ''} onChange={e => updateNodeStyles(node.id, { [cssKey]: e.target.value })}
        style={{ flex: 1, padding: '4px 6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 6, color: '#94a3b8', fontSize: '0.75rem', outline: 'none', cursor: 'pointer' }}>
        {options.map(o => <option key={o} value={o} style={{ background: '#0f172a' }}>{o || '— inherit —'}</option>)}
      </select>
    </div>
  )
}

function PropField({ label, value, onChange, placeholder, multiline }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; multiline?: boolean }) {
  const style: React.CSSProperties = { width: '100%', padding: '7px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#e2e8f0', fontSize: '0.8rem', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', resize: 'vertical' }
  return (
    <div style={{ padding: '5px 14px' }}>
      <div style={{ fontSize: '0.68rem', color: '#475569', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
      {multiline
        ? <textarea defaultValue={value} rows={2} placeholder={placeholder} onBlur={e => onChange(e.target.value)} style={style}
            onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')} />
        : <input type="text" defaultValue={value} placeholder={placeholder} onBlur={e => onChange(e.target.value)} style={style}
            onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')}
            onBlurCapture={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')} />
      }
    </div>
  )
}

function ToggleProp({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 14px' }}>
      <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{label}</span>
      <button onClick={() => onChange(!value)}
        style={{ width: 36, height: 20, borderRadius: 999, border: 'none', cursor: 'pointer', background: value ? '#6366f1' : 'rgba(255,255,255,0.1)', position: 'relative', transition: 'background 0.2s', padding: 0 }}>
        <span style={{ position: 'absolute', top: 2, left: value ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
      </button>
    </div>
  )
}
