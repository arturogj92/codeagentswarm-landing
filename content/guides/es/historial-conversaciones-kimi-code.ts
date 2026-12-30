import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-kimi-code',
    locale: 'es',
    title: 'Cómo buscar, nombrar y retomar sesiones de Kimi Code',
    metaTitle: 'Historial de Kimi Code y cómo retomar una sesión por ID',
    metaDescription: 'Abre el selector de Kimi, pon nombre al chat con /title y comprueba la carpeta del proyecto y los datos que incluye una exportación.',
    intro: 'Ejecuta <code>kimi --session</code> para elegir una conversación guardada. Usa <code>kimi --continue</code> para retomar la última de esta carpeta. Dentro de Kimi Code, escribe <code>/sessions</code> o <code>/resume</code> cuando el agente esté libre.',
    ctaText: 'Pon un título descriptivo a la sesión de Kimi. En CodeAgentSwarm, búscala por proyecto y compárala con el hilo local de Codex o Claude Code sobre ese cambio.',
    ctaAgent: 'kimi-code',
    highlightedWords: ['Kimi Code', 'historial', 'reanudar'],
    publishedAt: '2026-07-18',
    updatedAt: '2026-12-30',
    alternateSlug: 'kimi-code-conversation-history',
    relatedSlug: 'ejecutar-multiples-sesiones-kimi-code',
  },
  sections: [
    {
      id: 'respuesta-rapida',
      title: '¿La última sesión o un ID concreto?',
      content: [
        {
          type: 'table',
          headers: ['Objetivo', 'Comando'],
          rows: [
            ['Elegir una sesión', '<code>kimi --session</code>'],
            ['Retomar un ID guardado', '<code>kimi --session ID</code>'],
            ['Última sesión de esta carpeta', '<code>kimi --continue</code>'],
            ['Asignar un título dentro de Kimi', '<code>/title shipping-threshold</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Sustituye <code>ID</code> por el identificador guardado. Contrastamos las opciones con la ayuda de Kimi Code 0.36.1 en Windows y con la <a href="https://www.kimi.com/code/docs/en/kimi-code-cli/guides/sessions.html" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de sesiones</a>.',
        },
      ],
    },
    {
      id: 'flags-de-reanudar',
      title: 'Por qué puede abrirse otra conversación con --continue',
      content: [
        {
          type: 'paragraph',
          text: 'El directorio de trabajo determina cuál es la última sesión. Una segunda copia del proyecto puede tener otra conversación más reciente. Compara <code>git worktree list</code> con tu carpeta y abre el selector en la original. Elige entre <code>--continue</code> y <code>--session</code> en cada comando.',
        },
      ],
    },
    {
      id: 'nombrar-con-title',
      title: 'Usa /title antes de cambiar de proyecto',
      content: [
        {
          type: 'paragraph',
          text: 'Cuando el agente esté libre, pon al hilo un nombre concreto como <code>/title shipping-threshold-5000</code>. Para comprobarlo, escribe <code>/title</code> sin argumentos. Si tienes <a href="/es/guias/ejecutar-multiples-sesiones-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">dos sesiones de Kimi</a>, incluye en cada título la tarea o el nombre de la prueba.',
        },
      ],
    },
    {
      id: 'donde-vive-el-historial',
      title: 'Dónde guarda Kimi Code las conversaciones locales',
      content: [
        {
          type: 'paragraph',
          text: 'Revisa <code>$KIMI_CODE_HOME/sessions/</code>, normalmente <code>~/.kimi-code/sessions/</code>. Kimi agrupa las sesiones por directorio de trabajo. En la raíz del perfil, <code>session_index.jsonl</code> relaciona los identificadores con sus carpetas.',
        },
        {
          type: 'list',
          items: [
            '<code>state.json</code> contiene detalles como el título.',
            '<code>agents/main/wire.jsonl</code> registra los eventos del agente principal. Los subagentes pueden tener archivos propios.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Conserva estos archivos intactos. Si moviste el repositorio, revisa la ruta y el perfil originales antes de intentar recuperar un hilo.',
        },
      ],
    },
    {
      id: 'donde-duele',
      title: 'Qué incluye una exportación de Kimi',
      content: [
        {
          type: 'paragraph',
          text: 'Consulta <code>kimi export --help</code> antes de exportar. El ZIP de la sesión puede incluir registros de diagnóstico. La opción documentada <code>--no-include-global-log</code> excluye el registro global. Revisa el archivo en privado porque aún puede contener instrucciones y código confidencial.',
        },
      ],
    },
    {
      id: 'historial-buscable-codeagentswarm',
      title: 'Qué busca CodeAgentSwarm en las sesiones de Kimi',
      content: [
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0, usa Conversation History para filtrar por proyecto y buscar el título visible. <code>shipping-threshold-5000</code> puede llevarte a la sesión correcta. El número 490 de una respuesta posterior de Kimi no aparecerá si falta en el título.',
        },
        {
          type: 'paragraph',
          text: 'Abre el resultado para leer los mensajes disponibles. Consulta las <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">opciones de búsqueda de los 12 agentes</a> para distinguir la búsqueda por título de la búsqueda en mensajes.',
        },
      ],
    },
    {
      id: 'nativo-vs-codeagentswarm',
      title: 'Antes de pedir a Kimi que continúe',
      content: [
        {
          type: 'paragraph',
          text: 'Lee el último resultado y ejecuta <code>git status --short --branch</code>. Una sesión retomada puede describir un cambio que alguien ya confirmó o revirtió. Para empezar en un repositorio nuevo, sigue la <a href="/es/guias/como-usar-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de configuración de Kimi</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo elegir una sesión de Kimi sin conocer el ID?',
      answer: 'Sí. Ejecuta kimi --session sin argumentos o usa /sessions dentro de Kimi cuando el agente esté libre.',
    },
    {
      question: '¿Cambiar el título mueve la sesión a otro proyecto?',
      answer: 'No. El título ayuda a identificar la conversación. Comprueba el directorio de trabajo original cuando la retomes.',
    },
  ],
}

export default guide
