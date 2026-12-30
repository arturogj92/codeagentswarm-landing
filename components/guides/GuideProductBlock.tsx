'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useId, useRef, useState } from 'react'
import Image, { getImageProps } from 'next/image'
import { Expand, X } from 'lucide-react'
import { CTA_AGENT_MESSAGE_KEY, type GuideCtaAgent } from '@/content/guides/types'
import type { DownloadSource, DownloadPosition } from '@/lib/releases'
import MobileEmailPanel from '../MobileEmailPanel'
import GuideDownloadButton from './GuideDownloadButton'

export { pickGuideVideo } from './guide-video'

const VIDEO_CDN_BASE =
  'https://fqamfucosytcyueqadog.supabase.co/storage/v1/object/public/landing-assets/videos'

// Keep a real product preview in the initial HTML even if the reader never
// plays the clip. next/image serves a smaller variant of the local still.
const PREVIEWS: Record<string, { image: string; ratio: number }> = {
  'guide-conversation-history.mp4': { image: 'history-search-current.webp', ratio: 16 / 9 },
  'guide-gitmanager.mp4': { image: 'git-worktrees-panel.png', ratio: 16 / 9 },
  'guide-kanban.mp4': { image: 'task-board-current.webp', ratio: 16 / 9 },
  'guide-terminal-notifications.mp4': { image: 'enable-notifications-settings.jpg', ratio: 1708 / 1080 },
}

