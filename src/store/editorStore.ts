// ============================================================
// OpenBuilder - Zustand Editor Store
// ============================================================
import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import type {
  EditorState,
  ComponentNode,
  Project,
  Page,
  ComponentType,
} from '../types'

interface EditorActions {
  // Project
  setProject: (project: Project) => void
  updateProjectName: (name: string) => void

  // Pages
  setCurrentPage: (pageId: string) => void
  addPage: () => void
  deletePage: (pageId: string) => void
  updatePageName: (pageId: string, name: string) => void

  // Nodes
  setNodes: (nodes: ComponentNode[]) => void
  addNode: (node: ComponentNode, parentId?: string | null) => void
  updateNode: (id: string, updates: Partial<ComponentNode>) => void
  updateNodeProps: (id: string, props: Record<string, any>) => void
  updateNodeStyles: (id: string, styles: Record<string, string>) => void
  updateNodeClasses: (id: string, classes: string) => void
  deleteNode: (id: string) => void
  duplicateNode: (id: string) => void
  moveNode: (id: string, newParentId: string | null, index: number) => void
  reorderNodes: (parentId: string | null, oldIndex: number, newIndex: number) => void

  // Selection
  selectNode: (id: string | null) => void
  hoverNode: (id: string | null) => void

  // History
  pushHistory: () => void
  undo: () => void
  redo: () => void
  canUndo: () => boolean
  canRedo: () => boolean

  // UI State
  setAiGenerating: (v: boolean) => void
  setAiPrompt: (v: string) => void
  setSidebarTab: (tab: EditorState['sidebarTab']) => void
  setRightPanelTab: (tab: EditorState['rightPanelTab']) => void
  setPreviewMode: (mode: EditorState['previewMode']) => void
  setZoom: (zoom: number) => void
  setIsDragging: (v: boolean) => void

  // Derived
  getCurrentPage: () => Page | null
  getSelectedNode: () => ComponentNode | null
  findNode: (id: string) => ComponentNode | null
  getNodePath: (id: string) => ComponentNode[]
}

type Store = EditorState & EditorActions

// ── helpers ────────────────────────────────────────────────
function generateId(): string {
  return `node_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`
}

function findNodeById(nodes: ComponentNode[], id: string): ComponentNode | null {
  for (const n of nodes) {
    if (n.id === id) return n
    const found = findNodeById(n.children, id)
    if (found) return found
  }
  return null
}

function findNodePath(nodes: ComponentNode[], id: string, path: ComponentNode[] = []): ComponentNode[] {
  for (const n of nodes) {
    if (n.id === id) return [...path, n]
    const found = findNodePath(n.children, id, [...path, n])
    if (found.length) return found
  }
  return []
}

function updateNodeInTree(
  nodes: ComponentNode[],
  id: string,
  updater: (node: ComponentNode) => ComponentNode,
): ComponentNode[] {
  return nodes.map((n) => {
    if (n.id === id) return updater(n)
    return { ...n, children: updateNodeInTree(n.children, id, updater) }
  })
}

function deleteNodeFromTree(nodes: ComponentNode[], id: string): ComponentNode[] {
  return nodes
    .filter((n) => n.id !== id)
    .map((n) => ({ ...n, children: deleteNodeFromTree(n.children, id) }))
}

function addNodeToTree(
  nodes: ComponentNode[],
  node: ComponentNode,
  parentId: string | null,
  index?: number,
): ComponentNode[] {
  if (!parentId) {
    const arr = [...nodes]
    if (index !== undefined) arr.splice(index, 0, node)
    else arr.push(node)
    return arr
  }
  return nodes.map((n) => {
    if (n.id === parentId) {
      const children = [...n.children]
      if (index !== undefined) children.splice(index, 0, node)
      else children.push(node)
      return { ...n, children }
    }
    return { ...n, children: addNodeToTree(n.children, node, parentId, index) }
  })
}

function duplicateNodeDeep(node: ComponentNode): ComponentNode {
  return {
    ...node,
    id: generateId(),
    children: node.children.map(duplicateNodeDeep),
  }
}

function cloneNodes(nodes: ComponentNode[]): ComponentNode[] {
  return JSON.parse(JSON.stringify(nodes))
}

