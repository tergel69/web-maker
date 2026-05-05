// ============================================================
// OpenBuilder - Top Toolbar with World-Class AI Panel
// ============================================================
import { useState } from 'react'
import { useEditorStore } from '../../store/editorStore'
import { generateWebsite, PROMPT_SUGGESTIONS, AI_MODELS } from '../../lib/aiService'
import { buildZip } from '../../lib/exportEngine'
import { createDefaultLandingPage } from '../../lib/componentLibrary'

type AIProvider = 'openai' | 'groq' | 'gemini' | 'openrouter' | 'ollama' | 'none'

const PROVIDER_INFO: Record<AIProvider, { label: string; color: string; baseURL?: string; models: { id: string; label: string }[] }> = {
  openai:      { label: 'OpenAI',       color: '#10a37f', models: AI_MODELS.openai },
  groq:        { label: 'Groq (Free)',  color: '#f55036', models: AI_MODELS.groq, baseURL: 'https://api.groq.com/openai/v1' },
  gemini:      { label: 'Gemini',       color: '#4285f4', models: AI_MODELS.gemini },
  openrouter:  { label: 'OpenRouter',   color: '#7c3aed', models: AI_MODELS.openrouter, baseURL: 'https://openrouter.ai/api/v1' },
  ollama:      { label: 'Ollama (Local)', color: '#6366f1', models: AI_MODELS.ollama, baseURL: 'http://localhost:11434/v1' },
  none:        { label: 'Smart Templates (No Key)', color: '#22c55e', models: [] },
}

