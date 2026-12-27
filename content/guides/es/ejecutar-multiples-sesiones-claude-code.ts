import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ejecutar-multiples-sesiones-claude-code',
    locale: 'es',
    title: '¿Se pueden ejecutar varias sesiones de Claude Code a la vez? Sí, y así se hace',
    metaTitle: 'Varias sesiones de Claude Code en paralelo: 5 métodos (2026)',
    metaDescription: 'Sí: abre otro terminal y ejecuta claude. Cinco métodos (pestañas, claude agents, app de escritorio, tmux, CodeAgentSwarm), límites de uso y cómo evitar choques.',
    intro: `Sí. Abre otro terminal, vuelve a ejecutar <code>claude</code> y tendrás dos sesiones de Claude Code trabajando a la vez. Cada una mantiene su propia conversación.

Comparten dos cosas: los límites de uso de tu cuenta y, si las abres en la misma carpeta, los archivos.

Esta guía compara cinco formas de trabajar con sesiones en paralelo, explica cómo evitar que se pisen y cuántas aguanta tu plan. Revisada con la documentación de Anthropic el 27 de diciembre de 2026, incluidos los cambios que llegaron con Claude Opus 5.6.`,
    ctaText: 'Prueba a ejecutar varias sesiones de Claude Code con CodeAgentSwarm. Varios terminales, un solo espacio de trabajo, cero cambios de contexto.',
    ctaAgent: 'claude-code',
    highlightedWords: ['varias sesiones', 'Claude Code'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-27',
    relatedSlug: 'interfaz-grafica-claude-code',
    alternateSlug: 'run-multiple-claude-code-sessions',
  },
  sections: [
    {
      id: 'respuesta-corta',
      title: 'La respuesta corta: sí, se puede',
      content: [
        {
          type: 'paragraph',
          text: 'Cada terminal en el que ejecutas <code>claude</code> es una sesión distinta de <a href="https://code.claude.com/docs/en/overview" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>. Una puede revisar el inicio de sesión mientras otra escribe pruebas para la API, y ninguna lee la conversación de la otra. Esto es lo que va por separado y lo que comparten:',
        },
        {
          type: 'table',
          headers: ['Qué', 'Separado o compartido', 'En la práctica'],
          rows: [
            ['Conversación', 'Separada', 'Cada sesión tiene su historial y su ventana de contexto'],
            ['Modelo', 'Separado', '<code>claude --model sonnet</code> elige el modelo solo para esa sesión'],
            ['Archivos y rama de Git', 'Compartidos en la misma carpeta', 'Las dos sesiones cambian los mismos archivos, salvo que <a href="#evitar-que-se-pisen" class="text-neon-cyan hover:text-neon-purple transition-colors">des un worktree a cada una</a>'],
            ['Límites de uso', 'Compartidos por la cuenta', 'Cinco sesiones activas gastan tu plan unas cinco veces más rápido que una'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Puedes hacer lo mismo con <a href="/es/guias/enjambre-de-agentes-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a> y <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI</a>, o <a href="/es/guias/enjambre-de-agentes-cli-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">usar agentes distintos a la vez</a>. Si todavía no has elegido agente principal, la <a href="/es/guias/claude-code-vs-cursor-vs-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa Claude Code vs Cursor vs Codex</a> repasa precios y puntos fuertes. Si usas Windows, empieza por la <a href="/es/guias/claude-code-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Claude Code en Windows</a>.',
        },
        {
          type: 'paragraph',
          text: 'A varias sesiones trabajando a la vez se las suele llamar <a href="/es/guias/enjambre-de-agentes-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">enjambre de agentes Claude Code</a>, y esa guía explica en qué se diferencian de los subagentes. Si usas claude.ai en el navegador, también puedes <a href="/es/guias/varios-chats-de-claude-a-la-vez" class="text-neon-cyan hover:text-neon-purple transition-colors">abrir varios chats de Claude en distintas pestañas</a>.',
        },
        {
          type: 'paragraph',
          text: 'Todas tus sesiones pueden usar la misma cuenta. Para tener abiertas a la vez una suscripción personal y otra de trabajo, sigue la guía sobre <a href="/es/guias/varias-cuentas-claude-code-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varias cuentas de Claude Code y Codex</a>.',
        },
      ],
    },
    {
      id: 'metodo-ventanas-terminal',
      title: 'Método 1: Pestañas o ventanas de terminal (gratis, básico)',
      content: [
        {
          type: 'paragraph',
          text: 'Abre una pestaña por tarea, entra en la carpeta de tu proyecto e inicia Claude Code en cada una. La opción <code>-n</code> pone nombre a la sesión para que la encuentres después.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Pestaña 1\ncd ~/mi-proyecto\nclaude -n revisar-login\n\n# Pestaña 2\ncd ~/mi-proyecto\nclaude -n pruebas-api',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Ventajas',
          id: 'ventanas-terminal-ventajas',
        },
        {
          type: 'list',
          items: [
            'Gratis y sin instalar nada más',
            'Los mismos pasos en macOS, Windows y Linux',
            'Cerrar una pestaña no borra la conversación: <code>claude --resume</code> muestra tus sesiones guardadas y te deja buscar entre ellas',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desventajas',
          id: 'ventanas-terminal-desventajas',
        },
        {
          type: 'list',
          items: [
            'Tienes que abrir cada pestaña para ver cómo va',
            'Los avisos dependen de tu terminal. Ghostty y Kitty muestran notificaciones de escritorio, iTerm2 también si activas sus alertas, y casi todos los demás no avisan <a href="https://code.claude.com/docs/en/terminal-config" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">hasta que los configuras</a>',
            'Las sesiones guardadas se borran a los 30 días si no lo cambias. El ajuste <code>cleanupPeriodDays</code> controla ese plazo',
            'Las sesiones abiertas en la misma carpeta editan los mismos archivos',
          ],
        },
        {
          type: 'paragraph',
          text: 'Dos o tres pestañas se siguen bien. Con más, pierdes tiempo buscando la que espera una respuesta.',
        },
      ],
    },
    {
      id: 'metodo-agent-view',
      title: 'Método 2: claude agents (incluido en Claude Code)',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Code tiene su propia pantalla para trabajar en paralelo, llamada <a href="https://code.claude.com/docs/en/agent-view" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">agent view</a>. Ejecuta <code>claude agents</code> y escribe una tarea. Cada mensaje inicia una sesión nueva en segundo plano, y la lista las agrupa por estado para que veas cuáles te están esperando.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Abre la lista y escribe una tarea\nclaude agents\n\n# O inicia directamente una sesión en segundo plano\nclaude --bg "investiga el test de login que falla a veces"\n\n# Dentro de una sesión que ya tienes abierta\n/bg',
        },
        {
          type: 'paragraph',
          text: 'Pulsa <code>Espacio</code> para leer lo último y responder desde la lista, o <code>Enter</code> para abrir la conversación completa. La flecha izquierda te devuelve a la lista si no has escrito nada.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Ventajas',
          id: 'agent-view-ventajas',
        },
        {
          type: 'list',
          items: [
            'Viene con Claude Code',
            'Las sesiones siguen trabajando aunque cierres el terminal',
            'En un repositorio de Git, cada sesión que inicias desde la lista pasa a su propio worktree antes de editar archivos',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desventajas',
          id: 'agent-view-desventajas',
        },
        {
          type: 'list',
          items: [
            'Está en fase de prueba (research preview), así que los comandos y los atajos pueden cambiar',
            'Las sesiones abiertas en otros terminales no aparecen hasta que ejecutas <code>/bg</code> en ellas',
            'Las sesiones se ejecutan en tu ordenador. Aguantan la suspensión, pero se detienen al apagarlo',
            'Al borrar una sesión también se borra el worktree que Claude creó para ella, así que haz commit de tus cambios antes',
            'Solo muestra sesiones de Claude Code',
          ],
        },
      ],
    },
    {
      id: 'metodo-app-escritorio',
      title: 'Método 3: La app de escritorio de Claude',
      content: [
        {
          type: 'paragraph',
          text: 'La <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">app de escritorio de Claude</a> tiene una pestaña Code que muestra tus sesiones en la barra lateral. Pulsa <code>Cmd+N</code> en macOS o <code>Ctrl+N</code> en Windows para abrir otra, y <code>Ctrl+Tab</code> para cambiar entre ellas. También puedes poner dos una al lado de la otra.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Ventajas',
          id: 'app-escritorio-ventajas',
        },
        {
          type: 'list',
          items: [
            'No necesitas un terminal',
            'Recibes una notificación del sistema cuando termina una sesión que no estás mirando',
            'Puedes revisar los cambios y ver tu app en la misma ventana',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desventajas',
          id: 'app-escritorio-desventajas',
        },
        {
          type: 'list',
          items: [
            'La opción Worktree viene desactivada. Actívala antes de iniciar una sesión que vaya a editar código',
            'La versión para Linux es una beta para Ubuntu y Debian',
            'Solo ejecuta Claude',
          ],
        },
      ],
    },
    {
      id: 'metodo-tmux',
      title: 'Método 4: tmux o screen (gratis, avanzado)',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://github.com/tmux/tmux/wiki" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a> divide un terminal en paneles para que veas varias sesiones de Claude Code al mismo tiempo.',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Inicia una sesión de tmux\ntmux new-session -s trabajo\n\n# Divide en horizontal\ntmux split-window -h\n\n# Divide en vertical el panel derecho\ntmux split-window -v\n\n# Ya tienes 3 paneles. Ejecuta claude en cada uno',
        },
        {
          type: 'paragraph',
          text: 'Puedes desconectarte de tmux, cerrar la ventana y volver a conectarte más tarde. Claude Code sigue trabajando mientras tanto.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Ventajas',
          id: 'tmux-ventajas',
        },
        {
          type: 'list',
          items: [
            'Gratis en macOS y Linux, y en Windows a través de WSL',
            'Varias sesiones en pantalla a la vez',
            'Las sesiones siguen vivas si cierras la ventana o se corta la conexión SSH',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Desventajas',
          id: 'tmux-desventajas',
        },
        {
          type: 'list',
          items: [
            'Lleva un tiempo aprenderlo si nunca lo has usado',
            'Las notificaciones de escritorio necesitan <code>set -g allow-passthrough on</code> y un terminal compatible. Un panel en una ventana que no estás viendo no avisa',
            'Los paneles se quedan pequeños con más de tres o cuatro sesiones',
            'Los paneles abiertos en la misma carpeta editan los mismos archivos',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si ya usas tmux a diario, es la opción más fácil de añadir. Si no, las otras cuatro se aprenden antes.',
        },
      ],
    },
    {
      id: 'metodo-codeagentswarm',
      title: 'Método 5: CodeAgentSwarm (visual, varios agentes)',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es nuestra app de escritorio para macOS, Windows y Linux. Ejecuta varios agentes de programación en un mismo espacio de trabajo y muestra qué está haciendo cada uno.',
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
          text: 'Claude Code junto a otros agentes',
          id: 'agentes-en-paralelo',
        },
        {
          type: 'paragraph',
          text: 'Abre Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline en cualquier combinación. Cada sesión tiene su propia conversación y su proyecto.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Títulos, estado y actividad',
          id: 'titulos-dinamicos',
        },
        {
          type: 'paragraph',
          text: 'Cada sesión muestra un título como "Revisión del login" o "Pruebas de la API", su estado y lo que el agente está haciendo en ese momento. Ves cuál necesita una respuesta sin abrirlas una a una. La <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del panel de control de Claude Code</a> enseña esta vista en detalle.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notificaciones de escritorio',
          id: 'notificaciones-escritorio',
        },
        {
          type: 'paragraph',
          text: 'Recibes una notificación nativa cuando una sesión termina o necesita tu atención, da igual qué terminal uses normalmente. La <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del sistema de notificaciones</a> explica cómo configurarlas.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Historial de conversaciones con búsqueda',
          id: 'historial-conversaciones',
        },
        {
          type: 'paragraph',
          text: 'Las conversaciones de todas tus sesiones se guardan en un solo historial con búsqueda. Puedes encontrar lo que hizo una sesión ayer y retomarla. Más detalles en la <a href="/es/guias/historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial de conversaciones</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Tablero de tareas integrado',
          id: 'tablero-tareas',
        },
        {
          type: 'paragraph',
          text: 'Crea tareas en un tablero kanban, envía cada una a un terminal y sigue su progreso.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Control de permisos con Turbo Mode',
          id: 'turbo-mode',
        },
        {
          type: 'paragraph',
          text: 'Más sesiones significan más peticiones de permiso. Con Turbo Mode decides qué acciones se aprueban solas y cuáles necesitan tu confirmación. Consulta la <a href="/es/guias/modo-yolo-claude-code-explicado" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Turbo Mode</a> para la configuración completa.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Worktrees y cambios en los archivos',
          id: 'deteccion-conflictos',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm puede crear un worktree para cada sesión. También muestra en tiempo real los archivos que cambia cada una, así que te das cuenta si dos sesiones tocan el mismo. Más información en la <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de cambios en tiempo real</a>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Para configurarlo paso a paso, sigue la <a href="/es/guias/como-usar-varios-terminales-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía completa de multi-terminal</a>. Para comparar interfaces visuales de Claude Code, mira la <a href="/es/guias/interfaz-grafica-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de la interfaz gráfica de Claude Code</a>.',
        },
      ],
    },
    {
      id: 'evitar-que-se-pisen',
      title: 'Cómo evitar que las sesiones se pisen',
      content: [
        {
          type: 'paragraph',
          text: 'Dos sesiones en la misma carpeta escriben en los mismos archivos del disco. Git no interviene en ese momento, porque solo combina versiones cuando fusionas ramas. Si un archivo ha cambiado y el texto que Claude quería editar ya no está, vuelve a leerlo, pero la última edición puede deshacer la anterior. El consejo de Anthropic para agentes en paralelo es <a href="https://code.claude.com/docs/en/agent-teams#avoid-file-conflicts" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">dar a cada uno archivos distintos</a>.',
        },
        {
          type: 'paragraph',
          text: 'Cuando dos tareas pueden tocar los mismos archivos, inicia cada sesión en su propio <a href="https://code.claude.com/docs/en/worktrees" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">worktree de Git</a>. Un worktree es otra carpeta del mismo repositorio, con su propia rama. Claude Code lo crea por ti:',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Pestaña 1\nclaude --worktree feature-auth\n\n# Pestaña 2\nclaude --worktree fix-checkout',
        },
        {
          type: 'list',
          items: [
            'Ejecuta antes <code>claude</code> una vez en la carpeta del proyecto y acepta la pregunta de confianza. Sin ese paso, <code>--worktree</code> se detiene con un error',
            'Instala las dependencias en cada worktree, porque es una copia nueva. Apunta en un archivo <code>.worktreeinclude</code> los archivos ignorados que necesites, como <code>.env</code>, y Claude Code los copiará',
            'Cuando terminen las dos sesiones, revisa y fusiona una rama cada vez. Si ambas cambiaron las mismas líneas, Git muestra el conflicto y puedes pedirle a Claude que te ayude a resolverlo',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para ver qué aísla exactamente un worktree, ejecuta <a href="/es/guias/git-worktrees-para-agentes-de-ia#local-isolation-check" class="text-neon-cyan hover:text-neon-purple transition-colors">nuestra prueba de aislamiento con dos worktrees</a>. Incluye los resultados que observamos y qué revisar antes de fusionar.',
        },
        {
          type: 'paragraph',
          text: 'Las sesiones de Claude Code del mismo ordenador también pueden <a href="https://code.claude.com/docs/en/cross-session-messaging" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">enviarse mensajes</a>. Si una cambia algo de lo que depende otra, Claude puede avisarla.',
        },
      ],
    },
    {
      id: 'cuantas-sesiones',
      title: '¿Cuántas sesiones puedes ejecutar a la vez?',
      content: [
        {
          type: 'paragraph',
          text: 'La documentación de Anthropic no menciona ningún máximo para las sesiones de tu ordenador. Lo normal es que el límite lo ponga antes tu plan, porque todas gastan de la misma cuota: <a href="https://code.claude.com/docs/en/agent-view#limitations" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">diez agentes en paralelo la consumen unas diez veces más rápido que uno</a>.',
        },
        {
          type: 'paragraph',
          text: 'Como punto de partida, Pro suele aguantar una sesión, Max dos o tres y Ultra cuatro o más. Es nuestra estimación a partir de los multiplicadores que publica Anthropic, y la <a href="/es/guias/planes-y-precios-de-claude-code#agentes-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de precios de Claude</a> la explica. Ejecuta <code>/usage</code> después de un día normal para ver tu propio dato.',
        },
        {
          type: 'paragraph',
          text: 'El modelo también cuenta. Opus 5.6 salió el 21 de diciembre y ya es el modelo predeterminado de Claude Code en Pro, Max, Ultra y Team. Si todavía ves Opus 5.5, ejecuta <code>claude update</code>. Anthropic recomienda <a href="https://code.claude.com/docs/en/costs#choose-the-right-model" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Opus para casi toda la programación y Sonnet, que cuesta menos, para tareas más ligeras y bien definidas</a>. Puedes elegir uno para cada sesión:',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Un refactor que toca muchos archivos\nclaude --model opus\n\n# Actualizar pruebas o documentación\nclaude --model sonnet',
        },
        {
          type: 'paragraph',
          text: 'La opción <code>--model</code> solo afecta a la sesión que estás iniciando. Si cambias de modelo dentro de una sesión con <code>/model</code>, tu elección también pasa a ser la predeterminada para las nuevas.',
        },
      ],
    },
    {
      id: 'comparativa',
      title: 'Comparativa rápida',
      content: [
        {
          type: 'paragraph',
          text: 'Los cinco métodos funcionan con un plan de pago de Claude y ninguno cobra un extra por sesión. En CodeAgentSwarm, todas las funciones Pro son gratis durante la beta abierta.',
        },
        {
          type: 'table',
          headers: ['Método', 'Archivos separados', 'Avisos', 'Otros agentes', 'Mejor para'],
          rows: [
            ['Pestañas de terminal', 'Con <code>--worktree</code>', 'Según el terminal', 'Sí, uno por pestaña', 'Dos o tres sesiones de vez en cuando'],
            ['<code>claude agents</code>', 'Automático en repositorios de Git', 'Con la lista abierta, en terminales compatibles', 'No', 'Tareas largas en segundo plano'],
            ['App de escritorio de Claude', 'Opcional, desactivado por defecto', 'Sí', 'No', 'Trabajar sin terminal'],
            ['tmux', 'Con <code>--worktree</code>', 'Después de configurarlos', 'Sí, uno por panel', 'Quien ya usa tmux'],
            ['CodeAgentSwarm', 'Puede crear un worktree por sesión', 'Sí', 'Sí', 'Varios agentes o proyectos cada día'],
          ],
          caption: 'Funciones de Claude Code comprobadas en la documentación oficial el 27 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Si hoy necesitas dos sesiones, abre otra pestaña de terminal. Si solo usas Claude y quieres dejar tareas en marcha, prueba <code>claude agents</code>. CodeAgentSwarm encaja mejor cuando trabajas con varios agentes o <a href="/es/guias/cambio-rapido-de-proyecto-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">cambias de proyecto en Claude Code</a> a lo largo del día.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo ejecutar dos sesiones de Claude Code a la vez?',
      answer: 'Sí. Abre otro terminal y vuelve a ejecutar claude. Cada sesión tiene su propia conversación y su contexto. Si las dos van a editar el mismo proyecto, inicia cada una con claude --worktree y un nombre distinto para que trabajen en carpetas separadas.',
    },
    {
      question: '¿Ejecutar varias sesiones de Claude Code cuesta más?',
      answer: 'No se paga por sesión, pero todas gastan de los mismos límites de uso. Anthropic dice que diez agentes en paralelo consumen la cuota unas diez veces más rápido que uno. Si pagas con una clave de API, pagas los tokens de cada sesión.',
    },
    {
      question: '¿Pueden varios terminales de Claude Code trabajar en el mismo proyecto?',
      answer: 'Sí. Pueden compartir la carpeta si solo leen código o editan archivos distintos. Si sus cambios pueden coincidir, ejecuta claude --worktree con un nombre distinto en cada terminal. Así cada sesión tiene su carpeta y su rama, y al final fusionas las ramas.',
    },
    {
      question: '¿Qué pasa cuando dos sesiones de Claude Code editan el mismo archivo?',
      answer: 'En la misma carpeta, las dos escriben en el mismo archivo y el último cambio puede deshacer el anterior. Git no te avisa, porque solo combina versiones cuando fusionas ramas. Con un worktree para cada sesión se conservan las dos versiones y Git muestra los conflictos al fusionar.',
    },
    {
      question: '¿Qué modelo uso para las sesiones en paralelo?',
      answer: 'Usa Opus 5.6 para la tarea más difícil y Sonnet 5.6 para las más pequeñas y bien definidas, porque cuesta menos. Inicia cada sesión con claude --model opus o claude --model sonnet. La elección solo afecta a esa sesión.',
    },
    {
      question: '¿Pierdo la conversación si cierro el terminal?',
      answer: 'No. Claude Code guarda las sesiones en tu ordenador. Ejecuta claude --continue para volver a la última de esa carpeta o claude --resume para elegir de una lista. Si no cambias el ajuste, las sesiones guardadas se borran a los 30 días.',
    },
    {
      question: '¿Puedo combinar Claude Code con Codex CLI o Antigravity CLI?',
      answer: 'Sí. Abre cada agente en su propio terminal. En CodeAgentSwarm también puedes tenerlos en el mismo espacio de trabajo, junto con OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
    },
    {
      question: '¿Cuántas sesiones de Claude Code puedo ejecutar a la vez?',
      answer: 'La documentación de Anthropic no menciona ningún máximo para las sesiones de tu ordenador. Lo normal es que se agote antes tu plan, porque todas comparten sus límites. Empieza con dos, mira /usage y añade otra si te queda margen.',
    },
    {
      question: '¿Es tmux mejor que CodeAgentSwarm para múltiples terminales?',
      answer: 'Depende de cómo trabajes. tmux es gratuito, divide cualquier terminal en paneles y es una buena opción si ya lo conoces. CodeAgentSwarm añade notificaciones de escritorio, historial con búsqueda, la actividad de cada agente, un tablero de tareas y los archivos que cambia cada sesión.',
    },
  ],
}

export default guide