// ── default project ────────────────────────────────────────
const defaultProject: Project = {
  id: 'project_default',
  name: 'My Website',
  description: '',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  pages: [
    {
      id: 'page_home',
      name: 'Home',
      slug: '/',
      title: 'Home',
      components: [],
    },
  ],
  settings: {
    primaryColor: '#6366f1',
    secondaryColor: '#8b5cf6',
    fontFamily: 'Inter',
  },
}

// ── store ──────────────────────────────────────────────────
export const useEditorStore = create<Store>()(
  subscribeWithSelector((set, get) => ({
    // ── initial state ──
    project: defaultProject,
    currentPageId: 'page_home',
    selectedNodeId: null,
    hoveredNodeId: null,
    isDragging: false,
    history: [[]],
    historyIndex: 0,
    isAiGenerating: false,
    aiPrompt: '',
    sidebarTab: 'components',
    rightPanelTab: 'style',
    previewMode: 'desktop',
    zoom: 100,

    // ── project ──
    setProject: (project) => set({ project, currentPageId: project.pages[0]?.id ?? null }),
    updateProjectName: (name) =>
      set((s) => ({ project: s.project ? { ...s.project, name } : null })),

    // ── pages ──
    setCurrentPage: (pageId) => set({ currentPageId: pageId, selectedNodeId: null }),
    addPage: () =>
      set((s) => {
        if (!s.project) return {}
        const newPage: Page = {
          id: generateId(),
          name: `Page ${s.project.pages.length + 1}`,
          slug: `/page-${s.project.pages.length + 1}`,
          title: `Page ${s.project.pages.length + 1}`,
          components: [],
        }
        return {
          project: { ...s.project, pages: [...s.project.pages, newPage] },
          currentPageId: newPage.id,
        }
      }),
    deletePage: (pageId) =>
      set((s) => {
        if (!s.project || s.project.pages.length <= 1) return {}
        const pages = s.project.pages.filter((p) => p.id !== pageId)
        return {
          project: { ...s.project, pages },
          currentPageId:
            s.currentPageId === pageId ? pages[0]?.id ?? null : s.currentPageId,
        }
      }),
    updatePageName: (pageId, name) =>
      set((s) => {
        if (!s.project) return {}
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === pageId ? { ...p, name, title: name } : p,
            ),
          },
        }
      }),

    // ── nodes ──
    setNodes: (nodes) =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: nodes } : p,
            ),
          },
        }
      }),

    addNode: (node, parentId = null) => {
      get().pushHistory()
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = addNodeToTree(page.components, node, parentId)
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
          selectedNodeId: node.id,
        }
      })
    },

    updateNode: (id, updates) =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = updateNodeInTree(page.components, id, (n) => ({ ...n, ...updates }))
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
        }
      }),

    updateNodeProps: (id, props) =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = updateNodeInTree(page.components, id, (n) => ({
          ...n,
          props: { ...n.props, ...props },
        }))
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
        }
      }),

    updateNodeStyles: (id, styles) =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = updateNodeInTree(page.components, id, (n) => ({
          ...n,
          styles: { ...n.styles, ...styles },
        }))
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
        }
      }),

    updateNodeClasses: (id, classes) =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = updateNodeInTree(page.components, id, (n) => ({ ...n, classes }))
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
        }
      }),

    deleteNode: (id) => {
      get().pushHistory()
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const updated = deleteNodeFromTree(page.components, id)
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
          selectedNodeId: s.selectedNodeId === id ? null : s.selectedNodeId,
        }
      })
    },

    duplicateNode: (id) => {
      get().pushHistory()
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const original = findNodeById(page.components, id)
        if (!original) return {}
        const duplicate = duplicateNodeDeep(original)

        // Find parent and insert after original
        let parentId: string | null = null
        let insertIndex = page.components.length

        const findParent = (nodes: ComponentNode[], targetId: string): string | null => {
          for (const n of nodes) {
            const idx = n.children.findIndex((c) => c.id === targetId)
            if (idx !== -1) return n.id
            const found = findParent(n.children, targetId)
            if (found) return found
          }
          return null
        }

        parentId = findParent(page.components, id)
        const getInsertIndex = (nodes: ComponentNode[]): number => {
          for (const n of nodes) {
            const idx = n.children.findIndex((c) => c.id === id)
            if (idx !== -1) return idx + 1
            getInsertIndex(n.children)
          }
          const topIdx = nodes.findIndex((n) => n.id === id)
          return topIdx !== -1 ? topIdx + 1 : nodes.length
        }
        insertIndex = getInsertIndex(page.components)

        const updated = addNodeToTree(page.components, duplicate, parentId, insertIndex)
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
          selectedNodeId: duplicate.id,
        }
      })
    },

    moveNode: (id, newParentId, index) => {
      get().pushHistory()
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const node = findNodeById(page.components, id)
        if (!node) return {}
        const without = deleteNodeFromTree(page.components, id)
        const updated = addNodeToTree(without, node, newParentId, index)
        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: updated } : p,
            ),
          },
        }
      })
    },

    reorderNodes: (parentId, oldIndex, newIndex) => {
      get().pushHistory()
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}

        const reorder = (nodes: ComponentNode[]): ComponentNode[] => {
          if (!parentId) {
            const arr = [...nodes]
            const [moved] = arr.splice(oldIndex, 1)
            arr.splice(newIndex, 0, moved)
            return arr
          }
          return nodes.map((n) => {
            if (n.id === parentId) {
              const arr = [...n.children]
              const [moved] = arr.splice(oldIndex, 1)
              arr.splice(newIndex, 0, moved)
              return { ...n, children: arr }
            }
            return { ...n, children: reorder(n.children) }
          })
        }

        return {
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId
                ? { ...p, components: reorder(page.components) }
                : p,
            ),
          },
        }
      })
    },

    // ── selection ──
    selectNode: (id) => set({ selectedNodeId: id }),
    hoverNode: (id) => set({ hoveredNodeId: id }),

    // ── history ──
    pushHistory: () =>
      set((s) => {
        if (!s.project || !s.currentPageId) return {}
        const page = s.project.pages.find((p) => p.id === s.currentPageId)
        if (!page) return {}
        const snapshot = cloneNodes(page.components)
        const history = s.history.slice(0, s.historyIndex + 1)
        history.push(snapshot)
        return { history: history.slice(-50), historyIndex: history.length - 1 }
      }),

    undo: () =>
      set((s) => {
        if (!s.project || !s.currentPageId || s.historyIndex <= 0) return {}
        const newIndex = s.historyIndex - 1
        const snapshot = s.history[newIndex]
        return {
          historyIndex: newIndex,
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: cloneNodes(snapshot) } : p,
            ),
          },
          selectedNodeId: null,
        }
      }),

    redo: () =>
      set((s) => {
        if (!s.project || !s.currentPageId || s.historyIndex >= s.history.length - 1) return {}
        const newIndex = s.historyIndex + 1
        const snapshot = s.history[newIndex]
        return {
          historyIndex: newIndex,
          project: {
            ...s.project,
            pages: s.project.pages.map((p) =>
              p.id === s.currentPageId ? { ...p, components: cloneNodes(snapshot) } : p,
            ),
          },
          selectedNodeId: null,
        }
      }),

    canUndo: () => get().historyIndex > 0,
    canRedo: () => get().historyIndex < get().history.length - 1,

    // ── ui ──
    setAiGenerating: (v) => set({ isAiGenerating: v }),
    setAiPrompt: (v) => set({ aiPrompt: v }),
    setSidebarTab: (tab) => set({ sidebarTab: tab }),
    setRightPanelTab: (tab) => set({ rightPanelTab: tab }),
    setPreviewMode: (mode) => set({ previewMode: mode }),
    setZoom: (zoom) => set({ zoom }),
    setIsDragging: (v) => set({ isDragging: v }),

    // ── derived ──
    getCurrentPage: () => {
      const { project, currentPageId } = get()
      return project?.pages.find((p) => p.id === currentPageId) ?? null
    },
    getSelectedNode: () => {
      const { project, currentPageId, selectedNodeId } = get()
      if (!project || !currentPageId || !selectedNodeId) return null
      const page = project.pages.find((p) => p.id === currentPageId)
      if (!page) return null
      return findNodeById(page.components, selectedNodeId)
    },
    findNode: (id) => {
      const page = get().getCurrentPage()
      if (!page) return null
      return findNodeById(page.components, id)
    },
    getNodePath: (id) => {
      const page = get().getCurrentPage()
      if (!page) return []
      return findNodePath(page.components, id)
    },
  })),
)
