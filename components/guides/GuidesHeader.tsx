'use client'

import { useRef } from 'react'
import { Globe, Mail, Menu, X } from 'lucide-react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import LogoText from '../LogoText'
import { useGuideDownload } from '@/hooks/useGuideDownload'
import { trackAppDownload } from '@/lib/releases'

type GuideHeaderProps =
  | { slug: string; alternateSlug: string }
  | { slug?: never; alternateSlug?: never }

export default function GuidesHeader({ slug, alternateSlug }: GuideHeaderProps) {
  const t = useTranslations('header')
  const tDownload = useTranslations('guides.downloadCta')
  const language = useTranslations('localeSwitcher')
  const menu = useRef<HTMLDetailsElement>(null)
  const locale = useLocale() === 'es' ? 'es' : 'en'
  const source = slug ? 'guide' : 'guides_index'
  const download = useGuideDownload(locale, `${source}_header`)
  const alternate = locale === 'es' ? 'en' : 'es'
  const directory = alternate === 'es' ? '/guias' : '/guides'
  const translatedPath = alternateSlug ? `${directory}/${alternateSlug}` : directory

  return (
    <header className="fixed left-0 right-0 top-0 z-40 py-3 bg-black/95 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-1">
        <Link href="/" prefetch={false} className="flex min-h-11 items-center gap-2 sm:gap-3">
          <Image
            src="/isotipo.png"
            alt=""
            width={32}
            height={32}
            className="max-[359px]:h-7 max-[359px]:w-7 drop-shadow-lg"
            priority
          />
          <LogoText className="text-xs min-[360px]:text-sm sm:text-base lg:text-lg" />
        </Link>

        <div className="flex shrink-0 items-center gap-1 lg:gap-2">
          <a
            href="mailto:hello@codeagentswarm.com"
            className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-full glass border border-white/10 hover:border-neon-cyan/30 transition-all text-white/70 hover:text-white"
            aria-label={t('contact')}
            title={t('contact')}
          >
            <Mail aria-hidden="true" className="w-4 h-4" />
            <span className="text-sm hidden xl:block">{t('contact')}</span>
          </a>

          {/* Use the editorial alternate, never a translated prefix on the original slug. */}
          <Link
            href={translatedPath}
            locale={alternate}
            hrefLang={alternate}
            lang={alternate}
            prefetch={false}
            aria-label={language(alternate)}
            title={language(alternate)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-1.5 sm:px-3 text-sm text-white/80 hover:text-neon-cyan"
          >
            <Globe aria-hidden="true" className="h-4 w-4" />
            <span className="uppercase sm:hidden">{alternate}</span>
            <span className="hidden sm:inline">{language(alternate)}</span>
          </Link>

          <a
            href={download.href}
            onClick={() => {
              const attribution = { source, position: 'header', ...(slug ? { guide: slug } : {}) }
              window.umami?.track('nav_download_guides', attribution)
              if (download.direct && download.target) trackAppDownload(source, download.target, download.version, attribution)
            }}
            className="hidden lg:block px-5 py-2 rounded-full bg-white hover:bg-neutral-200 transition-colors text-sm font-semibold text-black"
          >
            {tDownload('inlineButton')}
          </a>

          <details
            ref={menu}
            className="group lg:hidden"
            onKeyDown={event => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary
              className="grid h-11 w-11 cursor-pointer list-none place-items-center text-white/80 hover:text-white [&::-webkit-details-marker]:hidden"
              aria-label={locale === 'es' ? 'Menú' : 'Menu'}
              role="button"
            >
              <Menu aria-hidden="true" className="h-6 w-6 group-open:hidden" />
              <X aria-hidden="true" className="hidden h-6 w-6 group-open:block" />
            </summary>
            <nav className="absolute inset-x-0 top-full flex flex-col gap-3 p-5 bg-black border-y border-white/10 shadow-xl">
              <a
                href="mailto:hello@codeagentswarm.com"
                className="flex min-h-11 items-center gap-3 text-base text-white/80 hover:text-neon-cyan"
              >
                <Mail aria-hidden="true" className="w-5 h-5" />
                <span className="[overflow-wrap:anywhere]">hello@codeagentswarm.com</span>
              </a>
              <a
                href={slug ? '#get-codeagentswarm' : `/${locale}#download`}
                className="py-3 px-6 text-center text-black font-semibold rounded-full bg-white hover:bg-neutral-200 transition-colors"
                onClick={() => {
                  if (menu.current) menu.current.open = false
                  window.umami?.track('nav_download_guides', { source, position: 'mobile_menu', ...(slug ? { guide: slug } : {}) })
                }}
              >
                {tDownload('inlineButton')}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
