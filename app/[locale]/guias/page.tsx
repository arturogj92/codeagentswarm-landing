import { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { getAllGuides } from '@/content/guides'
import { guideDirectory } from '@/content/guides/directory'
import GuidesIndexPage from '@/components/guides/GuidesIndexPage'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Guías de agentes de programación con IA | CodeAgentSwarm'
  const description = 'Configura Claude Code, Codex y otros agentes. Prueba un flujo en paralelo con Git, compara herramientas y sigue tus tareas desde el móvil.'

  return {
    title,
    description,
    alternates: {
      canonical: '/es/guias',
      languages: {
        en: '/en/guides',
        es: '/es/guias',
        'x-default': '/en/guides',
      },
    },
    openGraph: {
      type: 'website',
      url: '/es/guias',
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

export default async function GuiasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  // /guias/ is the Spanish listing only; send other locales to their canonical path
  if (locale !== 'es') {
    permanentRedirect('/en/guides')
  }

  const guides = guideDirectory(getAllGuides('es'))

  return <GuidesIndexPage guides={guides} locale="es" />
}
