import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 't3-code-vs-codeagentswarm',
    locale: 'es',
    title: 'T3 Code vs CodeAgentSwarm para trabajar con varios agentes',
    metaTitle: 'T3 Code vs CodeAgentSwarm para trabajar en paralelo',
    metaDescription: 'Compara T3 Code y CodeAgentSwarm en worktrees, permisos, historial y pull requests. Descubre qué papel tiene OpenCode y prueba las dos apps.',
    intro: `Elige T3 Code si quieres una interfaz de código abierto para revisar cambios y abrir una pull request desde el mismo hilo. Elige CodeAgentSwarm si quieres ver varios agentes por proyecto, seguir su actividad y actualizar el tablero de tareas desde las propias sesiones.

Somos el equipo de CodeAgentSwarm. Ambas aplicaciones admiten OpenCode. Si solo necesitas un agente, <a href="#t3-code-vs-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">quizá te baste con OpenCode</a>.`,
    ctaText: 'Haz la comparación con dos tareas que ya tengas pendientes. Abre una sesión por tarea en CodeAgentSwarm y mira en la lista de proyectos cuál te necesita. La beta incluye Pro.',
    ctaAgent: 'comparison',
    highlightedWords: ['T3 Code', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 't3-code-vs-codeagentswarm',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'bluf',
      title: 'Prueba las mismas dos tareas en ambas aplicaciones',
      content: [
        {
          type: 'paragraph',
          text: 'Elige un fallo fácil de reproducir. Pide a un agente el cambio mínimo de código y a otro una prueba de regresión. Empieza en el mismo commit, en worktrees separados. Usa el mismo modelo en ambas pruebas para poder comparar las interfaces.',
        },
        {
          type: 'list',
          items: [
            'Cuando una tarea pide permiso, ¿puedes identificar el proyecto y el archivo?',
            'Tras cerrar la ventana, ¿puedes recuperar el fallo original buscando el mensaje de error?',
            'Cuando terminan los dos agentes, ¿puedes ver los cambios e incorporarlos a tu proceso de revisión?',
          ],
        },
      ],
    },
    {
      id: 't3-code-vs-opencode',
      title: 'T3 Code vs OpenCode para un proyecto existente',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://opencode.ai/product" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">OpenCode</a> es un agente de programación con interfaces propias de terminal y escritorio. <a href="https://t3.codes/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code</a> permite usar OpenCode junto a otros agentes. Si ya usas OpenCode y quieres contrastar su respuesta con la de Codex en otro worktree, puedes combinar las dos herramientas.',
        },
        {
          type: 'paragraph',
          text: 'Para usar OpenCode en T3 Code, instálalo e inicia sesión en el equipo que ejecuta los agentes. Activa OpenCode en Settings → Providers. La <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guía del proveedor de T3 Code</a> indica compatibilidad con OpenCode 2 a partir de 2.0.18 y soporte limitado para la versión 1 desde 1.14.19. El botón de actualizar mantiene la versión principal instalada.',
        },
        {
          type: 'paragraph',
          text: 'Para usar OpenCode en CodeAgentSwarm, comprueba primero que <code>opencode --version</code> funciona en tu proyecto. Elige OpenCode al abrir una sesión. Aquí tienes los pasos para <a href="/es/guias/opencode-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows y WSL</a>, <a href="/es/guias/opencode-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> y <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">dos sesiones de OpenCode en paralelo</a>.',
        },
      ],
    },
    {
      id: 'what-is-t3-code',
      title: 'Cómo revisar cambios en T3 Code',
      content: [
        {
          type: 'paragraph',
          text: 'Elige New worktree al iniciar un hilo que necesite una rama independiente. Revisa los cambios en el hilo y usa las acciones de Git para crear el commit, subirlo y abrir la pull request. Para recibir avisos en el móvil, <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/mobile-notifications.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code explica cómo configurar T3 Connect</a> en el ordenador y en el teléfono.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Cómo revisar cambios en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Abre la vista de lista para localizar el proyecto y la sesión que esperan una respuesta. Revisa los archivos modificados en esa sesión. Puedes vincular el trabajo a una tarjeta kanban y dejar que los agentes la actualicen mediante MCP. Si vuelves más tarde, <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">busca en el historial</a> el mensaje de error original.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'La vista de lista muestra el proyecto, el agente y el estado de cada sesión. Las tareas son de ejemplo.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Comparativa de T3 Code y CodeAgentSwarm',
      content: [
        {
          type: 'table',
          headers: ['Función', 'T3 Code', 'CodeAgentSwarm'],
          rows: [
            ['Escritorio', 'macOS, Windows y Linux', 'macOS, Windows y Linux'],
            [
              'Acceso desde el móvil',
              'Usa T3 Connect para recibir avisos y aprobar solicitudes desde el móvil.',
              'Con Mobile Connect puedes seguir sesiones de Chat y responder desde un dispositivo vinculado mientras el ordenador sigue conectado. CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>.',
            ],
            [
              'Agentes compatibles',
              'Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, ACP',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI, Cline',
            ],
            ['Cambios en paralelo', 'Puedes crear un worktree de Git para un hilo.', 'Puedes crear un worktree de Git para una sesión.'],
            [
              'Recuperar trabajo',
              'Busca hilos entre los entornos conectados.',
              'Busca en conversaciones locales indexadas por proyecto, agente o texto.',
            ],
            [
              'Revisión',
              'Cambios y acciones de Git para abrir pull requests.',
              'Cambios por sesión, avisos de escritorio y tablero de tareas que los agentes actualizan mediante MCP.',
            ],
            [
              'Licencia',
              'MIT. <a href="https://github.com/pingdotgg/t3code" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Código público</a>.',
              'Aplicación de escritorio propietaria.',
            ],
            [
              'Costes del proveedor',
              'Usa las cuentas de los agentes que ya tienes.',
              'Pro es gratis durante la beta. El consumo del proveedor se factura aparte.',
            ],
            [
              'Repositorio público a 29 de diciembre de 2026',
              'Unas 116.000 estrellas. El último commit en la rama principal era del 29 de diciembre. La versión <a href="https://github.com/pingdotgg/t3code/releases/tag/v0.1.17" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.1.17</a> salió el 19 de diciembre.',
              'El repositorio de la aplicación es privado.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Datos comprobados el 29 de diciembre de 2026 en el <a href="https://github.com/pingdotgg/t3code#readme" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">README de T3 Code</a>, la <a href="https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">documentación sobre hilos</a> y las versiones de GitHub. T3 Code también admite agentes mediante ACP. La tabla recoge los proveedores de su documentación.',
        },
      ],
    },
    {
      id: 'when-t3-code',
      title: 'Cuándo elegir T3 Code',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza por T3 Code si tu equipo necesita inspeccionar o modificar el código de la aplicación. También encaja si cada tarea termina en una pull request que abres desde el hilo. Consulta las <a href="https://t3.codes/download" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">descargas de escritorio</a> para tu plataforma.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'Cuándo elegir CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> si repartes el día entre varios proyectos y a menudo te preguntas qué agente te está esperando. Puedes agrupar las sesiones por proyecto, seguir una tarea entre agentes y recuperar la conversación que motivó un cambio. Si siempre usas el mismo agente, mira <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo abrir varias sesiones de Claude Code</a>.',
        },
      ],
    },
    {
      id: 'use-both',
      title: '¿Puedes usar ambas aplicaciones en un repositorio?',
      content: [
        {
          type: 'paragraph',
          text: 'Sí. Dale a cada agente que edite código <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">su propio worktree</a> y comprueba la rama antes de aceptar cambios. Para comparar más opciones, consulta <a href="/es/guias/superset-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paradev y CodeAgentSwarm</a> o la <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de herramientas para agentes en paralelo</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿T3 Code sustituye a OpenCode?',
      answer: 'Puedes ejecutar OpenCode directamente o usar T3 Code para gestionarlo junto a otros agentes. Instala y configura el acceso a OpenCode en el equipo donde se ejecutará.',
    },
    {
      question: '¿Es CodeAgentSwarm una alternativa de código abierto a T3 Code?',
      answer: 'CodeAgentSwarm es una aplicación propietaria e incluye Pro durante la beta. T3 Code publica el código de su aplicación con licencia MIT.',
    },
    {
      question: '¿Puedo usar mis suscripciones actuales?',
      answer: 'Ambas aplicaciones pueden usar los agentes compatibles que hayas configurado. Tu proveedor determina los modelos, los límites y los costes de tu cuenta.',
    },
  ],
}

export default guide
