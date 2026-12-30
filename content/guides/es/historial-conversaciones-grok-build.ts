import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-grok-build',
    locale: 'es',
    title: 'Cómo buscar y retomar sesiones de Grok Build',
    metaTitle: 'Historial de Grok Build y cómo buscar y retomar sesiones',
    metaDescription: 'Lista sesiones de Grok Build, busca por el primer mensaje o por el resumen y retoma por ID. Comprueba por qué puede faltar una respuesta posterior.',
    intro: 'Ejecuta <code>grok --continue</code> en el proyecto para retomar la última conversación. Para una anterior, usa <code>grok sessions list</code> y después <code>grok --resume ID</code>. Estos comandos corresponden a Grok Build, la CLI de programación.',
    ctaText: 'Mantén a la vista Grok Build y las pruebas. Encuentra el título en CodeAgentSwarm y revisa los cambios antes de retomar el hilo.',
    ctaAgent: 'grok-build',
    highlightedWords: ['historial', 'Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-30',
    alternateSlug: 'grok-build-conversation-history',
    relatedSlug: 'como-usar-grok-build',
  },
  sections: [
    {
      id: 'cli-resume',
      title: 'Cómo encontrar una sesión anterior de Grok Build',
      content: [
        {
          type: 'paragraph',
          text: 'Si ya estás en Grok Build, usa <code>/resume</code> para elegir un hilo reciente del espacio de trabajo. Con <code>/rename</code> puedes dar un nombre reconocible a la sesión actual. Consulta la <a href="https://docs.grok.com/build/features/sessions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de sesiones de Grok Build</a>.',
        },
        {
          type: 'paragraph',
          text: 'Empieza por las palabras de tu primera consulta. Si empezaste preguntando por el envío, prueba esta búsqueda.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `grok sessions list
grok sessions search "envío" --limit 10`,
        },
        {
          type: 'paragraph',
          text: 'Comprobamos <code>grok sessions search --help</code> en Grok Build 1.0.112 para Windows. El comando busca en resúmenes y consultas iniciales. Por defecto devuelve hasta 20 resultados. Si el importe solo figura en una respuesta posterior, puede que no aparezca.',
        },
        {
          type: 'paragraph',
          text: 'Copia el identificador del resultado correcto y sustituye <code>ID</code> en el comando. <code>--resume</code> también admite títulos. Usa el ID si dos sesiones tienen nombres parecidos.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'grok --resume ID',
        },
      ],
    },
    {
      id: 'storage',
      title: 'Revisa la carpeta original antes de retomar',
      content: [
        {
          type: 'paragraph',
          text: 'Comprueba el directorio y la rama con <code>git rev-parse --show-toplevel</code> y <code>git status --short --branch</code>. Si tienes dos árboles de trabajo del mismo repositorio, <code>--continue</code> puede elegir un hilo distinto en cada carpeta.',
        },
        {
          type: 'paragraph',
          text: 'El formato local que reconoce el lector de CodeAgentSwarm 2.6.0 usa carpetas bajo <code>~/.grok/sessions/</code> con un archivo <code>summary.json</code>. Si necesitas una copia para leer, consulta <code>grok export --help</code>. Revisa el Markdown en privado antes de compartirlo.',
        },
      ],
    },
    {
      id: 'cas-history',
      title: 'Cómo comparar un hilo de Grok Build con una prueba de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0, filtra Conversation History por proyecto y busca el título de Grok Build. Abre la fila para ver los mensajes disponibles. Después busca en ese proyecto un texto de la prueba de Codex. La <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">tabla de búsqueda por agente</a> explica por qué cambian los resultados entre títulos y mensajes.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Se retoma una sesión con grok --session-id?',
      answer: 'Usa grok --resume ID para continuar una conversación guardada. En Grok Build 1.0.112, --session-id indica un UUID para una conversación nueva.',
    },
    {
      question: '¿Puedo probar otra solución en un hilo separado?',
      answer: 'Usa grok --resume ID --fork-session para crear otra sesión con un ID distinto. Revisa la carpeta de trabajo antes de editar archivos.',
    },
  ],
}

export default guide
