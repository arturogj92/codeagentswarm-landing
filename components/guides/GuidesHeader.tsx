'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import LocaleSwitcher from '../LocaleSwitcher'
import LogoText from '../LogoText'
import { useGuideDownload } from '@/hooks/useGuideDownload'
import { trackAppDownload } from '@/lib/releases'

export default function GuidesHeader({ slug }: { slug?: string }) {
  const t = useTranslations('header')
  const tDownload = useTranslations('guides.downloadCta')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const locale = useLocale() === 'es' ? 'es' : 'en'
  const source = slug ? 'guide' : 'guides_index'
  const download = useGuideDownload(locale, `${source}_header`)

  return (
    <header className="fixed left-0 right-0 top-0 z-40 py-3 bg-black/95 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="relative">
              <Image
                src="/isotipo.png"
                alt="CodeAgentSwarm Logo"
                width={32}
                height={32}
                className="drop-shadow-lg"
                priority
              />
            </div>
            <LogoText className="text-sm sm:text-base lg:text-lg" />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          className="hidden lg:flex items-center gap-2"
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Contact */}
          <a
            href="mailto:hello@codeagentswarm.com"
            className="flex items-center gap-2 px-3 py-2 rounded-full glass border border-white/10 hover:border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all duration-300 group"
            title={t('contact')}
          >
            <svg
              className="w-5 h-5 text-white/70 group-hover:text-neon-cyan transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            <span className="text-sm text-white/70 group-hover:text-white transition-colors hidden xl:block">
              {t('contact')}
            </span>
          </a>

          {/* Locale Switcher */}
          <LocaleSwitcher />

          {/* Download Free */}
          {/* Starts the detected installer; without one it falls back to the home chooser. */}
          <a
            href={download.href}
            onClick={() => {
              const attribution = { source, position: 'header', ...(slug ? { guide: slug } : {}) }
              window.umami?.track('nav_download_guides', attribution)
              if (download.direct && download.target) trackAppDownload(source, download.target, download.version, attribution)
            }}
            className="relative group px-5 py-2 rounded-full bg-white hover:bg-neutral-200 transition-all duration-300"
          >
            <span className="relative text-sm font-semibold text-black">
              {tDownload('inlineButton')}
            </span>
          </a>
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            className="p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={locale === 'es' ? 'Menú' : 'Menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black border-t border-white/5"
          >
            <nav className="flex flex-col p-6 gap-4">
              {/* Contact */}
              <a
                href="mailto:hello@codeagentswarm.com"
                className="flex items-center gap-3 text-base sm:text-lg text-white/70 hover:text-neon-cyan transition-colors py-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <span className="[overflow-wrap:anywhere]">hello@codeagentswarm.com</span>
              </a>

              {/* Language Switcher */}
              <div className="py-2">
                <LocaleSwitcher />
              </div>

              {/* Guide readers can request the link without losing their place. */}
              <a
                href={slug ? '#get-codeagentswarm' : `/${locale}#download`}
                className="mt-4 py-3 px-6 text-center text-black font-semibold rounded-full bg-white hover:bg-neutral-200 transition-colors"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  if (typeof window !== 'undefined') {
                    window.umami?.track('nav_download_guides', { source, position: 'mobile_menu', ...(slug ? { guide: slug } : {}) })
                  }
                }}
              >
                {tDownload('inlineButton')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