function FeatureClip({ videoKey, label }: { videoKey: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const { image, ratio } = PREVIEWS[videoKey]
  const poster = getImageProps({
    src: '/images/guides/' + image, alt: '', width: 384, height: Math.round(384 / ratio),
  }).props.src

  useEffect(() => {
    const element = video.current
    const auto = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (!element || !auto.matches || connection?.saveData || !('IntersectionObserver' in window)) return

    // Only the first appearance starts playback. Leaving the viewport pauses
    // the clip, and scrolling back never overrides a manual pause.
    let first = true
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        element.pause()
      } else if (first && auto.matches && element.paused) {
        element.play().catch(() => {}) // The native controls still work if autoplay is blocked.
      }
      if (entry.isIntersecting) first = false
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [videoKey])

  return (
    <video
      ref={video}
      src={`${VIDEO_CDN_BASE}/${videoKey}`}
      poster={poster}
      aria-label={label}
      className="block w-full rounded-[10px] border border-white/15 bg-black object-contain"
      style={{ aspectRatio: ratio }}
      controls muted playsInline preload="none"
    />
  )
}

interface GuideProductBlockProps {
  locale: 'en' | 'es'
  slug?: string
  videoKey?: string
  ctaAgent?: GuideCtaAgent
  // The guide's own pitch (meta.ctaText). It replaces the generic block copy.
  ctaText?: string
  source?: DownloadSource
  position?: DownloadPosition
  compact?: boolean
}

export default function GuideProductBlock({ locale, slug, videoKey = 'guide-terminals.mp4', ctaAgent = 'multi', ctaText, source = 'guide', position = 'product_block', compact = false }: GuideProductBlockProps) {
  const t = useTranslations('guides.productBlock')
  const cta = useTranslations('guides.downloadCta')
  const headingId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)
  const useFeatureVideo = Boolean(PREVIEWS[videoKey])
  const message = videoKey === 'guide-conversation-history.mp4'
    ? 'history'
    : videoKey === 'guide-terminals.mp4'
      ? 'parallel'
      : videoKey === 'guide-gitmanager.mp4'
        ? 'worktrees'
        : null

  const agentNames: Partial<Record<GuideCtaAgent, string>> = {
    'claude-code': 'Claude Code', codex: 'Codex', opencode: 'OpenCode',
    'kimi-code': 'Kimi Code', antigravity: 'Antigravity', 'grok-build': 'Grok Build',
  }
  const agent = agentNames[ctaAgent]
  const workspace = (large: boolean) => (
    <Image
      src="/images/guides/workspace-list.webp"
      alt={t('workspaceAlt')}
      width={1440} height={900}
      sizes={large ? '94vw' : '(max-width: 767px) 90vw, 420px'}
      className="block w-full h-auto"
    />
  )

  const actions = (
    <div>
        <div className="hidden md:block">
          <GuideDownloadButton locale={locale} slug={slug} position={position} source={source} prominent size="lg" align="left" />
        </div>
        <div className="md:hidden">
          <MobileEmailPanel guide={slug} source={source} position={position} compact />
        </div>
        <p className="text-[11px] text-neutral-400 mt-4">{t('providerNote')}</p>
    </div>
  )

  return (
    <aside
      id={source === 'guide' && position === 'product_block' ? 'get-codeagentswarm' : undefined}
      aria-labelledby={headingId}
      data-guide-product-block={source === 'guide' && position === 'product_block' ? '' : undefined}
      data-download-cta={`${source}:${position}`}
      className={`scroll-mt-24 mb-10 grid ${compact ? 'md:grid-cols-[minmax(0,1fr)_auto]' : 'md:grid-cols-2'} gap-6 items-center p-5 md:p-7 rounded-[20px] border border-neon-cyan/25 bg-[#0a0a0a] bg-[linear-gradient(130deg,rgba(251,191,36,0.055),transparent_65%)]`}
    >
      <div>
        <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-neon-cyan mb-3">
          <span aria-hidden="true" className="w-[5px] h-[5px] rounded-full bg-neon-cyan" />
          {source === 'guide' ? 'CodeAgentSwarm' : t('workspaceLabel')}
        </p>
        <h2 id={headingId} className="text-[28px] font-bold text-white leading-[1.15] tracking-[-0.035em] mb-3">
          {compact ? t('compactTitle') : message ? t(`${message}.title`) : agent ? t('agentTitle', { agent }) : t('parallel.title')}
        </h2>
        <p className={`text-sm leading-[1.65] text-white/65 ${compact ? '' : 'mb-6'}`}>
          {ctaText ?? (compact ? cta(`context.${CTA_AGENT_MESSAGE_KEY[ctaAgent]}`) : message ? t(`${message}.copy`) : agent ? t('agentCopy', { agent }) : t('parallel.copy'))}
        </p>
        {!compact && actions}
      </div>
      {compact ? actions : useFeatureVideo ? (
        <figure className="min-w-0 m-0">
          <FeatureClip videoKey={videoKey} label={t('featureCaption')} />
          <figcaption className="text-xs leading-relaxed text-neutral-400 mt-2">
            {t('featureCaption')}
          </figcaption>
        </figure>
      ) : (
        <figure className="min-w-0 m-0">
          <button
            type="button"
            onClick={() => {
              setExpanded(true)
              dialogRef.current?.showModal()
            }}
            aria-label={t('enlarge')}
            className="relative block w-full rounded-[10px] border border-white/15 overflow-hidden bg-black cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-cyan"
          >
            {workspace(false)}
            <span className="absolute right-2 bottom-2 p-1.5 rounded bg-neutral-900/90 border border-white/15"><Expand aria-hidden="true" className="w-3.5 h-3.5 text-neutral-300" /></span>
          </button>
          <dialog
            ref={dialogRef}
            aria-label={t('enlarge')}
            onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close() }}
            onClose={() => setExpanded(false)}
            className="m-auto w-[94vw] max-w-[1100px] max-h-[94vh] p-4 pt-10 rounded-xl border border-white/25 bg-neutral-950 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
          >
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label={t('close')} className="absolute top-2 right-3 p-1 focus-visible:outline focus-visible:outline-neon-cyan"><X className="w-5 h-5" /></button>
            {expanded && workspace(true)}
            <p className="text-xs text-neutral-400 mt-3">{t('workspaceCaption')}</p>
          </dialog>
          <figcaption className="text-xs leading-relaxed text-neutral-400 mt-2">
            {t('workspaceCaption')}
          </figcaption>
        </figure>
      )}
    </aside>
  )
}
