// ============================================================
// OpenBuilder - Main Hono Application Entry Point
// ============================================================
import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderer } from './renderer'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))

app.use(renderer)

// ── Landing Page ───────────────────────────────────────────
app.get('/', (c) => {
  return c.html(landingPageHTML())
})

// ── Editor ─────────────────────────────────────────────────
app.get('/editor', (c) => {
  return c.html(editorHTML())
})

// ── Preview ────────────────────────────────────────────────
app.get('/preview', (c) => {
  return c.html(previewHTML())
})

// ── API: AI Generate ───────────────────────────────────────
app.post('/api/generate', async (c) => {
  try {
    const body = await c.req.json()
    const { prompt, currentNodes, apiKey, model } = body

    if (!prompt) {
      return c.json({ error: 'prompt is required' }, 400)
    }

    const { generateWebsite } = await import('./lib/aiService')
    const result = await generateWebsite({ prompt, currentNodes, apiKey, model })
    return c.json(result)
  } catch (err: any) {
    return c.json({ error: err.message }, 500)
  }
})

// ── API: Health check ──────────────────────────────────────
app.get('/api/health', (c) => c.json({ status: 'ok', version: '2.0.0', name: 'OpenBuilder' }))

export default app

// ══════════════════════════════════════════════════════════
// HTML Templates
// ══════════════════════════════════════════════════════════

