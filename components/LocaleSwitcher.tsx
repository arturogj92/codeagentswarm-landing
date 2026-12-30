'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { Globe } from 'lucide-react'

// The marketing and legal routes use the same path in both locales. The
// guides have translated slugs and build their own links in GuidesHeader.
export default function LocaleSwitcher() {
  const language = useTranslations('localeSwitcher')
  const alternate = useLocale() === 'es' ? 'en' : 'es'
  const pathname = usePathname()

  return (
    <Link
      href={pathname || '/'}
      locale={alternate}
      hrefLang={alternate}
      lang={alternate}
      prefetch={false}
      aria-label={language(alternate)}
      title={language(alternate)}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg text-sm font-medium uppercase text-white/80 hover:text-neon-cyan lg:px-3"
    >
      <Globe aria-hidden="true" className="hidden h-4 w-4 sm:block" />
      {alternate}
    </Link>
  )
}
