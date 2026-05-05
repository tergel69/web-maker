// ============================================================
// OpenBuilder - Core Type Definitions
// ============================================================

export type ComponentType =
  | 'Page'
  | 'Navbar'
  | 'Hero'
  | 'Features'
  | 'Testimonials'
  | 'Pricing'
  | 'ContactForm'
  | 'Footer'
  | 'Container'
  | 'Section'
  | 'Grid'
  | 'Text'
  | 'Heading'
  | 'Paragraph'
  | 'Button'
  | 'Image'
  | 'Divider'
  | 'Spacer'
  | 'Card'
  | 'Badge'
  | 'List'
  | 'ListItem'
  | 'Link'
  | 'Video'
  | 'Icon'
  | 'Stats'
  | 'CTA'
  | 'Gallery'
  | 'FAQ'
  | 'Team'

export interface ComponentNode {
  id: string
  type: ComponentType
  props: Record<string, any>
  styles: Record<string, string>
  classes?: string
  children: ComponentNode[]
  locked?: boolean
  hidden?: boolean
  label?: string
}

export interface Project {
  id: string
  name: string
  description?: string
  thumbnail?: string
  createdAt: string
  updatedAt: string
  pages: Page[]
  settings: ProjectSettings
}

export interface Page {
  id: string
  name: string
  slug: string
  title: string
  description?: string
  components: ComponentNode[]
  settings?: PageSettings
}

export interface ProjectSettings {
  primaryColor: string
  secondaryColor: string
  fontFamily: string
  favicon?: string
  googleAnalytics?: string
}

export interface PageSettings {
  backgroundColor?: string
  maxWidth?: string
}

export interface EditorState {
  project: Project | null
  currentPageId: string | null
  selectedNodeId: string | null
  hoveredNodeId: string | null
  isDragging: boolean
  history: ComponentNode[][]
  historyIndex: number
  isAiGenerating: boolean
  aiPrompt: string
  sidebarTab: 'components' | 'layers' | 'pages'
  rightPanelTab: 'style' | 'props' | 'advanced'
  previewMode: 'desktop' | 'tablet' | 'mobile'
  zoom: number
}

export interface ComponentMeta {
  type: ComponentType
  label: string
  icon: string
  category: 'layout' | 'content' | 'blocks' | 'forms' | 'media'
  defaultProps: Record<string, any>
  defaultStyles: Record<string, string>
  defaultChildren?: ComponentNode[]
  defaultClasses?: string
}

export interface ExportOptions {
  format: 'nextjs' | 'html' | 'react'
  includeAssets: boolean
  minify: boolean
}

export interface AIGenerateRequest {
  prompt: string
  currentNodes?: ComponentNode[]
  refineNodeId?: string
  apiKey?: string
  model?: string
}

export interface AIGenerateResponse {
  nodes: ComponentNode[]
  message?: string
  error?: string
}