function landingPageHTML(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OpenBuilder — AI-Powered Visual Web Builder</title>
  <meta name="description" content="Build stunning websites with AI. Describe any site, watch it generate instantly. Edit visually, export clean Next.js code. Free & open source." />
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Inter', -apple-system, sans-serif; background: #020617; color: #e2e8f0; -webkit-font-smoothing: antialiased; }
    a { text-decoration: none; color: inherit; }
    img { display: block; max-width: 100%; }

    /* ── NAV ── */
    .nav {
      position: sticky; top: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 5%; height: 64px;
      background: rgba(2,6,23,0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .nav-left { display: flex; align-items: center; gap: 40px; }
    .nav-brand { display: flex; align-items: center; gap: 10px; }
    .nav-logo {
      width: 36px; height: 36px; border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.05rem; font-weight: 900; color: #fff;
      box-shadow: 0 4px 14px rgba(99,102,241,0.4);
    }
    .nav-name { font-size: 1.1rem; font-weight: 800; color: #f1f5f9; letter-spacing: -0.01em; }
    .nav-badge { font-size: 0.65rem; font-weight: 700; color: #22c55e; background: rgba(34,197,94,0.12); border: 1px solid rgba(34,197,94,0.25); padding: 2px 8px; border-radius: 99px; letter-spacing: 0.04em; }
    .nav-links { display: flex; gap: 4px; }
    .nav-links a { font-size: 0.875rem; color: #64748b; font-weight: 500; padding: 6px 13px; border-radius: 8px; transition: color 0.15s, background 0.15s; }
    .nav-links a:hover { color: #e2e8f0; background: rgba(255,255,255,0.07); }
    .nav-cta { display: flex; gap: 10px; align-items: center; }
    .btn-ghost { padding: 7px 16px; border: 1.5px solid rgba(255,255,255,0.1); border-radius: 8px; font-size: 0.85rem; font-weight: 600; color: #64748b; transition: all 0.15s; }
    .btn-ghost:hover { border-color: rgba(255,255,255,0.25); color: #e2e8f0; }
    .btn-primary { padding: 9px 20px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 9px; font-size: 0.85rem; font-weight: 700; color: #fff; box-shadow: 0 4px 14px rgba(99,102,241,0.35); transition: all 0.15s; }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(99,102,241,0.45); }

    /* ── HERO ── */
    .hero {
      min-height: 88vh; display: flex; flex-direction: column; align-items: center;
      justify-content: center; padding: 80px 5% 60px; text-align: center;
      position: relative; overflow: hidden;
    }
    .hero::before {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(ellipse 80% 60% at 50% -5%, rgba(99,102,241,0.28) 0%, transparent 65%);
      pointer-events: none;
    }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 18px; border-radius: 99px;
      background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.3);
      font-size: 0.8rem; font-weight: 600; color: #a5b4fc;
      margin-bottom: 28px; position: relative;
    }
    .hero-badge .dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 10px #22c55e; }
    .hero-title {
      font-size: clamp(3rem, 8vw, 5.5rem); font-weight: 900;
      line-height: 1.04; letter-spacing: -0.04em;
      background: linear-gradient(160deg, #f1f5f9 30%, #a5b4fc 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; margin-bottom: 24px; position: relative;
    }
    .hero-sub {
      font-size: clamp(1rem, 2.2vw, 1.2rem); color: #64748b;
      line-height: 1.8; max-width: 620px; margin: 0 auto 44px; position: relative;
    }
    .hero-ctas { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; position: relative; margin-bottom: 72px; }
    .btn-hero { display: inline-flex; align-items: center; gap: 8px; padding: 15px 32px; border-radius: 12px; font-size: 1rem; font-weight: 700; transition: all 0.2s; }
    .btn-hero-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; box-shadow: 0 8px 32px rgba(99,102,241,0.45); }
    .btn-hero-primary:hover { transform: translateY(-3px); box-shadow: 0 16px 44px rgba(99,102,241,0.5); }
    .btn-hero-secondary { background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.12); color: #94a3b8; }
    .btn-hero-secondary:hover { border-color: rgba(255,255,255,0.25); color: #e2e8f0; background: rgba(255,255,255,0.1); }

    /* ── EDITOR MOCKUP ── */
    .mockup-wrap { position: relative; width: 100%; max-width: 1100px; margin: 0 auto; }
    .mockup-glow { position: absolute; inset: -40px; background: radial-gradient(ellipse at center, rgba(99,102,241,0.2) 0%, transparent 70%); filter: blur(30px); pointer-events: none; }
    .mockup {
      border-radius: 16px; overflow: hidden;
      border: 1px solid rgba(255,255,255,0.1);
      box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05);
      background: #0f172a;
    }
    .mockup-bar {
      height: 40px; background: #020617; display: flex; align-items: center;
      padding: 0 14px; gap: 8px; border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .win-dot { width: 12px; height: 12px; border-radius: 50%; }
    .mockup-url { flex: 1; display: flex; align-items: center; justify-content: center; }
    .mockup-url-inner {
      display: flex; align-items: center; gap: 6px;
      background: rgba(255,255,255,0.05); border-radius: 6px;
      padding: 4px 12px; font-size: 0.62rem; color: #334155;
      border: 1px solid rgba(255,255,255,0.04); max-width: 280px; width: 100%;
    }
    .mockup-actions { display: flex; gap: 6px; }
    .mockup-action-btn { padding: 4px 10px; border-radius: 5px; font-size: 0.62rem; font-weight: 700; }
    .mockup-body { display: grid; grid-template-columns: 220px 1fr 220px; height: 500px; }

    /* Sidebar */
    .m-sidebar { background: #0a1628; border-right: 1px solid rgba(255,255,255,0.05); padding: 12px 0; overflow: hidden; }
    .m-sidebar-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 10px; }
    .m-tab { flex: 1; padding: 8px 4px; font-size: 0.6rem; font-weight: 700; text-align: center; color: #334155; letter-spacing: 0.06em; text-transform: uppercase; }
    .m-tab.active { color: #a5b4fc; border-bottom: 2px solid #6366f1; }
    .m-section-label { font-size: 0.58rem; font-weight: 700; color: #1e3a5f; text-transform: uppercase; letter-spacing: 0.1em; padding: 8px 12px 4px; }
    .m-item { display: flex; align-items: center; gap: 7px; padding: 6px 12px; font-size: 0.65rem; color: #334155; border-radius: 6px; margin: 0 4px; cursor: pointer; }
    .m-item.active { background: rgba(99,102,241,0.15); color: #a5b4fc; }
    .m-item-icon { font-size: 0.8rem; }

    /* Canvas */
    .m-canvas { background: #1e293b; position: relative; overflow: hidden; }
    .fc-sel { position: absolute; inset: 0; pointer-events: none; border: 2px solid #6366f1; border-radius: 6px; }
    .fc-sel-label { position: absolute; top: -22px; left: 0; background: #6366f1; color: #fff; font-size: 0.58rem; font-weight: 800; padding: 3px 8px; border-radius: 4px; white-space: nowrap; display: flex; align-items: center; gap: 4px; }
    .fc-navbar { height: 36px; background: #0f172a; display: flex; align-items: center; padding: 0 14px; gap: 8px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .fc-logo-sq { width: 18px; height: 18px; border-radius: 4px; background: linear-gradient(135deg, #6366f1, #8b5cf6); }
    .fc-brand { font-size: 0.65rem; font-weight: 800; color: #e2e8f0; }
    .fc-nav-links { display: flex; gap: 12px; margin-left: auto; }
    .fc-nav-link { font-size: 0.6rem; color: #475569; }
    .fc-nav-cta { font-size: 0.6rem; font-weight: 700; background: linear-gradient(135deg,#6366f1,#8b5cf6); color: #fff; padding: 3px 10px; border-radius: 5px; }
    .fc-hero { padding: 28px 20px; text-align: center; position: relative; background: linear-gradient(160deg, #0f172a 0%, #1e293b 100%); }
    .fc-hero-badge { display: inline-block; font-size: 0.55rem; font-weight: 700; color: #6366f1; background: rgba(99,102,241,0.12); border: 1px solid rgba(99,102,241,0.25); padding: 2px 8px; border-radius: 99px; margin-bottom: 8px; }
    .fc-hero-title { font-size: 1.1rem; font-weight: 900; color: #f1f5f9; letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 7px; }
    .fc-hero-sub { font-size: 0.6rem; color: #475569; line-height: 1.6; margin-bottom: 12px; max-width: 280px; margin-left: auto; margin-right: auto; }
    .fc-btns { display: flex; gap: 6px; justify-content: center; }
    .fc-btn-p { font-size: 0.6rem; font-weight: 700; background: linear-gradient(135deg,#6366f1,#8b5cf6); color: #fff; padding: 5px 14px; border-radius: 6px; }
    .fc-btn-s { font-size: 0.6rem; font-weight: 600; color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); padding: 5px 12px; border-radius: 6px; }
    .fc-features { padding: 16px 14px; background: #0f172a; }
    .fc-feat-title { font-size: 0.7rem; font-weight: 800; color: #e2e8f0; text-align: center; margin-bottom: 10px; }
    .fc-feat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
    .fc-feat-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 10px 8px; }
    .fc-feat-icon { font-size: 1rem; margin-bottom: 4px; }
    .fc-feat-card-title { font-size: 0.58rem; font-weight: 700; color: #94a3b8; margin-bottom: 3px; }
    .fc-feat-card-desc { font-size: 0.52rem; color: #334155; line-height: 1.5; }

    /* Right panel */
    .m-props { background: #0a1628; border-left: 1px solid rgba(255,255,255,0.05); padding: 12px 0; font-size: 0.68rem; overflow: hidden; }
    .m-prop-header { padding: 0 12px 10px; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 8px; }
    .m-prop-title { font-size: 0.7rem; font-weight: 800; color: #e2e8f0; display: flex; align-items: center; gap: 5px; margin-bottom: 2px; }
    .m-prop-id { font-size: 0.55rem; color: #1e3a5f; font-family: monospace; }
    .m-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 8px; }
    .m-prop-tab { flex: 1; padding: 6px 4px; font-size: 0.58rem; font-weight: 700; text-align: center; color: #334155; text-transform: uppercase; letter-spacing: 0.06em; }
    .m-prop-tab.active { color: #a5b4fc; border-bottom: 2px solid #6366f1; }
    .m-group { padding: 0 12px 10px; }
    .m-group-label { font-size: 0.56rem; font-weight: 700; color: #1e3a5f; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 7px; }
    .m-row { display: flex; align-items: center; justify-content: space-between; padding: 4px 0; }
    .m-row-key { font-size: 0.6rem; color: #334155; }
    .m-row-val { font-size: 0.6rem; color: #64748b; display: flex; align-items: center; gap: 4px; }
    .m-swatch { width: 12px; height: 12px; border-radius: 3px; border: 1px solid rgba(255,255,255,0.1); }

    /* ── SOCIAL PROOF BAR ── */
    .proof-bar {
      background: #0f172a; border-top: 1px solid rgba(255,255,255,0.04);
      border-bottom: 1px solid rgba(255,255,255,0.04);
      padding: 20px 5%;
      display: flex; align-items: center; justify-content: center; gap: 48px; flex-wrap: wrap;
    }
    .proof-item { display: flex; align-items: center; gap: 10px; }
    .proof-icon { font-size: 1.3rem; }
    .proof-text { font-size: 0.82rem; color: #475569; font-weight: 500; }
    .proof-text strong { color: #94a3b8; font-weight: 700; }

    /* ── AI DEMO ── */
    .ai-demo-section {
      padding: 96px 5%; background: #020617;
      display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
      max-width: 1200px; margin: 0 auto;
    }
    .ai-demo-panel {
      background: #0f172a; border: 1px solid rgba(255,255,255,0.08); border-radius: 20px;
      overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    }
    .ai-panel-header { padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; gap: 10px; }
    .ai-panel-icon { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg,#6366f1,#8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 0.9rem; }
    .ai-panel-title { font-size: 0.9rem; font-weight: 800; color: #f1f5f9; }
    .ai-panel-sub { font-size: 0.72rem; color: #475569; }
    .ai-provider-pills { display: flex; gap: 6px; flex-wrap: wrap; padding: 14px 20px 0; }
    .ai-pill { padding: 4px 10px; border-radius: 7px; font-size: 0.72rem; font-weight: 700; border: 1.5px solid; cursor: pointer; }
    .ai-pill.active { background: rgba(99,102,241,0.18); border-color: #6366f1; color: #a5b4fc; }
    .ai-pill.green { background: rgba(34,197,94,0.1); border-color: rgba(34,197,94,0.3); color: #22c55e; }
    .ai-pill.red { background: rgba(245,80,54,0.1); border-color: rgba(245,80,54,0.3); color: #f55036; }
    .ai-pill.blue { background: rgba(66,133,244,0.1); border-color: rgba(66,133,244,0.3); color: #4285f4; }
    .ai-pill.purple { background: rgba(124,58,237,0.1); border-color: rgba(124,58,237,0.3); color: #7c3aed; }
    .ai-pill.gray { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1); color: #475569; }
    .ai-input-area { padding: 16px 20px; }
    .ai-textarea {
      width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 12px; padding: 12px 14px; color: #e2e8f0; font-size: 0.85rem;
      line-height: 1.6; font-family: inherit; resize: none; outline: none; height: 90px;
      margin-bottom: 12px; box-sizing: border-box;
    }
    .ai-quick-prompts { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
    .ai-qprompt { padding: 4px 10px; background: rgba(99,102,241,0.08); border: 1px solid rgba(99,102,241,0.2); border-radius: 99px; font-size: 0.7rem; color: #818cf8; cursor: pointer; transition: background 0.15s; }
    .ai-qprompt:hover { background: rgba(99,102,241,0.18); }
    .ai-actions { display: flex; gap: 8px; align-items: center; }
    .ai-gen-btn { flex: 1; padding: 11px; background: linear-gradient(135deg,#6366f1,#8b5cf6); border: none; border-radius: 10px; color: #fff; font-size: 0.875rem; font-weight: 800; cursor: pointer; font-family: inherit; box-shadow: 0 4px 20px rgba(99,102,241,0.4); display: flex; align-items: center; justify-content: center; gap: 6px; }
    .ai-tpl-btn { padding: 11px 14px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: #64748b; font-size: 0.8rem; cursor: pointer; font-family: inherit; }

    /* ── SECTION COMMON ── */
    .section-wrap { padding: 96px 5%; }
    .section-label { font-size: 0.72rem; font-weight: 700; color: #6366f1; text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 14px; text-align: center; }
    .section-title { font-size: clamp(2rem, 4.5vw, 3rem); font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; text-align: center; color: #f1f5f9; margin-bottom: 16px; }
    .section-sub { font-size: 1.1rem; color: #475569; text-align: center; max-width: 580px; margin: 0 auto 64px; line-height: 1.75; }

    /* ── FEATURES GRID ── */
    .features-wrap { max-width: 1200px; margin: 0 auto; }
    .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .feat-card {
      padding: 28px 26px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      border-radius: 18px; transition: transform 0.22s, box-shadow 0.22s, border-color 0.22s;
      cursor: default;
    }
    .feat-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(99,102,241,0.12); border-color: rgba(99,102,241,0.25); }
    .feat-icon { width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.08)); border: 1px solid rgba(99,102,241,0.2); display: flex; align-items: center; justify-content: center; font-size: 1.5rem; margin-bottom: 18px; }
    .feat-title { font-size: 1rem; font-weight: 700; color: #e2e8f0; margin-bottom: 8px; }
    .feat-desc { font-size: 0.875rem; color: #475569; line-height: 1.75; }

    /* ── HOW IT WORKS ── */
    .how-wrap { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 0; }
    .how-step {
      display: grid; grid-template-columns: 64px 1fr; gap: 28px; padding: 36px 0;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .how-step:last-child { border-bottom: none; }
    .how-num {
      width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem; font-weight: 900; color: #fff;
      box-shadow: 0 4px 20px rgba(99,102,241,0.4); margin-top: 2px;
    }
    .how-title { font-size: 1.15rem; font-weight: 800; color: #f1f5f9; margin-bottom: 8px; letter-spacing: -0.01em; }
    .how-desc { font-size: 0.925rem; color: #475569; line-height: 1.8; }

    /* ── AI PROVIDERS ── */
    .providers-grid { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-top: -16px; margin-bottom: 64px; }
    .provider-chip { display: flex; align-items: center; gap: 8px; padding: 10px 18px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; font-size: 0.82rem; font-weight: 600; color: #64748b; transition: all 0.15s; cursor: default; }
    .provider-chip:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.14); color: #94a3b8; }
    .provider-chip .dot { width: 8px; height: 8px; border-radius: 50%; }

    /* ── TESTIMONIALS ── */
    .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 1100px; margin: 0 auto; }
    .testimonial-card {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px; padding: 28px; display: flex; flex-direction: column; gap: 0;
      transition: transform 0.22s, border-color 0.22s;
    }
    .testimonial-card:hover { transform: translateY(-4px); border-color: rgba(255,255,255,0.14); }
    .stars { color: #f59e0b; font-size: 0.85rem; letter-spacing: 2px; margin-bottom: 16px; }
    .testimonial-quote { font-size: 0.9rem; color: #64748b; line-height: 1.8; font-style: italic; flex: 1; margin-bottom: 20px; }
    .testimonial-divider { height: 1px; background: rgba(255,255,255,0.06); margin-bottom: 18px; }
    .testimonial-author { display: flex; align-items: center; gap: 12px; }
    .author-avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg,#6366f1,#8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 800; color: #fff; flex-shrink: 0; }
    .author-name { font-size: 0.875rem; font-weight: 700; color: #e2e8f0; }
    .author-role { font-size: 0.75rem; color: #475569; margin-top: 2px; }

    /* ── STATS ── */
    .stats-section { background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 64px 5%; }
    .stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 0; max-width: 900px; margin: 0 auto; }
    .stat { text-align: center; padding: 12px 24px; border-right: 1px solid rgba(255,255,255,0.15); }
    .stat:last-child { border-right: none; }
    .stat-value { font-size: clamp(2.2rem,5vw,3.5rem); font-weight: 900; color: #fff; letter-spacing: -0.04em; line-height: 1; margin-bottom: 8px; }
    .stat-label { font-size: 0.9rem; color: rgba(255,255,255,0.7); font-weight: 500; }

    /* ── CTA SECTION ── */
    .cta-section { padding: 100px 5%; text-align: center; position: relative; overflow: hidden; }
    .cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 50% 50%, rgba(99,102,241,0.2) 0%, transparent 70%); pointer-events: none; }
    .cta-title { font-size: clamp(2.5rem,5.5vw,4rem); font-weight: 900; letter-spacing: -0.04em; line-height: 1.1; color: #f1f5f9; margin-bottom: 20px; position: relative; }
    .cta-sub { font-size: 1.1rem; color: #475569; line-height: 1.75; margin: 0 auto 44px; max-width: 540px; position: relative; }
    .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; position: relative; }

    /* ── FOOTER ── */
    footer { background: #020617; border-top: 1px solid rgba(255,255,255,0.05); padding: 60px 5% 32px; }
    .footer-top { display: grid; grid-template-columns: 260px repeat(4, 1fr); gap: 48px; margin-bottom: 48px; }
    .footer-brand-row { display: flex; align-items: center; gap: 9px; margin-bottom: 12px; }
    .footer-tagline { font-size: 0.85rem; color: #334155; line-height: 1.7; max-width: 200px; margin-bottom: 20px; }
    .footer-social { display: flex; gap: 7px; }
    .footer-social-btn { width: 34px; height: 34px; border-radius: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: #334155; display: flex; align-items: center; justify-content: center; font-size: 0.82rem; font-weight: 700; transition: all 0.15s; }
    .footer-social-btn:hover { background: rgba(99,102,241,0.15); color: #a5b4fc; border-color: rgba(99,102,241,0.3); }
    .footer-col-title { font-size: 0.7rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 16px; }
    .footer-links { display: flex; flex-direction: column; gap: 10px; }
    .footer-links a { font-size: 0.85rem; color: #334155; transition: color 0.15s; }
    .footer-links a:hover { color: #64748b; }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.04); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    .footer-copy { font-size: 0.78rem; color: #1e293b; }
    .footer-legal { display: flex; gap: 20px; }
    .footer-legal a { font-size: 0.78rem; color: #1e293b; transition: color 0.15s; }
    .footer-legal a:hover { color: #475569; }

    /* ── RESPONSIVE ── */
    @media (max-width: 900px) {
      .nav-links { display: none; }
      .features-grid { grid-template-columns: 1fr 1fr; }
      .testimonials-grid { grid-template-columns: 1fr; }
      .stats-grid { grid-template-columns: repeat(2,1fr); }
      .footer-top { grid-template-columns: 1fr 1fr; }
      .ai-demo-section { grid-template-columns: 1fr; }
      .mockup-body { grid-template-columns: 160px 1fr; }
      .m-props { display: none; }
    }
    @media (max-width: 600px) {
      .features-grid { grid-template-columns: 1fr; }
      .footer-top { grid-template-columns: 1fr; }
      .mockup-body { grid-template-columns: 1fr; }
      .m-sidebar { display: none; }
      .proof-bar { gap: 24px; }
    }
  </style>
</head>
<body>

<!-- NAV -->
<nav class="nav">
  <div class="nav-left">
    <a href="/" class="nav-brand">
      <div class="nav-logo">✦</div>
      <span class="nav-name">OpenBuilder</span>
      <span class="nav-badge">OPEN SOURCE</span>
    </a>
    <div class="nav-links">
      <a href="#features">Features</a>
      <a href="#how-it-works">How it Works</a>
      <a href="#testimonials">Testimonials</a>
      <a href="https://github.com" target="_blank">GitHub ↗</a>
    </div>
  </div>
  <div class="nav-cta">
    <a href="https://github.com" target="_blank" class="btn-ghost">⭐ Star on GitHub</a>
    <a href="/editor" class="btn-primary">Open Editor →</a>
  </div>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-badge"><span class="dot"></span> Free & Open Source — No account required</div>
  <h1 class="hero-title">Build Any Website<br/>with AI in Seconds</h1>
  <p class="hero-sub">Describe your site, AI generates the full layout with real copy and beautiful design. Edit visually, export clean Next.js code. Zero lock-in.</p>
  <div class="hero-ctas">
    <a href="/editor" class="btn-hero btn-hero-primary">✦ Start Building Free</a>
    <a href="https://github.com" target="_blank" class="btn-hero btn-hero-secondary">⭐ Star on GitHub</a>
  </div>

  <!-- EDITOR MOCKUP -->
  <div class="mockup-wrap">
    <div class="mockup-glow"></div>
    <div class="mockup">
      <div class="mockup-bar">
        <div class="win-dot" style="background:#ef4444"></div>
        <div class="win-dot" style="background:#f59e0b"></div>
        <div class="win-dot" style="background:#22c55e"></div>
        <div class="mockup-url">
          <div class="mockup-url-inner">
            <span style="color:#22c55e;font-size:0.6rem">🔒</span>
            <span>openbuilder.dev/editor</span>
          </div>
        </div>
        <div class="mockup-actions">
          <div class="mockup-action-btn" style="background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff">👁 Preview</div>
          <div class="mockup-action-btn" style="border:1px solid rgba(255,255,255,0.1);color:#64748b">📦 Export</div>
        </div>
      </div>
      <div class="mockup-body">
        <!-- Left sidebar -->
        <div class="m-sidebar">
          <div class="m-sidebar-tabs">
            <div class="m-tab active">🧱 Blocks</div>
            <div class="m-tab">📋 Layers</div>
            <div class="m-tab">📄 Pages</div>
          </div>
          <div class="m-section-label">Page Blocks</div>
          <div class="m-item active"><span class="m-item-icon">🧭</span> Navbar</div>
          <div class="m-item"><span class="m-item-icon">🌟</span> Hero</div>
          <div class="m-item"><span class="m-item-icon">✨</span> Features</div>
          <div class="m-item"><span class="m-item-icon">💬</span> Testimonials</div>
          <div class="m-item"><span class="m-item-icon">💳</span> Pricing</div>
          <div class="m-item"><span class="m-item-icon">📊</span> Stats</div>
          <div class="m-item"><span class="m-item-icon">📣</span> CTA</div>
          <div class="m-item"><span class="m-item-icon">❓</span> FAQ</div>
          <div class="m-item"><span class="m-item-icon">🖼</span> Gallery</div>
          <div class="m-item"><span class="m-item-icon">🦶</span> Footer</div>
          <div style="height:1px;background:rgba(255,255,255,0.04);margin:8px 0"></div>
          <div class="m-section-label">Layout</div>
          <div class="m-item"><span class="m-item-icon">📐</span> Section</div>
          <div class="m-item"><span class="m-item-icon">⬛</span> Container</div>
          <div class="m-item"><span class="m-item-icon">⊞</span> Grid</div>
        </div>

        <!-- Canvas -->
        <div class="m-canvas">
          <div style="position:relative">
            <!-- fake selected outline -->
            <div class="fc-sel">
              <div class="fc-sel-label">✦ Hero · selected</div>
            </div>
            <div class="fc-navbar">
              <div class="fc-logo-sq"></div>
              <span class="fc-brand">Acme Inc.</span>
              <div class="fc-nav-links">
                <span class="fc-nav-link">Features</span>
                <span class="fc-nav-link">Pricing</span>
                <span class="fc-nav-link">Blog</span>
              </div>
              <div class="fc-nav-cta">Get Started</div>
            </div>
            <div class="fc-hero">
              <div class="fc-hero-badge">✦ AI-Powered Builder</div>
              <div class="fc-hero-title">Build Beautiful<br/>Websites with AI</div>
              <div class="fc-hero-sub">Generate, edit, and ship production-ready websites in minutes. No design skills needed.</div>
              <div class="fc-btns">
                <div class="fc-btn-p">Start Building Free</div>
                <div class="fc-btn-s">▶ Watch Demo</div>
              </div>
            </div>
            <div class="fc-features">
              <div class="fc-feat-title">Everything You Need</div>
              <div class="fc-feat-grid">
                <div class="fc-feat-card"><div class="fc-feat-icon">🤖</div><div class="fc-feat-card-title">AI Generator</div><div class="fc-feat-card-desc">Generate full pages from prompts</div></div>
                <div class="fc-feat-card"><div class="fc-feat-icon">🎨</div><div class="fc-feat-card-title">Visual Editor</div><div class="fc-feat-card-desc">Drag, drop, customize</div></div>
                <div class="fc-feat-card"><div class="fc-feat-icon">📤</div><div class="fc-feat-card-title">Code Export</div><div class="fc-feat-card-desc">Clean Next.js output</div></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right panel -->
        <div class="m-props">
          <div class="m-prop-header">
            <div class="m-prop-title"><span>🌟</span> Hero</div>
            <div class="m-prop-id">node_x4k2p89</div>
          </div>
          <div class="m-tabs">
            <div class="m-prop-tab active">Style</div>
            <div class="m-prop-tab">Props</div>
            <div class="m-prop-tab">Adv.</div>
          </div>
          <div class="m-group">
            <div class="m-group-label">Colors</div>
            <div class="m-row"><span class="m-row-key">Background</span><span class="m-row-val"><div class="m-swatch" style="background:#0f172a"></div>#0f172a</span></div>
            <div class="m-row"><span class="m-row-key">Text</span><span class="m-row-val"><div class="m-swatch" style="background:#ffffff;border-color:rgba(0,0,0,0.1)"></div>#ffffff</span></div>
            <div class="m-row"><span class="m-row-key">Accent</span><span class="m-row-val"><div class="m-swatch" style="background:#6366f1"></div>#6366f1</span></div>
          </div>
          <div class="m-group">
            <div class="m-group-label">Layout</div>
            <div class="m-row"><span class="m-row-key">Style</span><span class="m-row-val">centered</span></div>
            <div class="m-row"><span class="m-row-key">Badge</span><span class="m-row-val" style="color:#475569;font-size:0.55rem">AI-Powered Builder</span></div>
          </div>
          <div class="m-group">
            <div class="m-group-label">Typography</div>
            <div class="m-row"><span class="m-row-key">Font</span><span class="m-row-val">Inter</span></div>
            <div class="m-row"><span class="m-row-key">Weight</span><span class="m-row-val">900</span></div>
          </div>
          <div class="m-group">
            <div class="m-group-label">Actions</div>
            <div style="display:flex;flex-direction:column;gap:5px">
              <div style="padding:6px 10px;background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.2);border-radius:6px;font-size:0.6rem;color:#a5b4fc;text-align:center;cursor:pointer">⎘ Duplicate</div>
              <div style="padding:6px 10px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:6px;font-size:0.6rem;color:#fca5a5;text-align:center;cursor:pointer">✕ Delete</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SOCIAL PROOF BAR -->
<div class="proof-bar">
  <div class="proof-item"><span class="proof-icon">🤖</span><span class="proof-text"><strong>5 AI Providers</strong> — OpenAI, Groq, Gemini, Ollama & more</span></div>
  <div class="proof-item"><span class="proof-icon">📦</span><span class="proof-text"><strong>Next.js Export</strong> — Production-ready code, always</span></div>
  <div class="proof-item"><span class="proof-icon">🔓</span><span class="proof-text"><strong>MIT Licensed</strong> — Free forever, self-hostable</span></div>
  <div class="proof-item"><span class="proof-icon">🧩</span><span class="proof-text"><strong>20+ Blocks</strong> — Hero, Pricing, FAQ, Team & more</span></div>
</div>

<!-- AI PANEL DEMO -->
<div style="background:#020617;padding:96px 5%">
  <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center">
    <div>
      <div class="section-label" style="text-align:left">AI Generation</div>
      <h2 class="section-title" style="text-align:left;margin-bottom:20px">From Idea to<br/>Full Website in Seconds</h2>
      <p style="font-size:1rem;color:#475569;line-height:1.8;margin-bottom:32px">Just describe what you want — industry, style, content, colors. OpenBuilder's AI understands context and generates a complete, production-quality page layout. No prompting skills needed.</p>
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:36px">
        <div style="display:flex;align-items:flex-start;gap:12px">
          <div style="width:24px;height:24px;border-radius:6px;background:rgba(34,197,94,0.15);display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:#22c55e;flex-shrink:0;margin-top:1px">✓</div>
          <div><div style="font-size:0.9rem;font-weight:700;color:#e2e8f0;margin-bottom:3px">Smart Templates (No API key)</div><div style="font-size:0.825rem;color:#475569;line-height:1.6">Industry-specific templates for SaaS, portfolio, restaurant, e-commerce, education & more. Completely free.</div></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:12px">
          <div style="width:24px;height:24px;border-radius:6px;background:rgba(99,102,241,0.15);display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:#6366f1;flex-shrink:0;margin-top:1px">✦</div>
          <div><div style="font-size:0.9rem;font-weight:700;color:#e2e8f0;margin-bottom:3px">AI-Powered Generation (With API key)</div><div style="font-size:0.825rem;color:#475569;line-height:1.6">Bring your own key from any supported provider. Total control, maximum quality, zero lock-in.</div></div>
        </div>
        <div style="display:flex;align-items:flex-start;gap:12px">
          <div style="width:24px;height:24px;border-radius:6px;background:rgba(245,158,11,0.15);display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:#f59e0b;flex-shrink:0;margin-top:1px">✏</div>
          <div><div style="font-size:0.9rem;font-weight:700;color:#e2e8f0;margin-bottom:3px">Iterative Refinement</div><div style="font-size:0.825rem;color:#475569;line-height:1.6">Say "make the hero darker" or "add a FAQ section" — AI updates only what you asked, preserving the rest.</div></div>
        </div>
      </div>
      <a href="/editor" class="btn-hero btn-hero-primary" style="display:inline-flex">✦ Try it Now — Free</a>
    </div>

    <!-- AI Panel mockup -->
    <div class="ai-demo-panel">
      <div class="ai-panel-header">
        <div class="ai-panel-icon">✦</div>
        <div>
          <div class="ai-panel-title">AI Page Generator</div>
          <div class="ai-panel-sub">Describe your website — AI builds it instantly</div>
        </div>
      </div>
      <div style="padding:14px 20px 0">
        <div style="font-size:0.7rem;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px">🤖 AI Provider</div>
        <div class="ai-provider-pills">
          <div class="ai-pill gray">Smart Templates</div>
          <div class="ai-pill active">OpenAI</div>
          <div class="ai-pill red">Groq (Free)</div>
          <div class="ai-pill blue">Gemini</div>
          <div class="ai-pill purple">OpenRouter</div>
          <div class="ai-pill gray">Ollama (Local)</div>
        </div>
        <div style="margin-top:8px;font-size:0.7rem;color:#22c55e;padding-bottom:14px">✓ Groq offers a free tier — get your key at console.groq.com</div>
      </div>
      <div class="ai-input-area">
        <textarea class="ai-textarea" placeholder='Describe your website… e.g. "A dark SaaS landing page for a project management tool called TaskFlow with pricing and testimonials"' readonly style="cursor:default"></textarea>
        <div class="ai-quick-prompts">
          <div class="ai-qprompt">🚀 SaaS Product</div>
          <div class="ai-qprompt">🎨 Portfolio</div>
          <div class="ai-qprompt">🍽️ Restaurant</div>
          <div class="ai-qprompt">🛒 E-commerce</div>
          <div class="ai-qprompt">📚 Education</div>
          <div class="ai-qprompt">🏥 Healthcare</div>
          <div class="ai-qprompt">🏢 Agency</div>
          <div class="ai-qprompt">⚡ Startup</div>
        </div>
        <div class="ai-actions">
          <div class="ai-tpl-btn">📄 Template</div>
          <button class="ai-gen-btn" onclick="window.location='/editor'">✦ Generate Page</button>
        </div>
        <div style="margin-top:8px;font-size:0.68rem;color:#1e293b;text-align:right">⌘+Enter to generate</div>
      </div>
    </div>
  </div>
</div>

<!-- FEATURES -->
<section id="features" class="section-wrap" style="background:#020617">
  <div class="features-wrap">
    <div class="section-label">Why OpenBuilder?</div>
    <h2 class="section-title">The Web Builder<br/>You've Been Waiting For</h2>
    <p class="section-sub">Production-ready tools that developers actually want to use — power and simplicity, never compromised.</p>
    <div class="features-grid">
      <div class="feat-card">
        <div class="feat-icon">🤖</div>
        <div class="feat-title">AI-First Generation</div>
        <div class="feat-desc">Describe any website in plain language. AI generates complete layouts with real copy, proper sections, and stunning design in seconds.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">🎨</div>
        <div class="feat-title">True WYSIWYG Editor</div>
        <div class="feat-desc">Click to select, drag to reorder, edit properties live. What you see is exactly what users see. No abstractions, no surprises.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">📦</div>
        <div class="feat-title">Clean Code Export</div>
        <div class="feat-desc">Export production-ready Next.js 14 with TypeScript, Tailwind CSS, and complete project structure. Your code, your way, forever.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">🔑</div>
        <div class="feat-title">5 AI Providers</div>
        <div class="feat-desc">OpenAI (GPT-4o), Groq (Llama 3, free tier!), Google Gemini, OpenRouter (100+ models), and local Ollama. Use any or none.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">✏️</div>
        <div class="feat-title">Iterative AI Refinement</div>
        <div class="feat-desc">Not happy? Say "make the hero darker" or "add a pricing section." AI updates only what you asked — rest stays intact.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">🧩</div>
        <div class="feat-title">20+ Component Blocks</div>
        <div class="feat-desc">Hero, Navbar, Features, Pricing, Testimonials, FAQ, Gallery, Team, Contact form & more. All mobile-first and responsive.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">📱</div>
        <div class="feat-title">Responsive Preview</div>
        <div class="feat-desc">Preview in desktop, tablet, and mobile viewports instantly. Catch layout issues before they reach production.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">🌐</div>
        <div class="feat-title">Self-Hostable</div>
        <div class="feat-desc">Cloudflare Pages, Vercel, Docker — run OpenBuilder on your own infrastructure with full control. One-command deploy.</div>
      </div>
      <div class="feat-card">
        <div class="feat-icon">🔓</div>
        <div class="feat-title">Zero Vendor Lock-in</div>
        <div class="feat-desc">MIT licensed. Your projects belong to you. Export anytime, self-host anywhere. We will never hold your data hostage.</div>
      </div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section id="how-it-works" class="section-wrap" style="background:linear-gradient(160deg,#0f172a 0%,#020617 100%)">
  <div class="section-label">How it Works</div>
  <h2 class="section-title">From Idea to Launch<br/>in Three Steps</h2>
  <p class="section-sub">The fastest path from concept to production-ready website.</p>
  <div class="how-wrap">
    <div class="how-step">
      <div><div class="how-num">1</div></div>
      <div>
        <div class="how-title">Describe Your Site</div>
        <div class="how-desc">Type a natural language prompt like "A dark SaaS landing page for a project management tool called TaskFlow with AI features, pricing, and testimonials." OpenBuilder understands context, industry, and style — no prompt engineering required. Or use a quick-start template if you want to skip straight to editing.</div>
      </div>
    </div>
    <div class="how-step">
      <div><div class="how-num">2</div></div>
      <div>
        <div class="how-title">Edit Visually</div>
        <div class="how-desc">Click any block to select it. Edit headline, copy, colors, layout, images — everything directly in the right properties panel. Drag sections to reorder. Add new blocks from the sidebar. Refine with AI ("make the CTA section more exciting") or make manual pixel-perfect adjustments.</div>
      </div>
    </div>
    <div class="how-step">
      <div><div class="how-num">3</div></div>
      <div>
        <div class="how-title">Export & Deploy</div>
        <div class="how-desc">Download a ZIP with production-ready Next.js 14, TypeScript, Tailwind CSS configuration, and package.json. Deploy to Vercel in 30 seconds or run locally with <code style="background:rgba(255,255,255,0.06);padding:2px 6px;border-radius:4px;font-size:0.85em;color:#a5b4fc">npm install && npm run dev</code>. No subscriptions. No lock-in.</div>
      </div>
    </div>
  </div>
</section>

<!-- AI PROVIDERS -->
<section class="section-wrap" style="background:#020617">
  <div class="section-label">AI Providers</div>
  <h2 class="section-title">Works with Every<br/>Major AI Provider</h2>
  <p class="section-sub">Use your existing API keys or try Groq for free. Switch providers anytime — no migration needed.</p>
  <div class="providers-grid">
    <div class="provider-chip"><div class="dot" style="background:#10a37f"></div> OpenAI GPT-4o</div>
    <div class="provider-chip"><div class="dot" style="background:#f55036"></div> Groq (Free Tier Available)</div>
    <div class="provider-chip"><div class="dot" style="background:#4285f4"></div> Google Gemini</div>
    <div class="provider-chip"><div class="dot" style="background:#7c3aed"></div> OpenRouter (100+ models)</div>
    <div class="provider-chip"><div class="dot" style="background:#6366f1"></div> Ollama (Run Locally)</div>
    <div class="provider-chip"><div class="dot" style="background:#22c55e"></div> Smart Templates (No key needed)</div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section id="testimonials" class="section-wrap" style="background:#020617">
  <div class="section-label">Community Love</div>
  <h2 class="section-title">Builders Trust OpenBuilder</h2>
  <p class="section-sub">Join thousands of developers and designers who ship faster every day.</p>
  <div class="testimonials-grid">
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <div class="testimonial-quote">"The AI generation is genuinely impressive. I described a SaaS landing page and got production-quality output in 10 seconds. Nothing else comes close — not Webflow, not Framer, nothing."</div>
      <div class="testimonial-divider"></div>
      <div class="testimonial-author">
        <div class="author-avatar">S</div>
        <div><div class="author-name">Sarah Chen</div><div class="author-role">Frontend Developer at Vercel</div></div>
      </div>
    </div>
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <div class="testimonial-quote">"Finally a builder that exports REAL code. No more fighting with proprietary formats or paying monthly subscriptions. OpenBuilder is exactly what the ecosystem needed. MIT licensed, forever free."</div>
      <div class="testimonial-divider"></div>
      <div class="testimonial-author">
        <div class="author-avatar">M</div>
        <div><div class="author-name">Marcus Johnson</div><div class="author-role">Indie Developer & Designer</div></div>
      </div>
    </div>
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <div class="testimonial-quote">"We cut our landing page production time from 2 weeks to 2 hours. The drag-and-drop editor is incredibly intuitive, and the AI understands our brand voice. Our whole team uses it now."</div>
      <div class="testimonial-divider"></div>
      <div class="testimonial-author">
        <div class="author-avatar">P</div>
        <div><div class="author-name">Priya Patel</div><div class="author-role">Growth Lead at Moonshot</div></div>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<section class="stats-section">
  <div class="stats-grid">
    <div class="stat"><div class="stat-value">20+</div><div class="stat-label">Component Blocks</div></div>
    <div class="stat"><div class="stat-value">5</div><div class="stat-label">AI Providers</div></div>
    <div class="stat"><div class="stat-value">MIT</div><div class="stat-label">Open License</div></div>
    <div class="stat"><div class="stat-value">∞</div><div class="stat-label">Export Credits</div></div>
  </div>
</section>

<!-- CTA -->
<section class="cta-section">
  <h2 class="cta-title">Build Your Dream Website<br/>Right Now</h2>
  <p class="cta-sub">Free forever. No account required. No credit card. Just open the editor and start building.</p>
  <div class="cta-btns">
    <a href="/editor" class="btn-hero btn-hero-primary">✦ Open the Editor — It's Free</a>
    <a href="https://github.com" target="_blank" class="btn-hero btn-hero-secondary">View on GitHub ↗</a>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-top">
    <div>
      <div class="footer-brand-row">
        <div class="nav-logo" style="width:30px;height:30px;font-size:0.9rem">✦</div>
        <span style="font-size:0.95rem;font-weight:800;color:#e2e8f0">OpenBuilder</span>
      </div>
      <div class="footer-tagline">The free, open-source, AI-powered web builder. Build beautiful websites without compromise.</div>
      <div class="footer-social">
        <a href="https://github.com" target="_blank" class="footer-social-btn" title="GitHub">⌥</a>
        <a href="#" class="footer-social-btn" title="Twitter">𝕏</a>
        <a href="#" class="footer-social-btn" title="Discord">◈</a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Product</div>
      <div class="footer-links">
        <a href="/editor">Editor</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How it Works</a>
        <a href="#">Changelog</a>
        <a href="#">Roadmap</a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Developers</div>
      <div class="footer-links">
        <a href="#">Documentation</a>
        <a href="#">API Reference</a>
        <a href="#">Self-Hosting Guide</a>
        <a href="https://github.com" target="_blank">GitHub ↗</a>
        <a href="#">Contributing</a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Community</div>
      <div class="footer-links">
        <a href="#">Discord Server</a>
        <a href="#">Twitter / X</a>
        <a href="#">Blog</a>
        <a href="#">Showcase</a>
        <a href="#">Feature Requests</a>
      </div>
    </div>
    <div>
      <div class="footer-col-title">Company</div>
      <div class="footer-links">
        <a href="#">About</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Security</a>
        <a href="#">MIT License ↗</a>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="footer-copy">© ${new Date().getFullYear()} OpenBuilder. Open-source under the MIT License.</div>
    <div class="footer-legal">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">MIT License</a>
    </div>
  </div>
</footer>

</body>
</html>`
}

// ── Editor HTML ────────────────────────────────────────────
function editorHTML(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OpenBuilder — Editor</title>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link href="/static/style.css" rel="stylesheet" />
  <link href="/static/editor.css" rel="stylesheet" />
  <style>
    html, body { margin: 0; padding: 0; overflow: hidden; height: 100%; background: #020617; }
    #root { height: 100vh; overflow: hidden; display: flex; flex-direction: column; }
    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/static/editor.js"></script>
</body>
</html>`
}

// ── Preview HTML ───────────────────────────────────────────
function previewHTML(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Preview — OpenBuilder</title>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link href="/static/style.css" rel="stylesheet" />
  <style>
    html, body { margin: 0; padding: 0; background: #fff; }
    #preview-root { min-height: 100vh; }
    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
</head>
<body>
  <div id="preview-root"></div>
  <script type="module" src="/static/preview.js"></script>
</body>
</html>`
}
