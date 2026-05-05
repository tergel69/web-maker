// ============================================================
// OpenBuilder - Preview Entry Point (client-side React app)
// ============================================================
import { createRoot } from 'react-dom/client'
import { PreviewApp } from './components/editor/PreviewApp'

const root = document.getElementById('preview-root')
if (root) {
  createRoot(root).render(<PreviewApp />)
}
