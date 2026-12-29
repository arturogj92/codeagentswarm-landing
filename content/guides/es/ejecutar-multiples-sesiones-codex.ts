import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ejecutar-multiples-sesiones-codex',
    locale: 'es',
    title: 'Cómo ejecutar varias sesiones de Codex CLI a la vez',
    metaTitle: 'Cómo ejecutar varias sesiones de Codex CLI a la vez (3 métodos, 2026)',
    metaDescription: 'Abre dos sesiones de Codex CLI con worktrees de Git, cambia de hilo con codex agents y recupera una conversación por ID. Compara pestañas, tmux y escritorio.',
    intro: 'Abre dos pestañas de terminal en tu repositorio Git. Ejecuta <code>codex --worktree</code> en cada una para separar las ediciones o <code>codex</code> en ambas para compartir los archivos. En versiones recientes puedes cambiar de sesión con <code>codex agents</code> y recuperar un hilo guardado con <code>codex resume</code>.',
    ctaText: 'Abre dos proyectos de Codex en CodeAgentSwarm. Comprueba el nombre del proyecto y sus cambios cuando una sesión te pida aprobación.',
    ctaAgent: 'codex',
    highlightedWords: ['varias sesiones de Codex CLI', 'a la vez'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'run-multiple-codex-sessions',
    relatedSlug: 'enjambre-de-agentes-codex',
  },
  sections: [
    {
      id: 'respuesta-corta',
      title: 'Comprueba qué admite tu versión',
      content: [
        {
          type: 'paragraph',
          text: 'En Windows, la ayuda de Codex 0.177.4 incluye <code>--worktree</code>, <code>-C</code>, <code>agents</code>, <code>resume</code> y <code>fork</code>. Compara tu versión con la <a href="https://learn.chatgpt.com/docs/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de Codex CLI</a>. Si el primer comando falla porque Codex no está instalado, consulta la <a href="/es/guias/como-usar-codex-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de instalación</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `codex --version
codex --help
codex resume --help`,
        },
        {
          type: 'table',
          headers: ['Objetivo', 'Comando', 'Resultado'],
          rows: [
            ['Conversación nueva', '<code>codex</code>', 'Empieza en la carpeta actual'],
            ['Editar por separado', '<code>codex --worktree</code>', 'Crea un worktree de Git para una sesión local nueva'],
            ['Usar una carpeta existente', '<code>codex -C ../docs-copy</code>', 'Empieza en una carpeta ya creada'],
            ['Cambiar de hilo', '<code>codex agents</code>', 'Abre el selector de sesiones'],
            ['Retomar el trabajo', '<code>codex resume</code>', 'Abre la lista de conversaciones'],
            ['Probar otra solución', '<code>codex fork</code>', 'Inicia un hilo nuevo a partir de uno anterior'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si quieres que un hilo delegue la investigación y reúna las respuestas, prueba la <a href="/es/guias/enjambre-de-agentes-codex#review-prompt" class="text-neon-cyan hover:text-neon-purple transition-colors">revisión con dos subagentes</a>.',
        },
      ],
    },
    {
      id: 'metodo-ventanas-terminal',
      title: 'Método 1. Abre dos worktrees con nombre en pestañas de terminal',
      content: [
        {
          type: 'paragraph',
          text: 'Elige esta opción si quieres nombres de carpeta estables o tu CLI carece de <code>--worktree</code>. Parte de un repositorio con un commit y elige nombres de ramas y carpetas que estén libres. Ambas carpetas parten del commit actual. Los cambios sin confirmar quedan en la original.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree add -b docs-copy ../docs-copy HEAD
git worktree add -b api-review ../api-review HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'ventanas-terminal-ventajas',
          text: 'Inicia una sesión desde cada pestaña',
        },
        {
          type: 'paragraph',
          text: 'En la primera pestaña, ejecuta este comando desde la carpeta original y pide a Codex que actualice un ejemplo del README.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../docs-copy',
        },
        {
          type: 'paragraph',
          text: 'Abre otra pestaña en la carpeta original. Pide a esta sesión que compruebe la firma de la API en el mismo commit sin editar archivos.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../api-review',
        },
        {
          type: 'heading',
          level: 3,
          id: 'ventanas-terminal-desventajas',
          text: 'Confirma que las dos sesiones están separadas',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../docs-copy status --short --branch
git -C ../api-review status --short --branch`,
        },
        {
          type: 'paragraph',
          text: 'Ejecuta estas comprobaciones desde la raíz original. Deben aparecer <code>docs-copy</code> y <code>api-review</code>. Dos sesiones en una carpeta comparten los cambios de rama y archivos generados. Incluso con worktrees pueden usar el mismo puerto o la misma base de datos.',
        },
      ],
    },
    {
      id: 'resume-by-id',
      title: 'Cómo recuperar la sesión correcta de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'El selector filtra por carpeta de forma predeterminada. Vuelve al worktree de la sesión o ejecuta este comando para incluir otras carpetas. Comprueba la ruta y el título juntos.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex resume --all',
        },
        {
          type: 'paragraph',
          text: 'Si guardaste el identificador, sustituye <code>SESSION_ID</code> en <code>codex resume SESSION_ID</code>. Con <code>codex fork SESSION_ID</code> abres otra conversación que parte del mismo hilo. Si llevas varias sesiones, <code>--last</code> puede retomar otra tarea.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'El historial y los archivos se conservan por separado. Antes de retirar un worktree, revisa los cambios y guarda en Git lo que necesites. Retomar una conversación no recupera archivos eliminados.',
        },
      ],
    },
    {
      id: 'metodo-tmux',
      title: 'Método 2. Mantén dos ventanas abiertas con tmux',
      content: [
        {
          type: 'paragraph',
          text: 'En Linux, macOS o WSL con <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a>, usa las dos carpetas del método 1. Ejecuta el bloque desde la raíz original, fuera de tmux y con un nombre de sesión libre.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `tmux new-session -d -s docs-check -n docs -c "$PWD/../docs-copy"
tmux new-window -t docs-check -n api -c "$PWD/../api-review"
tmux attach-session -t docs-check`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-ventajas',
          text: 'Vuelve a una sesión en marcha',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta <code>codex</code> en cada ventana. Si te desconectas, repite el último comando mientras el servidor de tmux y el equipo sigan activos. Tras reiniciar el equipo, busca el hilo guardado con <code>codex resume</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-desventajas',
          text: 'Averigua por qué falta un aviso',
        },
        {
          type: 'paragraph',
          text: 'Codex puede emitir avisos al terminar un turno o pedir aprobación. Revisa <code>tui.notifications</code> y <code>tui.notification_condition</code> en los <a href="https://learn.chatgpt.com/docs/config-file/config-advanced" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">ajustes de avisos de Codex</a>. Prueba primero fuera de tmux. El terminal, el foco de la ventana y el multiplexor pueden influir.',
        },
      ],
    },
    {
      id: 'metodo-codeagentswarm',
      title: 'Método 3. Sigue los proyectos en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Añade <code>docs-copy</code> y <code>api-review</code> como proyectos separados y abre Codex en cada uno. Llama a las sesiones «Actualizar README» y «Revisar API». También puedes usar <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> para la revisión.',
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
          id: 'seis-terminales',
          text: 'Sigue un cambio entre ambos proyectos',
        },
        {
          type: 'list',
          items: [
            '<span id="titulos-dinamicos" class="scroll-mt-24">Lee el proyecto y la actividad actual.</span> Las dos sesiones pueden usar el mismo modelo.',
            '<span id="notificaciones-escritorio" class="scroll-mt-24">Abre la sesión que pide aprobación.</span> Confirma que el comando forma parte de su tarea.',
            '<span id="historial-conversaciones" class="scroll-mt-24">Busca en el historial</span> el nombre del método para recuperar la firma que comprobó el revisor.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'tablero-tareas',
          text: 'Cierra la revisión tras comprobar la evidencia',
        },
        {
          type: 'paragraph',
          text: 'Anota en una tarjeta de Kanban el ejemplo, la firma esperada y el commit revisado. <span id="turbo-mode" class="scroll-mt-24">Limita los permisos del revisor.</span> <span id="diffs-archivos" class="scroll-mt-24">Examina ambos diffs.</span> Solo debe haber cambios en la documentación. La <a href="/es/guias/interfaz-grafica-codex#review-a-commit" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de revisión visual</a> muestra cómo comprobar un commit.',
        },
      ],
    },
    {
      id: 'comparativa',
      title: '¿Qué método te conviene?',
      content: [
        {
          type: 'table',
          headers: ['Necesidad', 'Primera opción'],
          rows: [
            ['<span id="comparar-coste" class="scroll-mt-24">Cuota compartida</span>', 'Las sesiones de un plan pueden consumir la misma <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">cuota de Codex</a>.'],
            ['<span id="comparar-configuracion" class="scroll-mt-24">Dos tareas locales</span>', 'Empieza con pestañas y <code>--worktree</code>.'],
            ['<span id="comparar-notificaciones" class="scroll-mt-24">Avisos de turno</span>', 'Prueba primero los avisos del terminal.'],
            ['<span id="comparar-historial" class="scroll-mt-24">Un hilo guardado</span>', 'Usa <code>codex resume --all</code> y confirma la carpeta.'],
            ['<span id="comparar-supervision" class="scroll-mt-24">Varios proveedores</span>', 'Utiliza CodeAgentSwarm para comparar los cambios y las solicitudes pendientes.'],
            ['<span id="comparar-aprendizaje" class="scroll-mt-24">Reconexión por SSH</span>', 'Usa tmux si el equipo remoto sigue encendido.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo abrir dos sesiones de Codex en un repositorio?',
      answer: 'Sí. Dos sesiones en la misma carpeta comparten archivos. Para separar las ediciones, inicia cada una con codex --worktree o usa codex -C con dos worktrees existentes.',
    },
    {
      question: '¿Cómo cambio entre sesiones activas de Codex CLI?',
      answer: 'Con una versión reciente y el servidor compartido, ejecuta codex agents o usa las pestañas de tu terminal. Para ver hilos guardados en otras carpetas, usa codex resume --all.',
    },
    {
      question: '¿Pierdo el chat al cerrar la terminal?',
      answer: 'Codex puede recuperar conversaciones guardadas localmente. Comprueba la cuenta, la carpeta y el identificador del hilo. Es posible que una sesión efímera carezca de historial.',
    },
    {
      question: '¿Una sesión nueva incluye más cuota de Codex?',
      answer: 'Abrir otra terminal no aumenta la cuota de una cuenta. Comprueba la cuenta o la facturación de API que usa cada sesión.',
    },
  ],
}

export default guide
