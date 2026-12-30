import { randomInt } from 'node:crypto'
import { connection } from 'next/server'
import { SiteMessages } from '@/i18n/PageMessages'
import HomeContent from './HomeContent'

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const mode = process.env.NEXT_PUBLIC_HOME_HERO
  // Only the two home pages become dynamic during an explicitly enabled test.
  // Choose once on the server so the rendered HTML and hydration always agree.
  if (mode === 'split') await connection()
  const swarm = mode === 'split' ? randomInt(2) === 1 : mode === 'swarm'
  return (
    <SiteMessages params={params}>
      <HomeContent swarm={swarm} />
    </SiteMessages>
  )
}
