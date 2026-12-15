'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function WorksWithSection() {
  const locale = useLocale()
  const es = locale === 'es'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const g = (en: string, esp: string) => (es ? esp : en)
  const guidePath = (enSlug: string, esSlug: string) =>
    es ? `/es/guias/${esSlug}` : `/en/guides/${enSlug}`

  type Tool = { name: string; desc: string; href: string; icon: string; isNew?: boolean; isBeta?: boolean }
  const tools: Tool[] = [
    {
      name: 'Claude Code',
      desc: g(
        'Run several Claude Code sessions in parallel, each on its own task.',
        'Ejecuta varias sesiones de Claude Code en paralelo, cada una en su tarea.'
      ),
      href: guidePath('run-multiple-claude-code-sessions', 'ejecutar-multiples-sesiones-claude-code'),
      icon: '/icons/apps/claude-icon.svg',
    },
    {
      name: 'Codex CLI',
      desc: g(
        'Spin up a Codex agent swarm in full-auto, supervised from one place.',
        'Monta un enjambre de agentes Codex en full-auto, supervisado desde un solo sitio.'
      ),
      href: guidePath('codex-agent-swarm', 'enjambre-de-agentes-codex'),
      icon: '/icons/apps/codex-icon.svg',
    },
    {
      name: 'Antigravity CLI',
      desc: g(
        'Run an Antigravity agent swarm across 8 models, in parallel.',
        'Ejecuta un enjambre de agentes Antigravity con 8 modelos, en paralelo.'
      ),
      href: guidePath('how-to-use-antigravity-cli', 'como-usar-antigravity-cli'),
      icon: '/icons/apps/antigravity-icon.png',
    },
    {
      name: 'OpenCode',
      desc: g(
        'Run an OpenCode agent swarm across any model provider, supervised from one place.',
        'Ejecuta un enjambre de agentes OpenCode con cualquier proveedor de modelos, supervisado desde un solo sitio.'
      ),
      href: guidePath('opencode-agent-swarm', 'enjambre-de-agentes-opencode'),
      icon: '/icons/apps/opencode-icon.svg',
    },
    {
      name: 'Kimi Code',
      desc: g(
        'Run a Kimi Code swarm on Moonshot K3, side by side with the rest.',
        'Monta un enjambre de Kimi Code con K3 de Moonshot, junto al resto.'
      ),
      href: guidePath('kimi-code-agent-swarm', 'enjambre-de-agentes-kimi-code'),
      icon: '/icons/apps/kimi-icon.png',
    },
    {
      name: 'Grok Build',
      desc: g(
        'Run a Grok Build swarm from xAI, supervised next to the other CLIs.',
        'Monta un enjambre de agentes Grok Build (xAI), supervisado junto al resto de CLIs.'
      ),
      href: guidePath('grok-build-agent-swarm', 'enjambre-de-agentes-grok-build'),
      icon: '/icons/apps/grok-icon.svg',
    },
    {
      name: 'Cursor Agent',
      desc: g(
        'Run Cursor Agent CLI through ACP with streaming Chat and visible permissions.',
        'Ejecuta Cursor Agent CLI por ACP con Chat en streaming y permisos visibles.'
      ),
      href: guidePath('cursor-agent-cli-acp-codeagentswarm', 'cursor-agent-cli-acp-codeagentswarm'),
      icon: '/icons/apps/cursor-icon.svg',
      isNew: true,
    },
    {
      name: 'Muse Code',
      desc: g(
        'Run Meta’s Muse Code alongside your other agents. Available in CodeAgentSwarm 2.4.0.',
        'Ejecuta Muse Code de Meta junto a tus otros agentes. Disponible en CodeAgentSwarm 2.4.0.'
      ),
      href: guidePath('how-to-use-muse-code', 'como-usar-muse-code'),
      icon: '/icons/apps/muse-icon.svg',
      isNew: true,
    },
    {
      name: 'Pi coding agent',
      desc: g(
        'Choose your model provider and run Pi in Chat or CLI. Available in CodeAgentSwarm 2.4.0.',
        'Elige tu proveedor de modelos y usa Pi en Chat o CLI. Disponible en CodeAgentSwarm 2.4.0.'
      ),
      href: guidePath('how-to-use-pi-coding-agent', 'como-usar-pi-coding-agent'),
      icon: '/icons/apps/pi-icon.svg',
      isNew: true,
    },
    {
      name: 'Devin CLI',
      desc: g(
        'Use Devin CLI with Chat, model selection and conversation history in CodeAgentSwarm 2.4.0.',
        'Usa Devin CLI con Chat, selección de modelo e historial de conversaciones en CodeAgentSwarm 2.4.0.'
      ),
      href: guidePath('how-to-use-devin-cli', 'como-usar-devin-cli'),
      icon: '/icons/apps/devin-icon.svg',
      isNew: true,
    },
    {
      name: 'GitHub Copilot CLI',
      desc: g(
        'Sign in with GitHub, pick a model and approve each action from Chat. Your monthly Copilot usage sits next to your other agents. New in 2.5.0.',
        'Entra con GitHub, elige modelo y aprueba cada acción desde el Chat. Tu uso mensual de Copilot aparece junto a tus otros agentes. Nuevo en la 2.5.0.'
      ),
      href: guidePath('how-to-use-github-copilot-cli', 'como-usar-github-copilot-cli'),
      icon: '/icons/apps/copilot-icon.svg',
      isNew: true,
      isBeta: true,
    },
    {
      name: 'Cline',
      desc: g(
        'Bring any model provider to the open source Cline CLI, in Chat or the terminal, with history and session spend. New in 2.5.0.',
        'Usa Cline, la CLI open source, con el proveedor de modelos que quieras, en Chat o en la terminal, con historial y gasto por sesión. Nuevo en la 2.5.0.'
      ),
      href: guidePath('how-to-use-cline-cli', 'como-usar-cline-cli'),
      icon: '/icons/apps/cline-icon.svg',
      isNew: true,
      isBeta: true,
    },
  ]

  const umbrellaHref = guidePath('ai-cli-agent-swarm', 'enjambre-de-agentes-cli-ia')

  return (
    <section id="agents" ref={ref} className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 mb-6">
            {g('Works with', 'Funciona con')}
          </span>
          <h2 className="heading-lg mb-4">
            <span className="text-white">{g('Run a swarm of ', 'Monta un enjambre de ')}</span>
            <span className="gradient-text">{g('AI coding agents', 'agentes de código IA')}</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            {g(
              'One workspace for Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI and Cline. Run them in parallel, mix vendors, and watch all of them from one place.',
              'Un espacio de trabajo para Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline. Ejecútalos en paralelo, mezcla proveedores y vigílalos todos desde un sitio.'
            )}
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((tool, i) => {
            const inner = (
              <>
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-3">
                  <img
                    src={tool.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6"
                  />
                </div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <h3 className="text-lg font-semibold text-white group-hover:text-neon-cyan transition-colors">
                    {tool.name}
                  </h3>
                  {tool.isNew && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-neon-cyan/15 text-neon-cyan font-medium">
                      {g('New', 'Nuevo')}
                    </span>
                  )}
                  {tool.isBeta && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-white/70 font-medium uppercase tracking-wide">
                      Beta
                    </span>
                  )}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">{tool.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm text-neon-cyan">
                  {g('Read the guide', 'Ver la guía')}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </>
            )
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
              >
                <Link
                  href={tool.href}
                  className="group flex flex-col h-full rounded-2xl glass border border-white/10 p-5 transition-colors hover:border-neon-cyan/40"
                >
                  {inner}
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link
            href={umbrellaHref}
            className="inline-flex items-center gap-2 text-white/80 hover:text-neon-cyan transition-colors font-medium"
          >
            {g('See how an AI CLI agent swarm works', 'Mira cómo funciona un enjambre de agentes CLI de IA')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
