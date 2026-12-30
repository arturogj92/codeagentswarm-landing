'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { Check, Copy } from 'lucide-react'

export default function CodeBlock({ code, language }: { code: string; language?: string }) {
  const es = useLocale() === 'es'
  const snippet = useRef<HTMLElement>(null)
  const [state, setState] = useState<'static' | 'ready' | 'copied' | 'manual'>('static')

  useEffect(() => {
    setState('ready')
  }, [])

  useEffect(() => {
    if (state !== 'copied' && state !== 'manual') return
    const timer = window.setTimeout(() => setState('ready'), 3000)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(code)
      setState('copied')
    } catch {
      // Embedded browsers can disable the clipboard. Leave just the example
      // selected for the native copy menu and never claim the write succeeded.
      if (snippet.current) window.getSelection()?.selectAllChildren(snippet.current)
      setState('manual')
    }
  }

  const label = {
    static: '',
    ready: es ? 'Copiar' : 'Copy',
    copied: es ? 'Copiado' : 'Copied',
    manual: es ? 'Copia manual' : 'Copy manually',
  }[state]

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-white/10 bg-dark-900">
      <div className="flex min-h-11 items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] pl-4">
        <span className="font-mono text-xs text-white/65">{language === 'text' && es ? 'texto' : language}</span>
        {state !== 'static' && (
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 px-4 text-sm text-neon-cyan hover:text-white focus-visible:outline focus-visible:-outline-offset-2"
            onClick={copySnippet}
          >
            {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span aria-live="polite">{label}</span>
          </button>
        )}
      </div>
      <pre className="p-4 overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] sm:whitespace-pre">
        <code ref={snippet} className="text-sm text-white/80 font-mono">{code}</code>
      </pre>
    </div>
  )
}
