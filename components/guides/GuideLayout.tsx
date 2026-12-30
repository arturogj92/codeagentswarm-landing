'use client'

import { ArrowRight, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import type { Guide, RelatedGuideMeta } from '@/content/guides/types'
import { extractTOC } from '@/content/guides/types'
import GuidesHeader from './GuidesHeader'
import Breadcrumbs from './Breadcrumbs'
import TableOfContents from './TableOfContents'
import ContentRenderer from './ContentRenderer'
import FAQAccordion from './FAQAccordion'
import GuideProductBlock, { pickGuideVideo } from './GuideProductBlock'
import GuideInlineCTA from './GuideInlineCTA'

interface GuideLayoutProps {
  guide: Guide
  relatedGuide: RelatedGuideMeta | null
}

export default function GuideLayout({ guide, relatedGuide }: GuideLayoutProps) {
  const { meta, sections, faq } = guide
  const locale = meta.locale
  const toc = extractTOC(sections)
  const authorName = meta.author ?? 'CodeAgentSwarm'

  // Breadcrumb configuration
  const guidesLabel = locale === 'es' ? 'Guías' : 'Guides'
  const guidesHref = locale === 'es' ? '/es/guias' : '/en/guides'

  // Scroll depth tracking per guide (25%, 50%, 75%, 100%) - mirrors home tracking
  useEffect(() => {
    const firedLevels: Record<25 | 50 | 75 | 100, boolean> = { 25: false, 50: false, 75: false, 100: false }

    const handleScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight
      if (maxScroll <= 0) return

      const ratio = window.scrollY / maxScroll

      if (ratio >= 0.25 && !firedLevels[25]) {
        window.umami?.track('guide_scroll_25', { guide: meta.slug })
        firedLevels[25] = true
      }
      if (ratio >= 0.5 && !firedLevels[50]) {
        window.umami?.track('guide_scroll_50', { guide: meta.slug })
        firedLevels[50] = true
      }
      if (ratio >= 0.75 && !firedLevels[75]) {
        window.umami?.track('guide_scroll_75', { guide: meta.slug })
        firedLevels[75] = true
      }
      if (ratio >= 0.98 && !firedLevels[100]) {
        window.umami?.track('guide_scroll_100', { guide: meta.slug })
        firedLevels[100] = true
        window.removeEventListener('scroll', handleScroll)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [meta.slug])

  // Localized text
  const recommendedTitle = locale === 'es' ? 'También te puede interesar' : 'You might also like'
  const viewAllGuidesText = locale === 'es' ? 'Ver todas las guías' : 'View all guides'

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <GuidesHeader slug={meta.slug} alternateSlug={meta.alternateSlug} />

      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-dark-900 via-black to-dark-900 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neon-cyan/5 via-transparent to-transparent pointer-events-none" />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-28 lg:pb-20">
        {/* Breadcrumbs */}
        <Breadcrumbs
          locale={locale}
          items={[
            { label: guidesLabel, href: guidesHref },
            { label: meta.title },
          ]}
        />

        <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
          {/* Main content */}
          <article className="min-w-0 [overflow-wrap:anywhere]">
            {/* Header */}
            <header className="mb-10">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                {meta.title}
              </h1>
              <p className="text-sm text-white/60 mb-4">
                {locale === 'es' ? 'Por ' : 'By '}
                <Link href={`/${locale}/about`} prefetch={false} className="hover:text-white transition-colors">
                  {authorName}
                </Link>
                {(meta.updatedAt || meta.publishedAt) && (
                  <>
                    {' · '}{locale === 'es' ? 'Actualizado el ' : 'Updated '}
                    {new Date((meta.updatedAt ?? meta.publishedAt) + 'T00:00:00Z').toLocaleDateString(
                      locale === 'es' ? 'es-ES' : 'en-US',
                      { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
                    )}
                  </>
                )}
              </p>
              <div
                className="text-lg text-white/70 leading-relaxed whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: meta.intro }}
              />
              {meta.introVideo && (
                <figure className="mt-8">
                  <div className="relative rounded-xl border border-white/10 overflow-hidden">
                    <video
                      src={meta.introVideo}
                      controls
                      preload="metadata"
                      aria-label={meta.title}
                      muted
                      loop
                      playsInline
                      className="w-full"
                    />
                  </div>
                </figure>
              )}
            </header>

            {sections.length > 1 && (
              <details id="guide-sections" className="lg:hidden mb-8 rounded-lg border border-white/15 bg-white/[0.03]">
                <summary className="cursor-pointer px-4 py-3 text-neon-cyan font-medium">
                  {locale === 'es' ? 'Ir a una sección' : 'Jump to a section'}
                </summary>
                <nav aria-label={locale === 'es' ? 'Contenido de la guía' : 'Guide contents'}>
                  {sections.map(section => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block border-t border-white/10 px-4 py-3 text-sm text-white/85 hover:text-neon-cyan"
                    >
                      {section.title}
                    </a>
                  ))}
                  {faq && faq.length > 0 && (
                    <a href="#faq" className="block border-t border-white/10 px-4 py-3 text-sm text-white/85 hover:text-neon-cyan">
                      {locale === 'es' ? 'Preguntas frecuentes' : 'FAQ'}
                    </a>
                  )}
                </nav>
              </details>
            )}

            {/* The block carries the guide's own pitch (ctaText); the inline CTA
                below then falls back to the agent copy so the page never says it
                twice. Agents without footage of their own get the compact block:
                same download, no picture of a different agent. */}
            <GuideProductBlock
              locale={locale}
              slug={meta.slug}
              videoKey={pickGuideVideo(meta.slug)}
              ctaAgent={meta.ctaAgent}
              ctaText={meta.ctaText}
              compact={['cursor-agent', 'pi', 'devin', 'muse', 'copilot', 'cline'].includes(meta.ctaAgent)}
            />

            {/* Divider */}
            <hr className="border-t border-white/10 mb-10" />

            {/* Content sections, with the inline CTA after the first section:
                the reader has just gotten the core answer and 25%-scroll data
                shows ~half of visitors reach this point. */}
            {sections.length >= 2 ? (
              <>
                <ContentRenderer sections={sections.slice(0, 1)} />
                <GuideInlineCTA
                  locale={locale}
                  slug={meta.slug}
                  ctaAgent={meta.ctaAgent}
                />
                <ContentRenderer sections={sections.slice(1)} />
              </>
            ) : (
              <ContentRenderer sections={sections} />
            )}

            {/* FAQ section */}
            {faq && faq.length > 0 && <FAQAccordion items={faq} locale={locale} />}

            {/* Compact download CTA; preserve agent availability copy. */}
            <div className="mt-16">
              <GuideProductBlock locale={locale} slug={meta.slug} ctaAgent={meta.ctaAgent} position="final" compact />
            </div>

            {/* Recommended guide section */}
            {relatedGuide && (
              <div className="mt-16">
                <h3 className="text-xl font-semibold text-white mb-6">{recommendedTitle}</h3>
                <div className="p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:border-neon-cyan/30 transition-all group">
                  <Link
                    href={`/${locale}/${locale === 'es' ? 'guias' : 'guides'}/${relatedGuide.slug}`}
                    onClick={() => {
                      window.umami?.track('guide_related_click', { from: meta.slug, to: relatedGuide.slug })
                    }}
                    prefetch={false}
                    className="block"
                  >
                    <h4 className="text-lg font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                      {relatedGuide.title}
                    </h4>
                    <p className="text-white/70 leading-relaxed line-clamp-3 mb-4">
                      {relatedGuide.intro.split('\n')[0].replace(/<[^>]+>/g, '')}
                    </p>
                    <span className="inline-flex items-center gap-2 text-neon-cyan text-sm font-medium">
                      {locale === 'es' ? 'Leer guía' : 'Read guide'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </div>
                <div className="mt-6 text-center">
                  <Link
                    href={guidesHref}
                    prefetch={false}
                    className="inline-flex items-center gap-2 text-white/60 hover:text-neon-cyan transition-colors text-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    {viewAllGuidesText}
                  </Link>
                </div>
              </div>
            )}
          </article>

          {/* Sidebar with TOC (desktop only) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={toc} locale={locale} />
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
