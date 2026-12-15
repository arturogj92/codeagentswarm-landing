'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { featureClips } from '../featureClips'
import Horizon from './Horizon'
import styles from './swarm.module.css'

function SwarmLights({ es }: { es: boolean }) {
  const [paused, setPaused] = useState(false)
  const label = es ? (paused ? 'Reanudar animación' : 'Pausar animación') : (paused ? 'Resume animation' : 'Pause animation')
  return (
    <>
      <div className={styles.lights} data-paused={paused} aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>
      <button type="button" className={styles.motion} aria-label={label} title={label} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
      </button>
    </>
  )
}

export default function SwarmHero() {
  const es = useLocale() === 'es'
  const t = useTranslations('hero.videos')
  const labels = es
    ? ['Agentes', 'Móvil', 'Coordinador', 'Kanban', 'Historial', 'Avisos', 'Git']
    : ['Agents', 'Mobile', 'Coordinator', 'Kanban', 'History', 'Alerts', 'Git']
  const [selected, setSelected] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause()
    })
    observer.observe(frame.current!)
    return () => observer.disconnect()
  }, [])

  function showClip(index: number) {
    const clip = featureClips[index]
    const v = video.current!
    v.hidden = false
    setSelected(index)
    setFailed(false)
    window.umami?.track('video_thumbnail_click', { video_name: t(`${clip.key}.title`) })
    if (v.src !== clip.src || v.error) v.src = clip.src
    else v.currentTime = 0
    v.play().catch(error => {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') setFailed(true)
    })
    frame.current?.scrollIntoView({ block: 'center' })
  }

  return (
    <div className={styles.swarm}>
      <section className={styles.hero} aria-labelledby="swarm-title">
        <SwarmLights es={es} />
        <a className={styles.beta} href="#pricing">
          <span>{es ? 'Beta abierta' : 'Open beta'}</span>
          {es ? 'Pro gratis al registrarte' : 'Get Pro free when you sign up'} <ArrowRight size={14} />
        </a>
        <h1 id="swarm-title">
          {es
            ? <>Tus agentes de IA,<br />en <span className={styles.parallel}>paralelo</span>.</>
            : <>Run a <span className={styles.word}>swarm</span> of<br />coding agents.</>}
        </h1>
        <p>{es
          ? 'Claude Code crea la API mientras Codex escribe las pruebas. Sigue a ambos desde una sola ventana.'
          : 'Claude Code builds your API while Codex writes the tests. Follow both in one window.'}</p>
        <Horizon pauseDemo={() => video.current?.pause()} />
      </section>

      <section id="feature-videos" className={styles.features} aria-labelledby="feature-heading">
        <div className={styles.frame} ref={frame}>
          {selected === null && (
            <button type="button" className={styles.poster} onClick={() => showClip(0)}>
              <img src="/images/swarm/workspace.webp" width="1920" height="1080" alt="" loading="lazy" />
              <span><Play size={15} fill="currentColor" />{es ? 'Ver control multiagente' : 'See multi-agent control'} <small>{featureClips[0].duration}</small></span>
            </button>
          )}
          <video ref={video} hidden={selected === null} playsInline muted controls preload="none"
            aria-label={selected !== null ? t(`${featureClips[selected].key}.title`) : undefined}
            onError={() => setFailed(true)}
            onEnded={() => selected !== null && window.umami?.track('video_complete', { video_name: t(`${featureClips[selected].key}.title`) })} />
          {failed && <button className={styles.status} onClick={() => showClip(selected ?? 0)}>{es ? 'Reintentar' : 'Retry'}</button>}
        </div>
        <div className={styles.detail}>
          <h2 id="feature-heading">{es ? 'Cada función, en detalle' : 'Explore the features'}</h2>
          <p aria-live="polite">{selected === null
            ? (es ? 'Elige una tarea y mira cómo se hace.' : 'Pick a demo to see how it works.')
            : t(`${featureClips[selected].key}.description`)}</p>
        </div>
        <div className={styles.clips}>
          {featureClips.map((clip, index) => (
            <button type="button" key={clip.key} aria-pressed={selected === index} onClick={() => showClip(index)}>
              <Play size={11} fill="currentColor" /> {labels[index]} <small>{clip.duration}</small>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
