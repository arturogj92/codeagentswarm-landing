import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-vs-cursor',
    locale: 'es',
    title: 'Grok Build vs Cursor tras el cambio de nombre',
    metaTitle: 'Grok Build vs Cursor ¿qué cambia en el IDE y la CLI?',
    metaDescription: 'Cursor pasa a ser la app de escritorio de Grok Build. Identifica qué CLI ejecutas y cuándo conviene migrar o mantener Cursor Agent en tus scripts.',
    intro: 'El 30 de noviembre de 2026, Cursor pasó a ser la aplicación de escritorio de Grok Build. Puedes seguir usando el editor. Si también usas la terminal, averigua qué ejecutable usan tus scripts antes de cambiar nada.',
    ctaText: 'Abre una tarea de Cursor Agent junto a una revisión de Codex y comprueba qué archivos ha tocado cada sesión.',
    ctaAgent: 'multi',
    highlightedWords: ['Grok Build', 'Cursor'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-vs-cursor',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
  },
  sections: [
    {
      id: 'categoria',
      title: '¿Qué ha pasado con Cursor?',
      content: [
        {
          type: 'paragraph',
          text: 'El <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">anuncio del 30 de noviembre</a> reúne el editor y la terminal bajo una misma marca. El siguiente paso depende de cómo trabajes.',
        },
        {
          type: 'table',
          headers: ['Qué usas', 'Qué comprobar'],
          rows: [
            ['El IDE de Cursor', 'Abre la app de escritorio de Grok Build. El editor y las sesiones siguen ahí.'],
            ['Una terminal nueva', 'Sigue la <a href="/es/guias/como-usar-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de instalación de Grok Build</a> para usar <code>grok</code>.'],
            ['Un script existente', 'Mira qué ruta resuelve <code>agent</code> y consulta su ayuda. Tras una instalación ese nombre puede abrir otro programa.'],
            ['Cursor Agent en CodeAgentSwarm 2.6.0', 'La <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">integración de Cursor</a> ejecuta <code>cursor-agent acp</code>. La CLI unificada documenta <code>grok agent stdio</code> para ACP.'],
          ],
        },
      ],
    },
    {
      id: 'cuando',
      title: '¿Qué CLI usa mi proyecto?',
      content: [
        {
          type: 'paragraph',
          text: 'En Bash o zsh, lista todas las coincidencias. Si solo tienes una CLI es normal que falte algún nombre.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'type -a grok cursor-agent agent',
        },
        {
          type: 'paragraph',
          text: 'En PowerShell para Windows, mira la columna Source.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok, cursor-agent, agent -All -ErrorAction SilentlyContinue |
  Select-Object Name, CommandType, Source`,
        },
        {
          type: 'paragraph',
          text: 'Consulta la versión y la ayuda de cada programa que reconozcas. Si el proyecto ejecuta <code>cursor-agent acp</code>, necesitas ese subcomando. Que <code>grok --version</code> responda deja esa duda sin resolver.',
        },
      ],
    },
    {
      id: 'migration',
      title: 'Cuándo cambiar de canal',
      content: [
        {
          type: 'paragraph',
          text: 'Si te interesan las novedades de la terminal, sigue las <a href="https://docs.grok.com/build/whats-new" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instrucciones oficiales de migración</a> de la CLI que tienes instalada. En cuentas de empresa, el administrador tiene que unificar los planes antes.',
        },
        {
          type: 'table',
          headers: ['Punto de partida', 'Comando de migración opcional'],
          rows: [
            ['Cursor CLI anterior', '<code>cursor-agent update --channel grok</code>'],
            ['Grok CLI anterior', '<code>grok update --channel unified</code>'],
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Elige solo la fila que corresponde a tu instalación. Termina el trabajo pendiente, apunta la versión anterior y haz una prueba en un proyecto desechable antes de modificar un script compartido. Comprueba el acceso, la primera respuesta y la reanudación por separado.',
        },
        {
          type: 'paragraph',
          text: 'Si quieres revisar un cambio con dos proveedores, conserva la integración que ya funciona y prueba el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio de Git con dos agentes</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Hay que reinstalar el editor Cursor para usar la terminal?',
      answer: 'La terminal tiene su propio instalador. Puedes conservar el editor e instalar la CLI solo si la necesitas.',
    },
    {
      question: '¿Son agent y grok el mismo programa?',
      answer: 'Depende del PATH, los alias y el canal de actualización. Comprueba a dónde apunta cada nombre en la terminal que ejecuta tu proyecto.',
    },
    {
      question: '¿Seguirá funcionando mi cliente ACP si migro?',
      answer: 'Comprueba qué comando inicia el cliente y qué funciones admite. Verifica por separado una conversación nueva y la reanudación de otra.',
    },
  ],
}

export default guide
