'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, Download, Mail, Play, RotateCcw, X } from 'lucide-react'
import { useGuideDownload } from '@/hooks/useGuideDownload'
import { cdnVideo } from '@/lib/cdn'
import { currentFilm, filmScript, filmTest, phoneQuery, type Film } from '@/lib/homeFilm'
import { osOfTarget, trackAppDownload } from '@/lib/releases'
import MobileEmailPanel from '../MobileEmailPanel'
import HomeExposure from './HomeExposure'
import styles from './swarm.module.css'

type Panel = 'film' | 'end' | 'email'
type Format = 'vertical' | 'horizontal'

function DownloadLink({ position, close }: { position: 'hero' | 'film_end'; close?: () => void }) {
  const locale = useLocale() === 'es' ? 'es' : 'en'
  const t = useTranslations('guides.downloadCta')
  const download = useGuideDownload(locale, position === 'hero' ? 'home_hero' : 'home_film_end')
  const target = download.direct ? download.target : null
  const os = target && osOfTarget(target)
  const click = () => {
    if (position === 'hero') window.umami?.track('hero_claim_access_click', { direct: String(Boolean(target)) })
    if (position === 'film_end' && target) window.umami?.track('horizon_end_download', { locale, target })
    if (target) trackAppDownload('home', target, download.version, { source: 'home', position })
    close?.()
  }
  return (
    <div className={styles.install}>
      <a href={target ? download.href : '#download'} className={styles.primary} onClick={click}>
        {os ? <img src={`/icons/${os === 'mac' ? 'apple' : os}-logo.png`} width="18" height="18" alt="" /> : <Download size={18} />}
        {os ? t(`${os}Button`) : locale === 'es' ? 'Descargar gratis' : 'Download free'}
      </a>
      {target && <a className={styles.other} href="#download" onClick={() => {
        window.umami?.track('hero_other_platforms_click', { position })
        close?.()
      }}>{t('otherPlatforms')}</a>}
    </div>
  )
}

