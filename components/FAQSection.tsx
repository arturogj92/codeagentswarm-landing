'use client'

import { ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { buildFaqItems } from '@/lib/faq-items'

export default function FAQSection() {
  const t = useTranslations('faq')

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-24 py-20 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-dark-900/50 to-black" />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 mb-6">
            {t('badge')}
          </span>
          <h2 id="faq-title" className="heading-lg mb-4">
            <span className="text-white">{t('titlePre')} </span>
            <span className="gradient-text">{t('titleHighlight')}</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute -inset-[1px] rounded-2xl bg-white/10" />
          <div className="relative rounded-2xl glass px-5 py-4 sm:p-8 md:p-10">
            {buildFaqItems(t).map(({ q, a }) => (
              <details key={q} className="group border-b border-white/10 last:border-b-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-white hover:text-neon-cyan focus-visible:text-neon-cyan [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-white/60 group-open:rotate-180 motion-safe:transition-transform" />
                </summary>
                <p className="pb-5 text-white/75 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
