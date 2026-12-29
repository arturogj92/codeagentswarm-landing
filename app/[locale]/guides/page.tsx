import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { getAllGuides } from '@/content/guides'
import { guideDirectory } from '@/content/guides/directory'
import GuidesIndexPage from '@/components/guides/GuidesIndexPage'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'AI Coding Agent Guides | CodeAgentSwarm'
  const description = 'Set up Claude Code, Codex and other coding agents. Try a parallel Git workflow, compare tools, review changes and follow tasks from your phone.'

  return {
    title,
    description,
    alternates: {
      canonical: '/en/guides',
      languages: {
        en: '/en/guides',
        es: '/es/guias',
        'x-default': '/en/guides',
      },
    },
    openGraph: {
      type: 'website',
      url: '/en/guides',
      title,
      description,
      images: ['/og.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png'],
    },
  }
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  // /guides/ is the English listing only; send other locales to their canonical path
  if (locale !== 'en') {
    permanentRedirect('/es/guias')
  }

  const guides = guideDirectory(getAllGuides('en'))

  return <GuidesIndexPage guides={guides} locale="en" />
}
