'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { Check, Copy, Info, AlertTriangle, Lightbulb, ImageIcon } from 'lucide-react'
import type { ContentBlock, GuideSection } from '@/content/guides/types'

const GUIDE_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/icons/apps/antigravity-icon.png': { width: 540, height: 540 },
  '/icons/apps/claude-icon.svg': { width: 512, height: 510 },
  '/icons/apps/cline-icon.svg': { width: 32, height: 32 },
  '/icons/apps/codex-icon.svg': { width: 800, height: 800 },
  '/icons/apps/copilot-icon.svg': { width: 32, height: 32 },
  '/icons/apps/cursor-icon.svg': { width: 512, height: 512 },
  '/icons/apps/devin-icon.svg': { width: 425, height: 425 },
  '/icons/apps/grok-icon.svg': { width: 512, height: 510 },
  '/icons/apps/kimi-icon.png': { width: 128, height: 128 },
  '/icons/apps/muse-icon.svg': { width: 64, height: 64 },
  '/icons/apps/opencode-icon.svg': { width: 512, height: 512 },
  '/icons/apps/pi-icon.svg': { width: 32, height: 32 },
  '/images/guides/ai-commit-message.png': { width: 3024, height: 1964 },
  '/images/guides/cline-agent-picker.webp': { width: 960, height: 610 },
  '/images/guides/copilot-chat-real.webp': { width: 900, height: 877 },
  '/images/guides/copilot-cli-resume.webp': { width: 1440, height: 831 },
  '/images/guides/copilot-history.webp': { width: 1440, height: 831 },
  '/images/guides/copilot-install.webp': { width: 1200, height: 745 },
  '/images/guides/copilot-usage-panel.webp': { width: 330, height: 925 },
  '/images/guides/create_terminal_button_image.png': { width: 218, height: 100 },
  '/images/guides/enable-notifications-settings.jpg': { width: 1200, height: 520 },
  '/images/guides/export-skills-entry.png': { width: 1600, height: 923 },
  '/images/guides/export-skills-modal.png': { width: 1600, height: 923 },
  '/images/guides/export-skills-result.png': { width: 1600, height: 923 },
  '/images/guides/git-worktrees-panel.png': { width: 1980, height: 1526 },
  '/images/guides/mcp-permissions-modal.png': { width: 1900, height: 1190 },
  '/images/guides/open-terminal-from-kanban.png': { width: 676, height: 1183 },
  '/images/guides/project-shortcuts.png': { width: 1044, height: 122 },
  '/images/guides/provider-accounts-multilogin.webp': { width: 1040, height: 330 },
  '/images/guides/schedule-agent-picker.webp': { width: 960, height: 720 },
  '/images/guides/schedule-editor-times.webp': { width: 960, height: 720 },
  '/images/guides/schedule-run-chat.webp': { width: 960, height: 720 },
  '/images/guides/scheduled-window.webp': { width: 960, height: 720 },
  '/og-app-store.png': { width: 1200, height: 630 },
  '/images/guides/history-browse-current.webp': { width: 1440, height: 900 },
  '/images/guides/history-button-current.webp': { width: 1440, height: 900 },
  '/images/guides/history-detail-current.webp': { width: 1440, height: 900 },
  '/images/guides/history-filter-current.webp': { width: 1440, height: 900 },
  '/images/guides/history-reopen-current.webp': { width: 1440, height: 900 },
  '/images/guides/history-search-current.webp': { width: 1440, height: 900 },
  '/images/guides/skills-install-current.webp': { width: 1440, height: 900 },
  '/images/guides/skills-marketplace-current.webp': { width: 1440, height: 900 },
  '/images/guides/task-board-current.webp': { width: 1440, height: 900 },
  '/images/guides/workspace-list.webp': { width: 1440, height: 900 },
  '/images/guides/phone-app-demo-sessions.webp': { width: 780, height: 1688 },
  '/images/guides/phone-app-demo-chat.webp': { width: 780, height: 1688 },
  '/images/guides/devin-chat-beta.webp': { width: 1440, height: 977 },
  '/images/guides/devin-models-beta.webp': { width: 1440, height: 977 },
  '/images/guides/devin-history-beta.webp': { width: 1440, height: 977 },
  '/images/guides/devin-quota-beta.webp': { width: 1440, height: 1224 },
  '/images/guides/devin-windows-beta.webp': { width: 1440, height: 742 },
  '/images/guides/pi-chat-beta.webp': { width: 1440, height: 980 },
  '/images/guides/pi-model-picker-beta.webp': { width: 1440, height: 980 },
  '/images/guides/muse-wonder-chat.webp': { width: 1440, height: 900 },
  '/images/guides/muse-wonder-model-menu.webp': { width: 1440, height: 900 },
  '/images/guides/muse-wonder-benchmarks-en.webp': { width: 1000, height: 1855 },
  '/images/guides/muse-wonder-benchmarks-es.webp': { width: 1000, height: 1886 },
  '/images/guides/gpt-6-1-sol-codex-model-menu.webp': { width: 1440, height: 900 },
  '/images/guides/resume-conversation.png': { width: 1316, height: 1195 },
  '/images/guides/task-board-kanban.png': { width: 3024, height: 1964 },
  '/images/guides/codex-agent-swarm.png': { width: 3024, height: 1964 },
  '/images/guides/multi-terminal.png': { width: 3016, height: 1758 },
  '/images/guides/multi-cli-agent-selector.png': { width: 2782, height: 1624 },
  '/images/guides/antigravity-agent-swarm.png': { width: 2782, height: 1606 },
  '/images/guides/multi-cli-three-agents.png': { width: 3024, height: 1964 },
  '/images/guides/opencode-agent-swarm.png': { width: 3020, height: 1768 },
}

