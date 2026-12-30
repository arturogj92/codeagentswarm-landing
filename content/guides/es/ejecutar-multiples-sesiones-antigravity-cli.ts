import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ejecutar-multiples-sesiones-antigravity-cli',
    locale: 'es',
    title: 'Cómo ejecutar varias sesiones de Antigravity CLI en paralelo',
    metaTitle: 'Cómo ejecutar varias sesiones de Antigravity CLI en paralelo (2026)',
    metaDescription: 'Supervisa sesiones con agy agentview, comprueba la versión y resuelve el modo de solo lectura. Activa avisos y separa las ediciones en Git.',
    intro: 'Con <code>agy agentview</code> puedes seguir varias conversaciones de Antigravity CLI, localizar la que necesita tu respuesta y aprobar una acción. Requiere la versión 1.6.0 o posterior. En versiones anteriores, abre <code>agy</code> en dos terminales. Si ambas sesiones van a editar archivos, usa carpetas distintas.',
    ctaText: 'Revisa en CodeAgentSwarm el cambio de Antigravity junto a una sesión de Codex o Claude Code. Confirma el proyecto y el commit antes de aprobar la siguiente tarea.',
    ctaAgent: 'antigravity',
    highlightedWords: ['varias sesiones de Antigravity CLI', 'paralelo'],
    publishedAt: '2026-06-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'run-multiple-antigravity-cli-sessions',
    relatedSlug: 'historial-conversaciones-antigravity',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Comprueba tu versión antes de abrir Agent View',
      content: [
        {
          type: 'code',
          language: 'shell',
          code: `agy --version
agy --help`,
        },
        {
          type: 'paragraph',
          text: 'En la versión 1.5.29 que comprobamos en Windows aparecen <code>--conversation</code> y <code>--continue</code>, pero falta <code>agentview</code>. La <a href="https://antigravity.google/docs/cli/agent-view/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Agent View de Google</a> fija el mínimo en 1.6.0 y recomienda 1.6.1 o posterior para el arranque y el acceso sin conexión. Si la terminal no encuentra <code>agy</code>, consulta la <a href="/es/guias/como-usar-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de instalación y PATH</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'agy agentview',
        },
        {
          type: 'table',
          headers: ['Tarea', 'Opción', 'Alcance'],
          rows: [
            ['Buscar una aprobación', '<code>agy agentview</code>', 'Sesiones del servidor compartido'],
            ['Abrir una conversación anterior', '<code>/resume</code>', 'El hilo guardado que elijas'],
            ['Ver los subagentes activos', '<code>/agents</code>', 'La conversación actual'],
          ],
        },
      ],
    },
    {
      id: 'read-only-session',
      title: '¿Por qué aparece una sesión en modo de solo lectura?',
      content: [
        {
          type: 'paragraph',
          text: 'Una terminal independiente puede tener el control de una conversación activa. Es posible que la veas en Recent sin poder aprobar nada desde allí. Vuelve a la terminal original para terminar el turno. Para la próxima tarea, inicia las terminales en el mismo servidor local con <code>agy agentview</code> o <code>agy --server</code> si tu versión lo permite.',
        },
        {
          type: 'paragraph',
          text: 'Abre Needs you y lee el comando, la carpeta y los permisos solicitados. Por ejemplo, al revisar un cliente web rara vez hace falta reescribir la configuración del servidor. Si faltan datos, abre la conversación completa.',
        },
      ],
    },
    {
      id: 'method-terminal-tabs',
      title: 'Ejecuta dos sesiones de agy con archivos separados',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza en la raíz de un repositorio Git con un commit y nombres libres para las carpetas y ramas. Una sesión cambiará la respuesta de una API y la segunda comprobará cómo trata el cliente la respuesta actual.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree add -b api-response ../api-response HEAD
git worktree add -b client-check ../client-check HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-tabs-pros',
          text: 'Abre una terminal por carpeta',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta lo siguiente en la primera pestaña desde la carpeta original. Pide el cambio en la API y una respuesta de ejemplo.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cd ../api-response
git branch --show-current
agy`,
        },
        {
          type: 'paragraph',
          text: 'En la segunda pestaña, también desde la carpeta original, pregunta qué prueba del cliente detectaría la ausencia de un campo.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cd ../client-check
git branch --show-current
agy`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'terminal-tabs-cons',
          text: 'Comprueba qué ve el cliente',
        },
        {
          type: 'paragraph',
          text: 'Deben aparecer las ramas <code>api-response</code> y <code>client-check</code>. Ambas parten del mismo commit, así que la sesión del cliente aún no ve los archivos nuevos de la otra. Pasa al revisor el ejemplo de respuesta o el commit exacto y prueba la integración al combinar los cambios. Consulta <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">qué separan los worktrees de Git</a>.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Vuelve a una sesión o recupera una conversación',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'tmux-pros',
          text: 'Mantén el trabajo activo',
        },
        {
          type: 'paragraph',
          text: 'En versiones compatibles, <code>/detach</code> deja el trabajo en marcha en el servidor local compartido. En Linux, macOS o WSL con <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a>, también puedes ejecutar <code>tmux new-session -s agy-api</code> en la carpeta de la API y abrir <code>agy</code>. Vuelve a esa sesión activa de tmux con el siguiente comando.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'tmux attach-session -t agy-api',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-cons',
          text: 'Recupera un hilo guardado cuando el proceso ya ha terminado',
        },
        {
          type: 'paragraph',
          text: 'Usa <code>/resume</code> en agy o sustituye <code>ID</code> en <code>agy --conversation ID</code>. El comando <code>agy -c</code> elige la conversación más reciente del espacio de trabajo. Si hay dos tareas recientes, comprueba antes el identificador. Consulta la <a href="https://antigravity.google/docs/cli/conversations/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de conversaciones</a> y la <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial</a>.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Revisa Antigravity junto a otro proveedor',
      content: [
        {
          type: 'paragraph',
          text: 'Si todas las tareas usan agy, prueba primero Agent View. Para una revisión entre herramientas, abre el worktree de la API con Antigravity en CodeAgentSwarm y asigna la revisión del cliente a <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> o <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'six-terminals',
          text: 'Sigue el cambio desde la API hasta el cliente',
        },
        {
          type: 'list',
          items: [
            '<span id="dynamic-titles" class="scroll-mt-24">Pon nombre a las dos tareas.</span> Usa el campo de la API y la prueba del cliente para reconocer las dos sesiones en la lista.',
            '<span id="desktop-notifications" class="scroll-mt-24">Elige los avisos.</span> En la CLI, <code>notifications</code> viene desactivado. Puede avisarte de preguntas, aprobaciones y turnos terminados. Si hay duplicados, compara los <a href="https://antigravity.google/docs/cli/reference/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">ajustes de Antigravity CLI</a> con los <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">avisos de CodeAgentSwarm</a>.',
            '<span id="conversation-history" class="scroll-mt-24">Localiza la respuesta de ejemplo.</span> Busca los títulos de Antigravity en CodeAgentSwarm 2.6.0. Si el campo solo aparece en un mensaje, prueba <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View</a> con <code>agy agentview</code> a partir de la versión 1.6.0.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'task-board',
          text: 'Deja instrucciones que se puedan reproducir',
        },
        {
          type: 'paragraph',
          text: 'Anota en la tarjeta de Kanban el commit de la API y la respuesta esperada del cliente. <span id="turbo-mode" class="scroll-mt-24">Mantén la revisión en modo de solo lectura.</span> <span id="file-diffs" class="scroll-mt-24">Comprueba los dos diffs</span> por si se modificaron datos de prueba compartidos antes de probar la integración.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Elige cómo organizar la próxima tarea',
      content: [
        {
          type: 'table',
          headers: ['Necesidad', 'Por dónde empezar'],
          rows: [
            ['<span id="compare-cost" class="scroll-mt-24">Cuota compartida</span>', 'Consulta <code>/usage</code> y los <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">límites del plan</a> de la cuenta.'],
            ['<span id="compare-setup" class="scroll-mt-24">Versión anterior</span>', 'Abre agy en dos worktrees y aprueba desde las terminales originales.'],
            ['<span id="compare-notifications" class="scroll-mt-24">Aprobaciones pendientes</span>', 'Abre Needs you en el mismo servidor compartido.'],
            ['<span id="compare-history" class="scroll-mt-24">Trabajo guardado</span>', 'Usa <code>/resume</code> y verifica el espacio de trabajo.'],
            ['<span id="compare-mixing" class="scroll-mt-24">Varios proveedores</span>', 'Revisa las sesiones y los cambios de sus proyectos en CodeAgentSwarm.'],
            ['<span id="compare-learning" class="scroll-mt-24">Solo Antigravity</span>', 'Prueba Agent View si tu versión lo admite.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Por qué no aparece agy agentview?',
      answer: 'Consulta agy --version. Agent View requiere Antigravity CLI 1.6.0 o posterior. Google recomienda al menos la 1.6.1 para el arranque. En versiones anteriores puedes usar varias pestañas.',
    },
    {
      question: '¿Puedo aprobar cualquier acción desde Agent View?',
      answer: 'El control en directo requiere sesiones del mismo servidor compartido. Una conversación independiente puede aparecer en modo de solo lectura. Vuelve a la terminal original.',
    },
    {
      question: '¿Antigravity CLI puede enviar avisos de escritorio?',
      answer: 'Sí. Activa notifications en la configuración de la CLI y comprueba los permisos del terminal y el sistema operativo. Viene desactivado por defecto.',
    },
    {
      question: '¿Dos sesiones de agy comparten archivos?',
      answer: 'Sí, cuando trabajan en la misma carpeta. Usa worktrees distintos para las ediciones independientes y comprueba los cambios en conjunto antes de fusionar.',
    },
  ],
}

export default guide
