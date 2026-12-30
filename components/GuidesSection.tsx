'use client'

import { PanelsTopLeft, FileDiff, GitBranch, ArrowRight } from 'lucide-react'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import LogoText from './LogoText'
import GuideExamples from './guides/GuideExamples'

export default function GuidesSection() {
  const t = useTranslations('guides')
  const locale = useLocale()

  const guides = [
    {
      icon: PanelsTopLeft,
      slug: locale === 'es' ? 'interfaz-grafica-claude-code' : 'claude-code-gui',
    },
    {
      icon: FileDiff,
      slug: locale === 'es' ? 'interfaz-grafica-codex' : 'codex-gui',
    },
    {
      icon: GitBranch,
      slug: locale === 'es' ? 'ejecutar-multiples-sesiones-opencode' : 'run-multiple-opencode-sessions',
    },
  ]

  const guideBasePath = locale === 'es' ? 'guias' : 'guides'

  return (
    <section id="guided-examples" className="relative scroll-mt-24 py-16 md:py-24 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-dark-900 to-black" />
      {/* Gradient glow - hidden on mobile for performance */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neutral-800/20 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-9">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">{t('sectionTitle')} </span>
            <LogoText className="text-[min(7.5vw,1.875rem)] md:text-4xl lg:text-5xl" />
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            {t('sectionSubtitle')}
          </p>
          <div className="mt-4">
            <GuideExamples isSpanish={locale === 'es'} />
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <div key={guide.slug}>
              <Link
                prefetch={false}
                href={`/${locale}/${guideBasePath}/${guide.slug}`}
                onClick={() => window.umami?.track('home_featured_guide_click', { guide: guide.slug, locale })}
                className="relative group block h-full"
              >
                {/* Card with glass effect */}
                <div className="relative h-full flex items-start gap-4 p-5 md:p-6 rounded-2xl glass border border-white/10 group-hover:border-neon-cyan/30 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(251,191,36,0.1)]">
                  {/* Icon Container */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-cyan/10 border border-white/10 flex items-center justify-center group-hover:border-neon-cyan/30 transition-all duration-300">
                    <guide.icon className="w-5 h-5 text-white/70 group-hover:text-neon-cyan transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-white mb-2 leading-tight group-hover:text-white transition-colors">
                      {t(`featured.${index}.title`)}
                    </h3>

                    <p className="text-white/50 text-sm leading-relaxed mb-3 group-hover:text-white/70 transition-colors duration-300">
                      {t(`featured.${index}.description`)}
                    </p>

                    <div className="flex items-center text-neon-cyan text-sm font-medium group-hover:text-white transition-colors">
                      {t('readGuide')}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
