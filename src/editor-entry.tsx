// ============================================================
// OpenBuilder - Editor Entry Point (client-side React app)
// ============================================================
import { createRoot } from 'react-dom/client'
import { EditorApp } from './components/editor/EditorApp'

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(<EditorApp />)
}
