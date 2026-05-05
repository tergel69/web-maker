// ============================================================
// OpenBuilder - Code Export Engine
// ============================================================
import type { ComponentNode, Project, Page } from '../types'

// ── Stringify styles ───────────────────────────────────────
function stylesToCSS(styles: Record<string, string>): string {
  return Object.entries(styles)
    .map(([k, v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${v}`)
    .join('; ')
}

function stylesToJSX(styles: Record<string, string>): string {
  const entries = Object.entries(styles)
  if (!entries.length) return '{{}}'
  const inner = entries.map(([k, v]) => `${k}: '${v}'`).join(', ')
  return `{{ ${inner} }}`
}

// ── Node → JSX string ─────────────────────────────────────
function nodeToJSX(node: ComponentNode, indent = 0): string {
  const pad = '  '.repeat(indent)
  const styleAttr = Object.keys(node.styles).length
    ? ` style=${stylesToJSX(node.styles)}`
    : ''
  const classAttr = node.classes ? ` className="${node.classes}"` : ''

  switch (node.type) {
    case 'Navbar': {
      const { brand = 'Brand', links = [], ctaText = 'Get Started' } = node.props
      return `${pad}<nav className="flex items-center justify-between px-6 py-4 bg-white shadow"${styleAttr}>
${pad}  <span className="text-xl font-bold">${brand}</span>
${pad}  <ul className="hidden md:flex gap-6">
${(links as string[]).map((l: string) => `${pad}    <li><a href="#" className="text-gray-600 hover:text-indigo-600">${l}</a></li>`).join('\n')}
${pad}  </ul>
${pad}  <a href="#" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">${ctaText}</a>
${pad}</nav>`
    }

    case 'Hero': {
      const { headline = '', subheadline = '', ctaText = '', bgColor = '#0f172a', textColor = '#fff', imageUrl } = node.props
      return `${pad}<section style={{ backgroundColor: '${bgColor}', color: '${textColor}' }} className="py-24 px-6"${classAttr}>
${pad}  <div className="max-w-6xl mx-auto text-center">
${pad}    <h1 className="text-5xl font-bold mb-6">${headline}</h1>
${pad}    <p className="text-xl mb-8 opacity-80">${subheadline}</p>
${pad}    <a href="#" className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-xl text-lg font-semibold hover:bg-indigo-700 transition">${ctaText}</a>
${imageUrl ? `${pad}    <img src="${imageUrl}" alt="Hero" className="mt-12 w-full max-w-4xl mx-auto rounded-2xl shadow-2xl" />` : ''}
${pad}  </div>
${pad}</section>`
    }

    case 'Features': {
      const { headline = '', subheadline = '', items = [], columns = 3, bgColor = '#fff', textColor = '#0f172a' } = node.props
      return `${pad}<section style={{ backgroundColor: '${bgColor}', color: '${textColor}' }} className="py-24 px-6"${classAttr}>
${pad}  <div className="max-w-6xl mx-auto">
${pad}    <div className="text-center mb-16">
${pad}      <h2 className="text-4xl font-bold mb-4">${headline}</h2>
${pad}      <p className="text-lg opacity-70">${subheadline}</p>
${pad}    </div>
${pad}    <div className="grid grid-cols-1 md:grid-cols-${columns} gap-8">
${(items as any[]).map((item: any) => `${pad}      <div className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition">
${pad}        <div className="text-4xl mb-4">${item.icon}</div>
${pad}        <h3 className="text-xl font-semibold mb-2">${item.title}</h3>
${pad}        <p className="opacity-70">${item.description}</p>
${pad}      </div>`).join('\n')}
${pad}    </div>
${pad}  </div>
${pad}</section>`
    }

    case 'Testimonials': {
      const { headline = '', items = [], bgColor = '#f8fafc', textColor = '#0f172a' } = node.props
      return `${pad}<section style={{ backgroundColor: '${bgColor}', color: '${textColor}' }} className="py-24 px-6"${classAttr}>
${pad}  <div className="max-w-6xl mx-auto">
${pad}    <h2 className="text-4xl font-bold text-center mb-16">${headline}</h2>
${pad}    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
${(items as any[]).map((t: any) => `${pad}      <div className="p-8 bg-white rounded-2xl shadow-sm">
${pad}        <p className="mb-6 italic">"${t.quote}"</p>
${pad}        <div className="flex items-center gap-3">
${pad}          <img src="${t.avatar}" alt="${t.name}" className="w-10 h-10 rounded-full" />
${pad}          <div>
${pad}            <div className="font-semibold">${t.name}</div>
${pad}            <div className="text-sm opacity-60">${t.role}</div>
${pad}          </div>
${pad}        </div>
${pad}      </div>`).join('\n')}
${pad}    </div>
${pad}  </div>
${pad}</section>`
    }

    case 'Footer': {
      const { brand = 'Brand', columns = [], copyright = '', bgColor = '#0f172a', textColor = '#94a3b8' } = node.props
      return `${pad}<footer style={{ backgroundColor: '${bgColor}', color: '${textColor}' }} className="py-16 px-6"${classAttr}>
${pad}  <div className="max-w-6xl mx-auto">
${pad}    <div className="grid grid-cols-2 md:grid-cols-${(columns as any[]).length + 1} gap-8 mb-12">
${pad}      <div>
${pad}        <div className="text-xl font-bold text-white mb-4">${brand}</div>
${pad}      </div>
${(columns as any[]).map((col: any) => `${pad}      <div>
${pad}        <h4 className="font-semibold text-white mb-4">${col.title}</h4>
${pad}        <ul className="space-y-2">
${(col.links as string[]).map((l: string) => `${pad}          <li><a href="#" className="hover:text-white transition">${l}</a></li>`).join('\n')}
${pad}        </ul>
${pad}      </div>`).join('\n')}
${pad}    </div>
${pad}    <div className="border-t border-gray-700 pt-8 text-center">${copyright}</div>
${pad}  </div>
${pad}</footer>`
    }

    case 'Heading': {
      const { text = '', level = 'h2' } = node.props
      const Tag = level
      return `${pad}<${Tag}${styleAttr}${classAttr}>${text}</${Tag}>`
    }

    case 'Text':
    case 'Paragraph': {
      const { text = '' } = node.props
      return `${pad}<p${styleAttr}${classAttr}>${text}</p>`
    }

    case 'Button': {
      const { text = 'Button', href = '#', variant = 'primary' } = node.props
      const cls = variant === 'primary'
        ? 'px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold'
        : 'px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition font-semibold'
      return `${pad}<a href="${href}" className="${cls}"${styleAttr}>${text}</a>`
    }

    case 'Image': {
      const { src = '', alt = 'Image' } = node.props
      return `${pad}<img src="${src}" alt="${alt}"${styleAttr}${classAttr} />`
    }

    case 'Divider':
      return `${pad}<hr${styleAttr}${classAttr} />`

    case 'Spacer':
      return `${pad}<div${styleAttr}${classAttr} />`

    case 'Container': {
      const { maxWidth = '1200px' } = node.props
      const childrenJSX = node.children.map((c) => nodeToJSX(c, indent + 2)).join('\n')
      return `${pad}<div style={{ maxWidth: '${maxWidth}', margin: '0 auto' }}${classAttr}>
${childrenJSX}
${pad}</div>`
    }

    case 'Section': {
      const childrenJSX = node.children.map((c) => nodeToJSX(c, indent + 2)).join('\n')
      return `${pad}<section${styleAttr}${classAttr}>
${childrenJSX}
${pad}</section>`
    }

    case 'Grid': {
      const { columns = 3, gap = '24px' } = node.props
      const childrenJSX = node.children.map((c) => nodeToJSX(c, indent + 2)).join('\n')
      return `${pad}<div className="grid grid-cols-1 md:grid-cols-${columns} gap-6"${styleAttr}${classAttr}>
${childrenJSX}
${pad}</div>`
    }

    default: {
      const childrenJSX = node.children.map((c) => nodeToJSX(c, indent + 2)).join('\n')
      return `${pad}<div${styleAttr}${classAttr}>
${childrenJSX || `${pad}  {/* ${node.type} */}`}
${pad}</div>`
    }
  }
}

// ── Generate page component ────────────────────────────────
function generatePageComponent(page: Page, projectName: string): string {
  const componentName = page.name.replace(/\s+/g, '') + 'Page'
  const jsx = page.components.map((n) => nodeToJSX(n, 2)).join('\n\n')

  return `import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '${page.title} | ${projectName}',
  description: '${page.description || page.title}',
}

export default function ${componentName}() {
  return (
    <main>
${jsx}
    </main>
  )
}
`
}

// ── Generate package.json ──────────────────────────────────
function generatePackageJson(projectName: string): string {
  const slug = projectName.toLowerCase().replace(/\s+/g, '-')
  return JSON.stringify({
    name: slug,
    version: '0.1.0',
    private: true,
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start',
      lint: 'next lint',
    },
    dependencies: {
      next: '^14.2.0',
      react: '^18.3.0',
      'react-dom': '^18.3.0',
    },
    devDependencies: {
      '@types/node': '^20.0.0',
      '@types/react': '^18.3.0',
      '@types/react-dom': '^18.3.0',
      autoprefixer: '^10.4.0',
      postcss: '^8.4.0',
      tailwindcss: '^3.4.0',
      typescript: '^5.0.0',
    },
  }, null, 2)
}

// ── Generate tailwind.config.js ────────────────────────────
function generateTailwindConfig(): string {
  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
`
}

// ── Generate next.config.js ────────────────────────────────
function generateNextConfig(): string {
  return `/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
    ],
  },
}

module.exports = nextConfig
`
}

// ── Generate global CSS ────────────────────────────────────
function generateGlobalCSS(): string {
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`
}

// ── Generate layout.tsx ────────────────────────────────────
function generateLayout(projectName: string): string {
  return `import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '${projectName}',
  description: 'Built with OpenBuilder',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
`
}

// ── Generate tsconfig.json ─────────────────────────────────
function generateTsConfig(): string {
  return JSON.stringify({
    compilerOptions: {
      target: 'ES2017',
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'preserve',
      incremental: true,
      plugins: [{ name: 'next' }],
      paths: { '@/*': ['./src/*'] },
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules'],
  }, null, 2)
}

// ── README ─────────────────────────────────────────────────
function generateReadme(projectName: string): string {
  return `# ${projectName}

Built with [OpenBuilder](https://github.com/openbuilder) — the free, AI-powered web builder.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Deploy

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

*Generated by OpenBuilder — Free, Open-Source, AI-Powered*
`
}

// ── Main export function (returns file map) ────────────────
export async function exportProject(project: Project): Promise<Map<string, string>> {
  const files = new Map<string, string>()

  // Config files
  files.set('package.json', generatePackageJson(project.name))
  files.set('tailwind.config.js', generateTailwindConfig())
  files.set('next.config.js', generateNextConfig())
  files.set('tsconfig.json', generateTsConfig())
  files.set('README.md', generateReadme(project.name))
  files.set('src/app/globals.css', generateGlobalCSS())
  files.set('src/app/layout.tsx', generateLayout(project.name))

  // Pages
  for (const page of project.pages) {
    const isHome = page.slug === '/' || page.name.toLowerCase() === 'home'
    const filePath = isHome
      ? 'src/app/page.tsx'
      : `src/app/${page.slug.replace(/^\//, '')}/page.tsx`
    files.set(filePath, generatePageComponent(page, project.name))
  }

  // postcss.config.js
  files.set('postcss.config.js', `module.exports = {\n  plugins: {\n    tailwindcss: {},\n    autoprefixer: {},\n  },\n}\n`)

  // .gitignore
  files.set('.gitignore', `# dependencies\n/node_modules\n/.pnp\n.pnp.js\n\n# Next.js\n/.next/\n/out/\n\n# env\n.env*.local\n\n# misc\n.DS_Store\n*.pem\n`)

  return files
}

// ── Export single page as HTML ─────────────────────────────
export function exportPageAsHTML(page: Page, projectName: string): string {
  const body = page.components.map((n) => nodeToHTMLString(n)).join('\n')
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${page.title} | ${projectName}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>body { font-family: 'Inter', sans-serif; }</style>
</head>
<body>
${body}
</body>
</html>`
}

function nodeToHTMLString(node: ComponentNode, indent = 0): string {
  // Simplified HTML output — reuse JSX logic minus React specifics
  const jsx = nodeToJSX(node, indent)
  return jsx
    .replace(/className=/g, 'class=')
    .replace(/style=\{\{([^}]+)\}\}/g, (_, inner) => {
      const css = inner.replace(/'/g, '').replace(/,\s*/g, '; ').replace(/: /g, ':')
      return `style="${css}"`
    })
}

// ── ZIP builder (browser-compatible via JSZip) ─────────────
export async function buildZip(project: Project): Promise<Blob> {
  // Dynamic import for JSZip
  const JSZip = (await import('jszip')).default
  const zip = new JSZip()

  const files = await exportProject(project)
  for (const [path, content] of files) {
    zip.file(path, content)
  }

  return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' })
}
