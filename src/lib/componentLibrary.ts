// ============================================================
// OpenBuilder - Component Library Definitions & Defaults
// ============================================================
import type { ComponentMeta, ComponentNode, ComponentType } from '../types'

function id() {
  return `node_${Math.random().toString(36).slice(2, 9)}`
}

// ── Default node factories ─────────────────────────────────
export function createNode(type: ComponentType, overrides?: Partial<ComponentNode>): ComponentNode {
  const meta = COMPONENT_META[type]
  return {
    id: id(),
    type,
    props: { ...(meta?.defaultProps ?? {}) },
    styles: { ...(meta?.defaultStyles ?? {}) },
    classes: meta?.defaultClasses ?? '',
    children: meta?.defaultChildren ? meta.defaultChildren.map(c => ({ ...c, id: id() })) : [],
    label: meta?.label ?? type,
    ...overrides,
  }
}

// ── Component metadata registry ────────────────────────────
export const COMPONENT_META: Partial<Record<ComponentType, ComponentMeta>> = {
  Navbar: {
    type: 'Navbar',
    label: 'Navbar',
    icon: '🧭',
    category: 'blocks',
    defaultProps: {
      brand: 'OpenBuilder',
      links: ['Home', 'About', 'Features', 'Pricing', 'Contact'],
      ctaText: 'Get Started',
      ctaHref: '#',
      sticky: true,
      transparent: false,
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Hero: {
    type: 'Hero',
    label: 'Hero',
    icon: '🌟',
    category: 'blocks',
    defaultProps: {
      headline: 'Build Beautiful Websites',
      subheadline: 'The AI-powered web builder that turns your ideas into stunning, production-ready websites in minutes.',
      ctaText: 'Start Building Free',
      ctaHref: '#',
      secondaryCtaText: 'View Demo',
      secondaryCtaHref: '#',
      imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
      imageAlt: 'Hero image',
      layout: 'split', // 'centered' | 'split' | 'video'
      bgColor: '#0f172a',
      textColor: '#ffffff',
      accentColor: '#6366f1',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Features: {
    type: 'Features',
    label: 'Features',
    icon: '✨',
    category: 'blocks',
    defaultProps: {
      headline: 'Everything You Need',
      subheadline: 'Powerful tools to build, customize, and launch your website.',
      columns: 3,
      items: [
        { icon: '🤖', title: 'AI-Powered', description: 'Generate entire pages from a simple text description using cutting-edge AI.' },
        { icon: '🎨', title: 'Visual Editor', description: 'Drag, drop, and customize every element with our intuitive visual editor.' },
        { icon: '📤', title: 'Code Export', description: 'Export clean, production-ready Next.js code with no vendor lock-in.' },
        { icon: '📱', title: 'Fully Responsive', description: 'Every component is mobile-first and looks great on all screen sizes.' },
        { icon: '⚡', title: 'Blazing Fast', description: 'Built on Next.js for optimal performance and Core Web Vitals scores.' },
        { icon: '🔓', title: 'Open Source', description: 'Free forever. Self-host it. Contribute to it. It belongs to everyone.' },
      ],
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Testimonials: {
    type: 'Testimonials',
    label: 'Testimonials',
    icon: '💬',
    category: 'blocks',
    defaultProps: {
      headline: 'Loved by Builders',
      subheadline: 'Join thousands of developers and designers who ship faster with OpenBuilder.',
      items: [
        { name: 'Sarah Chen', role: 'Frontend Developer', avatar: 'https://i.pravatar.cc/80?img=1', quote: 'OpenBuilder cut my client delivery time in half. The AI generation is genuinely impressive.' },
        { name: 'Marcus Johnson', role: 'Product Designer', avatar: 'https://i.pravatar.cc/80?img=3', quote: 'Finally, a website builder that exports clean code. No more fighting with proprietary platforms.' },
        { name: 'Priya Patel', role: 'Startup Founder', avatar: 'https://i.pravatar.cc/80?img=5', quote: 'We launched our landing page in 20 minutes using the AI prompt feature. Incredible product.' },
      ],
      bgColor: '#f8fafc',
      textColor: '#0f172a',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Pricing: {
    type: 'Pricing',
    label: 'Pricing',
    icon: '💳',
    category: 'blocks',
    defaultProps: {
      headline: 'Simple, Transparent Pricing',
      subheadline: 'No hidden fees. No vendor lock-in. Always free to self-host.',
      plans: [
        { name: 'Free', price: '$0', period: 'forever', description: 'Perfect for personal projects', highlighted: false, cta: 'Get Started', features: ['3 projects', 'AI generation (10/day)', 'Code export', 'Community support'] },
        { name: 'Pro', price: '$19', period: '/month', description: 'For freelancers & agencies', highlighted: true, cta: 'Start Free Trial', features: ['Unlimited projects', 'AI generation (unlimited)', 'Priority export', 'Custom domains', 'Priority support', 'White-label'] },
        { name: 'Team', price: '$49', period: '/month', description: 'For growing teams', highlighted: false, cta: 'Contact Sales', features: ['Everything in Pro', 'Team collaboration', 'Version history', 'SSO / SAML', 'Dedicated support', 'SLA guarantee'] },
      ],
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  ContactForm: {
    type: 'ContactForm',
    label: 'Contact Form',
    icon: '📧',
    category: 'forms',
    defaultProps: {
      headline: 'Get In Touch',
      subheadline: "Have a question? We'd love to hear from you.",
      submitText: 'Send Message',
      fields: ['name', 'email', 'subject', 'message'],
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Footer: {
    type: 'Footer',
    label: 'Footer',
    icon: '🦶',
    category: 'blocks',
    defaultProps: {
      brand: 'OpenBuilder',
      tagline: 'Build beautiful websites with AI.',
      columns: [
        { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
        { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
        { title: 'Support', links: ['Documentation', 'Community', 'Contact', 'Status'] },
        { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'License'] },
      ],
      social: ['twitter', 'github', 'discord', 'linkedin'],
      copyright: `© ${new Date().getFullYear()} OpenBuilder. All rights reserved.`,
      bgColor: '#0f172a',
      textColor: '#94a3b8',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Stats: {
    type: 'Stats',
    label: 'Stats',
    icon: '📊',
    category: 'blocks',
    defaultProps: {
      headline: 'Trusted by the Community',
      items: [
        { value: '10,000+', label: 'Websites Built' },
        { value: '50ms', label: 'Avg. Load Time' },
        { value: '99.9%', label: 'Uptime SLA' },
        { value: '4.9/5', label: 'User Rating' },
      ],
      bgColor: '#6366f1',
      textColor: '#ffffff',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  CTA: {
    type: 'CTA',
    label: 'Call to Action',
    icon: '📣',
    category: 'blocks',
    defaultProps: {
      headline: 'Ready to Build Something Amazing?',
      subheadline: 'Join thousands of creators who ship faster with OpenBuilder.',
      ctaText: 'Start Building Free',
      ctaHref: '#',
      secondaryCtaText: 'View on GitHub',
      secondaryCtaHref: 'https://github.com',
      bgColor: '#6366f1',
      textColor: '#ffffff',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  FAQ: {
    type: 'FAQ',
    label: 'FAQ',
    icon: '❓',
    category: 'blocks',
    defaultProps: {
      headline: 'Frequently Asked Questions',
      subheadline: 'Everything you need to know about OpenBuilder.',
      items: [
        { question: 'Is OpenBuilder really free?', answer: 'Yes! The core builder is free and open-source. You can self-host it on your own server with no limits.' },
        { question: 'Can I export my code?', answer: 'Absolutely. You can export clean, production-ready Next.js code at any time with zero vendor lock-in.' },
        { question: 'Which AI models are supported?', answer: 'We support OpenAI GPT-4, Llama 3 via Ollama, and HuggingFace models. Bring your own API key.' },
        { question: 'Is there drag-and-drop editing?', answer: 'Yes, the visual editor supports full drag-and-drop reordering of all components and sections.' },
      ],
      bgColor: '#ffffff',
      textColor: '#0f172a',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Team: {
    type: 'Team',
    label: 'Team',
    icon: '👥',
    category: 'blocks',
    defaultProps: {
      headline: 'Meet the Team',
      subheadline: 'The people building the future of web creation.',
      items: [
        { name: 'Alex Rivera', role: 'Founder & CEO', avatar: 'https://i.pravatar.cc/120?img=8', bio: 'Ex-Google engineer passionate about democratizing web development.' },
        { name: 'Zoe Kim', role: 'Head of Design', avatar: 'https://i.pravatar.cc/120?img=9', bio: 'Designer with 10+ years crafting beautiful digital experiences.' },
        { name: 'Liam Chen', role: 'Lead Engineer', avatar: 'https://i.pravatar.cc/120?img=12', bio: 'Full-stack developer and open-source contributor.' },
      ],
      bgColor: '#f8fafc',
      textColor: '#0f172a',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  Gallery: {
    type: 'Gallery',
    label: 'Gallery',
    icon: '🖼️',
    category: 'media',
    defaultProps: {
      headline: 'Our Work',
      columns: 3,
      images: [
        { url: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80', alt: 'Project 1' },
        { url: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80', alt: 'Project 2' },
        { url: 'https://images.unsplash.com/photo-1534670007418-fbb7f6cf32c3?w=600&q=80', alt: 'Project 3' },
        { url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=80', alt: 'Project 4' },
        { url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80', alt: 'Project 5' },
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', alt: 'Project 6' },
      ],
      bgColor: '#ffffff',
    },
    defaultStyles: {},
    defaultClasses: '',
  },

  // ── Layout / Primitives ────────────────────────────────────
  Container: {
    type: 'Container',
    label: 'Container',
    icon: '▭',
    category: 'layout',
    defaultProps: { maxWidth: '1200px', centered: true },
    defaultStyles: { padding: '40px 20px' },
    defaultClasses: '',
  },

  Section: {
    type: 'Section',
    label: 'Section',
    icon: '⬜',
    category: 'layout',
    defaultProps: { fullWidth: true },
    defaultStyles: { padding: '80px 0', backgroundColor: '#ffffff' },
    defaultClasses: '',
  },

  Grid: {
    type: 'Grid',
    label: 'Grid',
    icon: '⊞',
    category: 'layout',
    defaultProps: { columns: 3, gap: '24px' },
    defaultStyles: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' },
    defaultClasses: '',
  },

  Heading: {
    type: 'Heading',
    label: 'Heading',
    icon: 'H',
    category: 'content',
    defaultProps: { text: 'Your Heading Here', level: 'h2' },
    defaultStyles: { fontSize: '2.25rem', fontWeight: '700', color: '#0f172a', lineHeight: '1.2' },
    defaultClasses: '',
  },

  Text: {
    type: 'Text',
    label: 'Text',
    icon: 'T',
    category: 'content',
    defaultProps: { text: 'Add your text here. Click to edit.' },
    defaultStyles: { fontSize: '1rem', color: '#475569', lineHeight: '1.7' },
    defaultClasses: '',
  },

  Paragraph: {
    type: 'Paragraph',
    label: 'Paragraph',
    icon: '¶',
    category: 'content',
    defaultProps: { text: 'This is a paragraph. You can click to edit the text content.' },
    defaultStyles: { fontSize: '1rem', color: '#64748b', lineHeight: '1.8', marginBottom: '1em' },
    defaultClasses: '',
  },

  Button: {
    type: 'Button',
    label: 'Button',
    icon: '⬡',
    category: 'content',
    defaultProps: { text: 'Click Me', href: '#', variant: 'primary', size: 'md' },
    defaultStyles: {},
    defaultClasses: '',
  },

  Image: {
    type: 'Image',
    label: 'Image',
    icon: '🖼',
    category: 'media',
    defaultProps: {
      src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
      alt: 'Image',
      objectFit: 'cover',
      borderRadius: '8px',
    },
    defaultStyles: { width: '100%', borderRadius: '8px' },
    defaultClasses: '',
  },

  Divider: {
    type: 'Divider',
    label: 'Divider',
    icon: '―',
    category: 'layout',
    defaultProps: { thickness: '1px', color: '#e2e8f0' },
    defaultStyles: { borderTop: '1px solid #e2e8f0', margin: '32px 0', width: '100%' },
    defaultClasses: '',
  },

  Spacer: {
    type: 'Spacer',
    label: 'Spacer',
    icon: '↕',
    category: 'layout',
    defaultProps: { height: '40px' },
    defaultStyles: { height: '40px', width: '100%', display: 'block' },
    defaultClasses: '',
  },

  Badge: {
    type: 'Badge',
    label: 'Badge',
    icon: '🏷',
    category: 'content',
    defaultProps: { text: 'New', variant: 'primary' },
    defaultStyles: {},
    defaultClasses: '',
  },

  Video: {
    type: 'Video',
    label: 'Video',
    icon: '▶',
    category: 'media',
    defaultProps: {
      src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      type: 'youtube',
      aspectRatio: '16/9',
    },
    defaultStyles: { width: '100%', borderRadius: '12px', overflow: 'hidden' },
    defaultClasses: '',
  },

  Card: {
    type: 'Card',
    label: 'Card',
    icon: '🃏',
    category: 'content',
    defaultProps: { title: 'Card Title', description: 'Card description goes here.', image: '', ctaText: '' },
    defaultStyles: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    defaultClasses: '',
  },
}

// ── Sidebar category groups ────────────────────────────────
export const COMPONENT_CATEGORIES = [
  {
    id: 'blocks',
    label: 'Page Blocks',
    icon: '🧱',
    types: ['Navbar', 'Hero', 'Features', 'Testimonials', 'Pricing', 'Stats', 'CTA', 'FAQ', 'Team', 'Gallery', 'ContactForm', 'Footer'] as ComponentType[],
  },
  {
    id: 'layout',
    label: 'Layout',
    icon: '📐',
    types: ['Section', 'Container', 'Grid', 'Divider', 'Spacer'] as ComponentType[],
  },
  {
    id: 'content',
    label: 'Content',
    icon: '📝',
    types: ['Heading', 'Text', 'Paragraph', 'Button', 'Badge', 'Card', 'List'] as ComponentType[],
  },
  {
    id: 'media',
    label: 'Media',
    icon: '🖼',
    types: ['Image', 'Video', 'Gallery'] as ComponentType[],
  },
]

// ── Default landing page template ─────────────────────────
export function createDefaultLandingPage(): import('../types').ComponentNode[] {
  return [
    createNode('Navbar'),
    createNode('Hero'),
    createNode('Features'),
    createNode('Stats'),
    createNode('Testimonials'),
    createNode('Pricing'),
    createNode('CTA'),
    createNode('Footer'),
  ]
}
