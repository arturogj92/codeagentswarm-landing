import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-opencode',
    locale: 'es',
    title: 'Cómo listar, buscar y retomar sesiones de OpenCode',
    metaTitle: 'Historial de OpenCode | Listar, buscar y retomar sesiones',
    metaDescription: 'Recupera una conversación con opencode session list, --continue o --session. Comprueba el proyecto y el worktree o busca una sesión por nombre de archivo.',
    intro: `Ejecuta <code>opencode --continue</code> en tu proyecto para retomar la última sesión. Para recuperar una anterior, usa <code>opencode session list</code>, copia su identificador y ejecuta <code>opencode --session ID</code>. Si ya tienes OpenCode abierto, escribe <code>/sessions</code>.

Si trabajas con varias copias del repositorio, confirma la carpeta antes de pedirle cambios al agente.`,
    ctaText: 'Si recuerdas el archivo pero has olvidado en qué sesión lo cambiaste, búscalo en CodeAgentSwarm. Filtra por proyecto y lee la conversación antes de abrirla de nuevo.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'sesiones'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-14',
    alternateSlug: 'opencode-conversation-history',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'que-es-historial-opencode',
      title: 'Qué comando abre la conversación que buscas',
      content: [
        {
          type: 'table',
          headers: ['Qué recuerdas', 'Qué usar'],
          rows: [
            ['La última sesión', '<code>opencode --continue</code> u <code>opencode -c</code>'],
            ['El título de la sesión', '<code>opencode session list -n 10</code> en el proyecto'],
            ['El identificador exacto', '<code>opencode --session ID</code> u <code>opencode -s ID</code>'],
            [
              'Ya tienes la interfaz de terminal abierta',
              '<code>/sessions</code> en la <a href="https://opencode.ai/docs/cli/tui/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">interfaz de OpenCode</a>',
            ],
            [
              'Un archivo que aparece en un mensaje',
              '<a href="#historial-buscable-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Busca en el texto de la conversación</a> con CodeAgentSwarm.',
            ],
          ],
        },
      ],
    },
    {
      id: 'historial-nativo-opencode',
      title: 'Lista las sesiones del proyecto actual',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta estos comandos en la carpeta del proyecto. La lista muestra primero las sesiones principales con cambios más recientes. OpenCode 2 devuelve hasta 100 por defecto. Cambia el límite con <code>-n</code> o usa <code>--format json</code> para ver los identificadores fuera de la tabla.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `opencode session list -n 10
opencode session list -n 10 --format json`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-resume-session',
          text: 'Retoma una sesión de OpenCode por su identificador',
        },
        {
          type: 'paragraph',
          text: 'Sustituye <code>ID</code> por el valor que acabas de copiar. Abre la misma carpeta que usaste en la sesión original. Si el identificador es nuevo, la CLI puede iniciar otra conversación con él. Si aparece vacía, revisa el identificador.',
        },
        { type: 'code', language: 'bash', code: 'opencode --session ID' },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Consulta las opciones de tu versión con <code>opencode --help</code> y <code>opencode session list --help</code>. Para empezar otra tarea, escribe <code>/new</code> dentro de OpenCode.',
        },
      ],
    },
    {
      id: 'el-problema',
      title: 'Por qué puede faltar una sesión en la lista',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Otro proyecto.</strong> Vuelve al repositorio donde empezaste. En Git, <code>git rev-parse --show-toplevel</code> muestra la raíz de tu copia de trabajo.',
            '<strong>Otro entorno.</strong> Windows y WSL pueden usar carpetas personales distintas. Vuelve al entorno en el que trabajabas.',
            '<strong>Una sesión antigua.</strong> Amplía la lista con <code>opencode session list -n 200</code>.',
            '<strong>Una sesión hija.</strong> La lista muestra las sesiones principales. Busca la conversación que encargó el trabajo al <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">subagente</a>.',
          ],
        },
      ],
    },
    {
      id: 'historial-buscable-codeagentswarm',
      title: 'Busca en el historial de OpenCode con CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Imagina que el total de una compra se redondeaba dos veces. Hay tres conversaciones con títulos parecidos y solo recuerdas que hablaste de <code>roundTotal</code>. Empieza por ese término.',
        },
        {
          type: 'image',
          alt: 'Historial actual con filtros de agente y conversaciones de ejemplo agrupadas por fecha',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Conversaciones de ejemplo de varios proyectos, agrupadas por fecha con indicadores de agente y proyecto.',
          size: 'full',
        },
        { type: 'heading', level: 3, id: 'busqueda-por-contenido', text: 'Busca una frase concreta' },
        {
          type: 'paragraph',
          text: 'Escribe el nombre de la función, un archivo o parte de un error en el historial. Una frase del mensaje puede localizar la conversación aunque el título solo diga «Fallo en el pago».',
        },
        { type: 'heading', level: 3, id: 'filtra-por-proyecto', text: 'Filtra por proyecto' },
        {
          type: 'paragraph',
          text: 'Selecciona el proyecto que contiene el código de pago. Compara la ruta y la fecha con la rama en la que querías trabajar.',
        },
        { type: 'heading', level: 3, id: 'entre-agentes', text: 'Comprueba con qué agente hablaste' },
        {
          type: 'paragraph',
          text: 'Filtra primero por OpenCode. Si también usaste <a href="/es/guias/historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> o Codex para este fallo, quita el filtro de agente y busca la misma frase entre sus conversaciones indexadas.',
        },
        { type: 'heading', level: 3, id: 'retoma-cualquier-terminal', text: 'Lee los últimos mensajes' },
        {
          type: 'paragraph',
          text: 'Comprueba si el agente propuso una solución o si llegó a aplicarla. El siguiente paso depende del estado actual de los archivos.',
        },
      ],
    },
    {
      id: 'como-abrir-historial',
      title: 'Abre el historial desde el espacio de trabajo',
      content: [
        {
          type: 'paragraph',
          text: 'Pulsa el botón de historial de la barra superior. Elige el proyecto, localiza la conversación y abre la vista previa. CodeAgentSwarm lee las conversaciones locales compatibles de OpenCode. Empieza en el equipo donde trabajaste.',
        },
        {
          type: 'image',
          alt: 'Botón Conversation History en la barra del espacio de trabajo actual en modo lista',
          src: '/images/guides/history-button-current.webp',
          caption: 'Abre Conversation History desde la barra superior en cualquier vista. Las sesiones son de ejemplo.',
          size: 'full',
        },
      ],
    },
    {
      id: 'retomar-conversacion-opencode',
      title: 'Reabre la sesión en la carpeta correcta',
      content: [
        {
          type: 'paragraph',
          text: 'Elige la opción de CLI o Chat que aparezca para esa conversación. Antes de pedir cambios, revisa la ruta. En un repositorio con <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">varios worktrees</a>, dos carpetas pueden contener el mismo archivo en ramas distintas.',
        },
        {
          type: 'image',
          alt: 'Vista previa con el menú para reabrir en CLI o Chat desplegado',
          src: '/images/guides/history-reopen-current.webp',
          caption: 'Después de seleccionar una conversación, elige CLI o Chat si el agente lo permite. La conversación es de ejemplo.',
          size: 'full',
        },
      ],
    },
    {
      id: 'por-que-importa',
      title: 'Revisa los archivos después de retomar el trabajo',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git diff --stat HEAD`,
        },
        {
          type: 'paragraph',
          text: 'La conversación cuenta lo que ocurrió entonces. Git muestra la rama y los cambios que hay ahora. Si la rama ha avanzado, pide al agente que lea el archivo actual antes de seguir.',
        },
      ],
    },
    {
      id: 'nativo-vs-codeagentswarm',
      title: 'Cuándo basta con la CLI',
      content: [
        {
          type: 'paragraph',
          text: 'Si conoces el proyecto y el identificador, la <a href="https://opencode.ai/docs/cli/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">CLI de OpenCode</a> te lleva a la sesión. Si recuerdas el fallo y has olvidado el proyecto o el agente, <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> te permite buscar entre las conversaciones locales antes de abrir una.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo retomo la última sesión de OpenCode?',
      answer: 'Ejecuta opencode --continue u opencode -c desde la carpeta del proyecto. Para volver a una conversación anterior, lista las sesiones y copia su identificador.',
    },
    {
      question: '¿Dónde guarda OpenCode el historial?',
      answer: 'En una instalación local habitual, OpenCode usa la base de datos SQLite opencode.db en su directorio de datos. En Linux suele estar en ~/.local/share/opencode/opencode.db, salvo que cambies XDG_DATA_HOME. Usa la CLI para consultar o exportar sesiones.',
    },
    {
      question: '¿Cómo exporto una sesión?',
      answer: 'Copia el identificador y sustituye ID en opencode session export ID. La salida en JSON puede incluir mensajes o código privados. Revísala antes de compartirla y consulta las opciones de tu versión con opencode session export --help.',
    },
  ],
}

export default guide