// Load only the requested demo. The Git example also works in the initial HTML.
const GUIDE_DEMOS = {
  shipping: dynamic(() => import('./ShippingLab')),
  'history-search': dynamic(() => import('./HistorySearch')),
  'quota-windows': dynamic(() => import('./QuotaWindows')),
  'regional-prices': dynamic(() => import('./AntigravityPrices')),
  'quota-calculator': dynamic(() => import('./QuotaCalculator')),
  coordinators: dynamic(() => import('@/components/release240/CoordinatorsDemo'), { ssr: false }),
  'auto-kanban': dynamic(() => import('@/components/release240/AutoKanbanDemo'), { ssr: false }),
}

type DemoBlock = Extract<ContentBlock, { type: 'demo' }>

function GuideDemo({ block }: { block: DemoBlock }) {
  const Demo = GUIDE_DEMOS[block.demo]
  const recorded = useRef(false)
  // Count a deliberate action once per mounted exercise. Analytics already
  // records the page. Never pass search text, control values or result data.
  function recordUse() {
    if (recorded.current || !window.umami) return
    recorded.current = true
    window.umami.track('guide_example_used', { example: block.demo })
  }

  const exercise = ['shipping', 'history-search', 'quota-calculator', 'quota-windows', 'regional-prices'].includes(block.demo)
  return (
    <figure
      className="my-10 not-prose"
      onChangeCapture={exercise ? recordUse : undefined}
      onClickCapture={block.demo === 'history-search' ? event => {
        if (event.target instanceof Element && event.target.closest('summary')) recordUse()
      } : undefined}
    >
      <Demo />
      {block.caption && (
        <figcaption className="mt-3 text-center text-sm text-white/60">{block.caption}</figcaption>
      )}
    </figure>
  )
}