export function TopBar() {
  const { project, updateProjectName, setNodes, getCurrentPage, canUndo, canRedo, undo, redo, isAiGenerating, setAiGenerating, previewMode, setPreviewMode, pushHistory } = useEditorStore()

  const [aiPrompt, setAiPrompt] = useState('')
  const [showAiPanel, setShowAiPanel] = useState(false)
  const [provider, setProvider] = useState<AIProvider>('groq')
  const [apiKey, setApiKey] = useState('')
  const [selectedModel, setSelectedModel] = useState('llama-3.3-70b-versatile')
  const [aiMessage, setAiMessage] = useState('')
  const [isExporting, setIsExporting] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [nameValue, setNameValue] = useState(project?.name || 'My Website')
  const [mode, setMode] = useState<'generate' | 'refine'>('generate')

  const handleGenerate = async () => {
    if (!aiPrompt.trim()) return
    setAiGenerating(true)
    setAiMessage('')
    try {
      const page = getCurrentPage()
      const result = await generateWebsite({
        prompt: aiPrompt,
        currentNodes: mode === 'refine' ? page?.components : undefined,
        apiKey: provider === 'none' ? '' : apiKey,
        model: selectedModel,
        provider: provider === 'none' ? undefined : provider,
        baseURL: PROVIDER_INFO[provider]?.baseURL,
      } as any)
      pushHistory()
      setNodes(result.nodes)
      if (result.message) setAiMessage(result.message)
      setShowAiPanel(false)
      setAiPrompt('')
    } catch (err: any) {
      setAiMessage(`❌ ${err.message}`)
    } finally {
      setAiGenerating(false)
    }
  }

  const handleExport = async () => {
    if (!project) return
    setIsExporting(true)
    try {
      const blob = await buildZip(project)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${(project.name || 'website').toLowerCase().replace(/\s+/g, '-')}-nextjs.zip`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err: any) {
      alert(`Export failed: ${err.message}`)
    } finally {
      setIsExporting(false)
    }
  }

  const undoable = canUndo()
  const redoable = canRedo()

  return (
    <>
      {/* ── Main toolbar ────────────────────────────────────── */}
      <header style={{ height: 56, background: '#020617', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, flexShrink: 0 }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginRight: 4 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 900, color: '#fff', flexShrink: 0 }}>O</div>
          <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.01em' }}>OpenBuilder</span>
        </a>

        <Sep />

        {/* Project name */}
        {editingName ? (
          <input autoFocus value={nameValue} onChange={e => setNameValue(e.target.value)}
            onBlur={() => { updateProjectName(nameValue); setEditingName(false) }}
            onKeyDown={e => { if (e.key === 'Enter') { updateProjectName(nameValue); setEditingName(false) } if (e.key === 'Escape') setEditingName(false) }}
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid #6366f1', borderRadius: 6, color: '#e2e8f0', fontSize: '0.82rem', padding: '4px 10px', outline: 'none', fontFamily: 'inherit', width: 150 }} />
        ) : (
          <button onClick={() => { setNameValue(project?.name || ''); setEditingName(true) }}
            style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '0.82rem', cursor: 'pointer', fontFamily: 'inherit', padding: '4px 8px', borderRadius: 6 }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#e2e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#64748b' }}>
            {project?.name || 'My Website'} ✎
          </button>
        )}

        <Sep />

        {/* Undo / Redo */}
        <IconBtn icon="↩" title="Undo (⌘Z)" disabled={!undoable} onClick={undo} />
        <IconBtn icon="↪" title="Redo (⌘Y)" disabled={!redoable} onClick={redo} />

        <Sep />

        {/* AI Generate Button — the star of the show */}
        <button onClick={() => setShowAiPanel(v => !v)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', background: showAiPanel ? 'rgba(99,102,241,0.28)' : 'rgba(99,102,241,0.14)', border: '1px solid rgba(99,102,241,0.4)', borderRadius: 8, color: '#a5b4fc', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.28)')}
          onMouseLeave={e => (e.currentTarget.style.background = showAiPanel ? 'rgba(99,102,241,0.28)' : 'rgba(99,102,241,0.14)')}>
          <span style={{ fontSize: '0.95rem' }}>✦</span>
          <span>AI Generate</span>
          {isAiGenerating && <Spinner />}
        </button>

        <div style={{ flex: 1 }} />

        {/* Preview mode toggle */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 2, gap: 1 }}>
          {(['desktop', 'tablet', 'mobile'] as const).map(m => (
            <button key={m} onClick={() => setPreviewMode(m)} title={m}
              style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: previewMode === m ? '#6366f1' : 'transparent', color: previewMode === m ? '#fff' : '#475569', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'inherit', transition: 'all 0.15s' }}>
              {m === 'desktop' ? '🖥' : m === 'tablet' ? '📲' : '📱'}
            </button>
          ))}
        </div>

        <Sep />

        {/* Export */}
        <button onClick={handleExport} disabled={isExporting}
          style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 13px', background: 'transparent', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600, cursor: isExporting ? 'wait' : 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = '#e2e8f0' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#94a3b8' }}>
          {isExporting ? '⏳' : '📦'} {isExporting ? 'Exporting…' : 'Export ZIP'}
        </button>

        {/* Preview link */}
        <a href="/preview" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 14px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 8, color: '#fff', fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(99,102,241,0.35)', transition: 'opacity 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
          👁 Preview
        </a>
      </header>

      {/* ── AI Panel ──────────────────────────────────────────── */}
      {showAiPanel && (
        <>
          {/* Backdrop */}
          <div onClick={() => setShowAiPanel(false)} style={{ position: 'fixed', inset: 0, zIndex: 150 }} />

          {/* Panel */}
          <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)', width: 680, maxWidth: 'calc(100vw - 24px)', background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, boxShadow: '0 24px 80px rgba(0,0,0,0.6)', zIndex: 200, overflow: 'hidden' }}>
            {/* Panel header */}
            <div style={{ padding: '20px 20px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#f1f5f9', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '1.1rem' }}>✦</span> AI Page Generator
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: 3 }}>
                  Describe your website — AI generates the full layout instantly
                </div>
              </div>
              <button onClick={() => setShowAiPanel(false)}
                style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            </div>

            <div style={{ padding: '20px' }}>
              {/* Mode toggle */}
              <div style={{ display: 'flex', gap: 4, marginBottom: 16, background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: 3 }}>
                {(['generate', 'refine'] as const).map(m => (
                  <button key={m} onClick={() => setMode(m)}
                    style={{ flex: 1, padding: '7px', borderRadius: 8, border: 'none', background: mode === m ? '#6366f1' : 'transparent', color: mode === m ? '#fff' : '#64748b', fontFamily: 'inherit', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 700, transition: 'all 0.15s' }}>
                    {m === 'generate' ? '✦ Generate New Page' : '✏️ Refine Current Page'}
                  </button>
                ))}
              </div>

              {/* Prompt input */}
              <textarea value={aiPrompt} onChange={e => setAiPrompt(e.target.value)}
                placeholder={mode === 'generate'
                  ? 'Describe your website… e.g. "A dark SaaS landing page for a project management tool called TaskFlow with pricing and testimonials"'
                  : 'Describe your changes… e.g. "Make the hero section darker and more minimal, update the pricing to show 3 tiers"'}
                rows={3} onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerate() }}
                style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0', fontSize: '0.875rem', outline: 'none', fontFamily: 'inherit', resize: 'vertical', lineHeight: 1.6, boxSizing: 'border-box', marginBottom: 12 }}
                onFocus={e => (e.target.style.borderColor = 'rgba(99,102,241,0.5)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />

              {/* Quick prompts */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {PROMPT_SUGGESTIONS.map(s => (
                  <button key={s.label} onClick={() => setAiPrompt(s.prompt)}
                    style={{ padding: '4px 10px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 999, color: '#a5b4fc', fontSize: '0.72rem', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.15s', display: 'flex', alignItems: 'center', gap: 4 }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.22)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(99,102,241,0.1)')}>
                    {s.emoji} {s.label}
                  </button>
                ))}
              </div>

              {/* Provider + Model selection */}
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 14, marginBottom: 12, border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                  🤖 AI Provider
                </div>

                {/* Provider pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                  {(Object.keys(PROVIDER_INFO) as AIProvider[]).map(p => (
                    <button key={p} onClick={() => { setProvider(p); setSelectedModel(PROVIDER_INFO[p].models[0]?.id || '') }}
                      style={{ padding: '5px 12px', borderRadius: 8, border: `1.5px solid ${provider === p ? PROVIDER_INFO[p].color : 'rgba(255,255,255,0.08)'}`, background: provider === p ? `${PROVIDER_INFO[p].color}18` : 'transparent', color: provider === p ? PROVIDER_INFO[p].color : '#64748b', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
                      {PROVIDER_INFO[p].label}
                    </button>
                  ))}
                </div>

                {/* Model selector + API key */}
                {provider !== 'none' && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    {PROVIDER_INFO[provider].models.length > 0 && (
                      <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)}
                        style={{ flex: 1, padding: '7px 10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e2e8f0', fontSize: '0.8rem', outline: 'none', fontFamily: 'inherit', cursor: 'pointer' }}>
                        {PROVIDER_INFO[provider].models.map(m => (
                          <option key={m.id} value={m.id} style={{ background: '#0f172a' }}>{m.label}</option>
                        ))}
                      </select>
                    )}
                    <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)}
                      placeholder={provider === 'ollama' ? 'No key needed (local)' : `${PROVIDER_INFO[provider].label} API Key`}
                      style={{ flex: 1, padding: '7px 10px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#e2e8f0', fontSize: '0.8rem', outline: 'none', fontFamily: 'monospace' }} />
                  </div>
                )}

                {provider === 'groq' && (
                  <div style={{ marginTop: 8, fontSize: '0.7rem', color: '#22c55e' }}>
                    ✓ Groq offers a free tier — get your key at console.groq.com
                  </div>
                )}
                {provider === 'openrouter' && (
                  <div style={{ marginTop: 8, fontSize: '0.7rem', color: '#a5b4fc' }}>
                    ✓ OpenRouter gives access to 100+ models including Claude & Llama — openrouter.ai
                  </div>
                )}
                {provider === 'none' && (
                  <div style={{ marginTop: 4, fontSize: '0.72rem', color: '#22c55e' }}>
                    ✓ No API key needed — uses smart industry-specific templates
                  </div>
                )}
              </div>

              {/* Message */}
              {aiMessage && (
                <div style={{ padding: '10px 14px', background: aiMessage.startsWith('❌') ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)', border: `1px solid ${aiMessage.startsWith('❌') ? 'rgba(239,68,68,0.25)' : 'rgba(99,102,241,0.25)'}`, borderRadius: 10, color: aiMessage.startsWith('❌') ? '#fca5a5' : '#a5b4fc', fontSize: '0.78rem', marginBottom: 12, lineHeight: 1.5 }}>
                  {aiMessage}
                </div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button onClick={() => { pushHistory(); setNodes(createDefaultLandingPage()); setShowAiPanel(false) }}
                  style={{ padding: '9px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#94a3b8', fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500 }}>
                  📄 Template
                </button>
                <div style={{ flex: 1 }} />
                <button onClick={handleGenerate} disabled={isAiGenerating || !aiPrompt.trim()}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 24px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: 10, color: '#fff', fontSize: '0.88rem', cursor: isAiGenerating || !aiPrompt.trim() ? 'not-allowed' : 'pointer', fontFamily: 'inherit', fontWeight: 800, opacity: isAiGenerating || !aiPrompt.trim() ? 0.5 : 1, boxShadow: '0 6px 20px rgba(99,102,241,0.45)', transition: 'opacity 0.15s, transform 0.15s' }}
                  onMouseEnter={e => { if (!isAiGenerating && aiPrompt.trim()) { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' } }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = isAiGenerating || !aiPrompt.trim() ? '0.5' : '1'; e.currentTarget.style.transform = 'translateY(0)' }}>
                  {isAiGenerating ? <><Spinner /> Generating…</> : <><span>✦</span> {mode === 'generate' ? 'Generate Page' : 'Apply Changes'}</>}
                </button>
              </div>
              <div style={{ marginTop: 8, fontSize: '0.68rem', color: '#334155', textAlign: 'right' }}>⌘+Enter to generate</div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

function Sep() {
  return <div style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.07)', margin: '0 2px', flexShrink: 0 }} />
}

function IconBtn({ icon, title, disabled, onClick }: { icon: string; title: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      style={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', borderRadius: 6, color: disabled ? '#2d3a4e' : '#64748b', cursor: disabled ? 'not-allowed' : 'pointer', fontSize: '1rem', transition: 'all 0.15s' }}
      onMouseEnter={e => { if (!disabled) { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#e2e8f0' } }}
      onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = disabled ? '#2d3a4e' : '#64748b' }}>
      {icon}
    </button>
  )
}

function Spinner() {
  return (
    <span style={{ display: 'inline-block', width: 12, height: 12, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
  )
}