export default function Horizon({ pauseDemo }: { pauseDemo: () => void }) {
  const locale = useLocale() === 'es' ? 'es' : 'en'
  const es = locale === 'es'
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const format = useRef<Format>('horizontal')
  const milestone = useRef(0)
  // Only picks which captions to load: the picture is already right before React wakes up.
  const [film, setFilm] = useState<Film>('core')
  const [exposure, setExposure] = useState<string | null>(null)
  useEffect(() => {
    const chosen = currentFilm()
    setFilm(chosen)
    // Phones always get the Core film, so they are not part of the comparison.
    if (filmTest && !window.matchMedia(phoneQuery).matches) setExposure(`home_film_v1_${chosen}`)
  }, [])
  const [panel, setPanel] = useState<Panel | null>(null)
  const [offerEmail, setOfferEmail] = useState(false)
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(false)

  const track = (name: string, extra: Record<string, string | number> = {}) => {
    window.umami?.track(`horizon_${name}`, { locale, format: format.current, film: currentFilm(), ...extra })
  }

  function play(replay = false) {
    const v = video.current!
    // Reveal before play() to keep the media gesture valid on touch devices.
    v.hidden = false
    setPanel('film')
    setFailed(false)
    setLoading(true)
    milestone.current = 0
    // Keep playback in the click gesture on iOS. Never put an MP4 URL in initial markup.
    if (!v.getAttribute('src') || v.error) {
      v.src = cdnVideo(currentFilm() === 'panel'
        ? `panel-${locale}-horizontal-v1.mp4`
        : `core-horizon-${locale}-${format.current}-v1.mp4`)
    } else {
      v.currentTime = 0
    }
    if (replay) track('replay')
    v.play().catch(error => {
      if (!dialog.current?.open || error.name === 'AbortError') return
      setLoading(false)
      if (error.name === 'NotAllowedError') v.focus()
      else setFailed(true)
    })
  }

  function open(emailOnly: boolean) {
    const mobile = window.matchMedia(phoneQuery).matches
    format.current = mobile && window.matchMedia('(orientation:portrait)').matches ? 'vertical' : 'horizontal'
    setOfferEmail(emailOnly || mobile)
    pauseDemo()
    dialog.current!.showModal()
    if (emailOnly) {
      setPanel('email')
      track('email_open')
    } else {
      track('open')
      play()
    }
  }

  function close() {
    dialog.current?.close()
  }

  function reset() {
    const v = video.current!
    if (panel === 'film') track('close', { seconds: Math.floor(v.currentTime) })
    v.pause()
    v.removeAttribute('src')
    v.load()
    setPanel(null)
  }

  const watch = es ? 'Ver en acción' : 'See it in action'
  const email = es ? 'Enviarme el enlace por correo' : 'Email me the download link'
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: filmScript }} />
      <HomeExposure event={exposure} />
      <div className={styles.actions}>
        <DownloadLink position="hero" />
        <button type="button" className={styles.watch} onClick={() => open(false)} aria-haspopup="dialog">
          <picture>
            <source media="(max-width:767px), (pointer:coarse) and (hover:none) and (max-width:1024px)" srcSet="/images/swarm/keys-mobile.webp" />
            <img src="/images/swarm/keys.webp" width="256" height="144" alt="" fetchPriority="high" />
          </picture>
          <img className={styles.panel} src="/images/swarm/panel.webp" width="256" height="144" alt="" loading="lazy" />
          <span className={styles.spot}><Play size={14} fill="currentColor" /></span>
          <span className={styles.watchCopy}><b><Play size={16} fill="currentColor" />{watch}</b><small>0:33</small></span>
        </button>
        <button type="button" className={styles.mailLink} onClick={() => open(true)} aria-haspopup="dialog">
          <Mail size={17} /> {email}
        </button>
      </div>
      <dialog ref={dialog} data-horizon="" className={styles.cinema} aria-label={panel === 'email' ? email : watch}
        onClose={reset} onClick={e => { if (e.target === e.currentTarget) close() }}>
        <div className={styles.stage}>
          <button type="button" ref={closeButton} className={styles.close} onClick={close} aria-label={es ? 'Cerrar' : 'Close'}><X size={20} /></button>
          <video ref={video} hidden={panel !== 'film'} controls playsInline preload="none" aria-label="CodeAgentSwarm"
            onWaiting={() => setLoading(true)}
            onCanPlay={() => setLoading(false)}
            onPlaying={() => {
              setLoading(false)
              if (milestone.current === 0) { milestone.current = 1; track('play') }
            }}
            onTimeUpdate={({ currentTarget: v }) => {
              if (!v.duration || !milestone.current || v.seeking) return
              const pct = Math.floor(v.currentTime / v.duration * 4) * 25
              if (pct > milestone.current && pct < 100) {
                milestone.current = pct
                track('progress', { pct })
              }
            }}
            onEnded={() => {
              if (video.current && document.fullscreenElement === video.current) {
                void document.exitFullscreen().catch(() => {})
              }
              track('complete')
              setPanel('end')
              closeButton.current?.focus({ preventScroll: true })
            }}
            onError={e => {
              if (!e.currentTarget.hasAttribute('src')) return
              track('error', { code: e.currentTarget.error?.code || 0 })
              setFailed(true)
              setLoading(false)
            }}>
            <track kind="captions" src={`/images/swarm/${film}-${locale}.vtt`} srcLang={locale} label={es ? 'Español' : 'English'} />
          </video>
          {panel === 'film' && (loading || failed) && <div className={styles.status} role="status">
            {failed ? (
              <div className={styles.failure}>
                <p>{es ? 'No se ha podido reproducir el vídeo.' : 'The video could not play.'}</p>
                <button type="button" onClick={() => play()}>{es ? 'Reintentar' : 'Try again'}</button>
                {offerEmail ? (
                  <button type="button" onClick={() => {
                    track('fallback', { action: 'email' })
                    setPanel('email')
                    closeButton.current?.focus({ preventScroll: true })
                  }}>{email}</button>
                ) : (
                  <a href="#download" onClick={() => {
                    track('fallback', { action: 'download' })
                    close()
                  }}>{es ? 'Ir a descargas' : 'Go to downloads'}</a>
                )}
              </div>
            ) : es ? 'Cargando vídeo…' : 'Loading video…'}
          </div>}
          {(panel === 'end' || panel === 'email') && (
            <div className={styles.outro}>
              <div className={styles.mark} aria-hidden="true" />
              {offerEmail ? (
                <>
                  <h2>{es ? 'Pruébalo en tu ordenador.' : 'Try it on your computer.'}</h2>
                  <p>{es ? 'Recibe el enlace de descarga para Mac, Windows o Linux.' : 'Get the download link for Mac, Windows or Linux.'}</p>
                  <div className={styles.emailForm}>
                    <MobileEmailPanel compact film position={panel === 'end' ? 'film_end' : 'hero'} />
                  </div>
                </>
              ) : (
                <>
                  <h2>{es ? 'Pon a trabajar a tus agentes.' : 'Put your agents to work.'}</h2>
                  <p>{es ? 'Regístrate y usa Pro gratis durante la beta.' : 'Sign up for free Pro access during the beta.'}</p>
                  <DownloadLink position="film_end" close={close} />
                </>
              )}
              <div className={styles.more}>
                {panel === 'end' && <button type="button" onClick={() => play(true)}><RotateCcw size={16} />{es ? 'Volver a ver' : 'Replay'}</button>}
                <a href="#feature-videos" onClick={() => { track('features', { from: panel }); close() }}>
                  {es ? 'Ver funciones' : 'Explore features'} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