// Image placeholder component (when src is '#' or missing)
function ImagePlaceholder({ alt, caption }: { alt: string; caption?: string }) {
  return (
    <figure className="my-8">
      <div className="relative aspect-video bg-neutral-900 rounded-xl border border-white/10 flex items-center justify-center overflow-hidden">
        <div className="flex flex-col items-center gap-3 text-white/40">
          <ImageIcon className="w-12 h-12" />
          <span className="text-sm text-center px-4">{alt}</span>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-white/50">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

// Real image component with size variants
function GuideImage({ src, alt, caption, size = 'full' }: { src: string; alt: string; caption?: string; size?: 'inline' | 'small' | 'medium' | 'full' }) {
  // Size classes for figure-based images - responsive: full width on mobile, constrained on larger screens
  const figureSizeClasses = {
    small: 'max-w-full sm:max-w-xs mx-auto',
    medium: 'max-w-full sm:max-w-lg mx-auto',
    full: 'w-full',
  }
  const dimensions = GUIDE_IMAGE_DIMENSIONS[src]
  const sizes = {
    inline: dimensions ? Math.ceil(48 * dimensions.width / dimensions.height) + 'px' : '48px',
    small: '(max-width: 640px) calc(100vw - 2rem), 320px',
    medium: '(max-width: 640px) calc(100vw - 2rem), 512px',
    full: '(max-width: 1024px) calc(100vw - 2rem), 820px',
  }[size]
  const className = size === 'inline' ? 'h-12 w-auto rounded-lg border border-white/10' : 'w-full h-auto'
  // Preserve the author-provided source for new assets. The catalog check flags
  // any missing intrinsic size before publishing a guide.
  const image = dimensions ? (
    <Image src={src} alt={alt} {...dimensions} sizes={sizes} className={className} />
  ) : (
    <img src={src} alt={alt} className={className} loading="lazy" />
  )

  if (size === 'inline') return <span className="inline-block my-2">{image}</span>

  return (
    <figure className={`my-8 ${figureSizeClasses[size] || ''}`}>
      <div className="relative rounded-xl border border-white/10 overflow-hidden">
        {image}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-white/50">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

// Callout component
function Callout({ variant, content }: { variant: 'tip' | 'warning' | 'info'; content: string }) {
  const config = {
    tip: {
      icon: Lightbulb,
      bgClass: 'bg-neon-cyan/10 border-neon-cyan/30',
      iconClass: 'text-neon-cyan',
    },
    warning: {
      icon: AlertTriangle,
      bgClass: 'bg-orange-500/10 border-orange-500/30',
      iconClass: 'text-orange-400',
    },
    info: {
      icon: Info,
      bgClass: 'bg-white/5 border-white/20',
      iconClass: 'text-white/70',
    },
  }

  const { icon: Icon, bgClass, iconClass } = config[variant]

  return (
    <div className={`my-6 p-4 rounded-lg border ${bgClass} flex gap-3`}>
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconClass}`} />
      <p
        className="text-white/80 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const es = useLocale() === 'es'
  const snippet = useRef<HTMLElement>(null)
  const [state, setState] = useState<'static' | 'ready' | 'copied' | 'manual'>('static')

  useEffect(() => {
    setState('ready')
  }, [])

  useEffect(() => {
    if (state !== 'copied' && state !== 'manual') return
    const timer = window.setTimeout(() => setState('ready'), 3000)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(code)
      setState('copied')
    } catch {
      // Embedded browsers can disable the clipboard. Leave just the example
      // selected for the native copy menu and never claim the write succeeded.
      if (snippet.current) window.getSelection()?.selectAllChildren(snippet.current)
      setState('manual')
    }
  }

  const label = {
    static: '',
    ready: es ? 'Copiar' : 'Copy',
    copied: es ? 'Copiado' : 'Copied',
    manual: es ? 'Copia manual' : 'Copy manually',
  }[state]

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-white/10 bg-dark-900">
      <div className="flex min-h-11 items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] pl-4">
        <span className="font-mono text-xs text-white/65">{language === 'text' && es ? 'texto' : language}</span>
        {state !== 'static' && (
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 px-4 text-sm text-neon-cyan hover:text-white focus-visible:outline focus-visible:-outline-offset-2"
            onClick={copySnippet}
          >
            {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span aria-live="polite">{label}</span>
          </button>
        )}
      </div>
      <pre className="p-4 overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] sm:whitespace-pre">
        <code ref={snippet} className="text-sm text-white/80 font-mono">{code}</code>
      </pre>
    </div>
  )
}

// Brand cells: when a table header or a row's first cell is exactly our
// product name, show the isotype next to it. The name stays real text in
// the DOM (never replaced by the image), so crawlers and AI readers still
// see the brand as text. alt is empty because the adjacent text carries it.
const BRAND_NAME = 'CodeAgentSwarm'

const isBrandCell = (html: string): boolean =>
  html.replace(/<[^>]*>/g, '').trim() === BRAND_NAME

function BrandCell({ html }: { html: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src="/isotipo.png" alt="" width={20} height={20} className="shrink-0" />
      <span dangerouslySetInnerHTML={{ __html: html }} />
    </span>
  )
}

// Render a single content block
function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p
          key={index}
          className="text-white/70 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      )

    case 'heading':
      if (block.level === 2) {
        return (
          <h2
            key={index}
            id={block.id}
            className="text-2xl font-bold text-white mt-10 mb-4 scroll-mt-24"
          >
            {block.text}
          </h2>
        )
      }
      return (
        <h3
          key={index}
          id={block.id}
          className="text-xl font-semibold text-white mt-8 mb-3 scroll-mt-24"
        >
          {block.text}
        </h3>
      )

    case 'list':
      return (
        <ul key={index} className="my-4 space-y-2 pl-6">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="text-white/70 leading-relaxed list-disc marker:text-neon-cyan"
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ul>
      )

    case 'code':
      return <CodeBlock key={index} code={block.code} language={block.language} />

    case 'inline-code':
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 bg-white/10 rounded text-neon-cyan text-sm font-mono"
        >
          {block.text}
        </code>
      )

    case 'image':
      // Use placeholder if src is '#' or empty, otherwise show real image
      if (!block.src || block.src === '#') {
        return <ImagePlaceholder key={index} alt={block.alt} caption={block.caption} />
      }
      return <GuideImage key={index} src={block.src} alt={block.alt} caption={block.caption} size={block.size} />

    case 'video':
      return (
        <figure key={index} className="my-8">
          <div className="relative rounded-xl border border-white/10 overflow-hidden">
            <video
              src={block.src}
              poster={block.poster}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-white/50">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'callout':
      return <Callout key={index} variant={block.variant} content={block.content} />

    case 'divider':
      return (
        <hr
          key={index}
          className="my-8 border-t border-white/10"
        />
      )

    case 'table':
      return (
        <figure key={index} className="my-8">
          <div className="overflow-x-auto rounded-xl border border-white/10">
            {/* The article uses overflow-wrap:anywhere; inside a table that lets columns shrink
                until words split letter by letter on mobile, so tables scroll instead. */}
            <table className="w-full text-sm [overflow-wrap:normal]">
              <thead>
                <tr className="bg-white/5">
                  {block.headers.map((h, i) =>
                    isBrandCell(h) ? (
                      <th
                        key={i}
                        className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap"
                      >
                        <BrandCell html={h} />
                      </th>
                    ) : (
                      <th
                        key={i}
                        className="px-4 py-3 text-left font-semibold text-white whitespace-nowrap"
                        dangerouslySetInnerHTML={{ __html: h }}
                      />
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {block.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) =>
                      ci === 0 && isBrandCell(cell) ? (
                        <td
                          key={ci}
                          className={`px-4 py-3 align-top leading-relaxed ${ci === 0 ? 'font-medium text-white' : 'text-white/70'}`}
                        >
                          <BrandCell html={cell} />
                        </td>
                      ) : (
                        <td
                          key={ci}
                          className={`px-4 py-3 align-top leading-relaxed ${ci === 0 ? 'font-medium text-white' : 'text-white/70'}`}
                          dangerouslySetInnerHTML={{ __html: cell }}
                        />
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-center text-sm text-white/50">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )

    case 'demo':
      return <GuideDemo key={index} block={block} />

    default:
      return null
  }
}

interface ContentRendererProps {
  sections: GuideSection[]
}

export default function ContentRenderer({ sections }: ContentRendererProps) {
  return (
    <div className="prose-custom">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="mb-12 scroll-mt-24"
        >
          <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
          {section.content.map((block, blockIndex) => renderBlock(block, blockIndex))}
        </section>
      ))}
    </div>
  )
}
