import { randomInt } from 'node:crypto'
import { connection } from 'next/server'
import HomeContent from './HomeContent'

export default async function Home() {
  const mode = process.env.NEXT_PUBLIC_HOME_HERO
  // Only the two home pages become dynamic during an explicitly enabled test.
  // Choose once on the server so the rendered HTML and hydration always agree.
  if (mode === 'split') {
    await connection()
    return <HomeContent swarm={randomInt(2) === 1} />
  }

  return <HomeContent swarm={mode === 'swarm'} />
}
