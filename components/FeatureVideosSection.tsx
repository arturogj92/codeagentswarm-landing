'use client'

import { useLocale } from 'next-intl'
import { VideoShowcase } from './HeroSection'

// The 7 feature videos (multi-agent, mobile, coordinator, kanban, history, notifications, Git),
// moved out of the hero to a detail section below it.
export default function FeatureVideosSection() {
  const locale = useLocale()
  return (
    <section id="feature-videos" className="relative py-20 px-6 scroll-mt-32">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="heading-lg text-white mb-3">
          {locale === 'es' ? 'Cada función, en detalle' : 'See each feature in action'}
        </h2>
        <p className="text-lg text-white/50 max-w-2xl mx-auto">
          {locale === 'es'
            ? 'Control multiagente, el móvil, el coordinador, kanban, historial, avisos y Git.'
            : 'Multi-agent control, your phone, the coordinator, kanban, history, notifications and Git.'}
        </p>
      </div>
      <VideoShowcase />
    </section>
  )
}
