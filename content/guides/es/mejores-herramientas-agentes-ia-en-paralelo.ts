import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'mejores-herramientas-agentes-ia-en-paralelo',
    locale: 'es',
    title: 'Las mejores herramientas para ejecutar varios agentes de IA en paralelo (2026)',
    metaTitle: 'Apps para gestionar varios agentes de IA en paralelo',
    metaDescription: 'Compara CodeAgentSwarm, T3 Code, Paseo, Paradev, Conductor y otras apps por sistema operativo, agentes compatibles, worktrees y acceso móvil.',
    intro: `Para ver las sesiones de varios proyectos en el escritorio, prueba CodeAgentSwarm. Si buscas una interfaz de código abierto para revisar cambios y abrir pull requests, mira <a href="/es/guias/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code</a>. Si prefieres alojar tu propio servicio y acceder desde el móvil, empieza por Paseo. Claude Squad encaja si trabajas en terminal con tmux.

Somos el equipo de CodeAgentSwarm. <a href="#comparison-table" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara sistemas y agentes</a> antes de instalar nada.`,
    ctaText: 'Prueba dos tareas pendientes en CodeAgentSwarm. Abre un agente para cada una y comprueba cuánto tardas en localizar un cambio o una petición sin responder.',
    ctaAgent: 'comparison',
    highlightedWords: ['agentes de IA', 'paralelo'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'best-tools-to-run-multiple-ai-coding-agents',
  },
  sections: [
    {
      id: 'what-category',
      title: 'Qué es esta categoría y qué no es',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'Elige dos tareas de un repositorio. Por ejemplo, un fallo que sepas reproducir y una función pequeña en otra rama. Prueba el mismo modelo en cada aplicación y asigna <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">un worktree de Git</a> a cada tarea.',
        },
        {
          type: 'paragraph',
          text: 'Primero comprueba los sistemas de escritorio y los agentes de la tabla. Después busca el archivo que cambió cada agente. Cuenta los pasos que necesitas para revisar el diff, responder a una petición y recuperar la conversación al reabrir el proyecto.',
        },
        {
          type: 'paragraph',
          text: 'Para probar una interfaz gráfica de <a href="/es/guias/interfaz-grafica-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> o <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, abre dos sesiones y comprueba si puedes reconocer cuál espera tu respuesta. Con OpenCode, prueba este <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio con dos sesiones</a>.',
        },
        {
          type: 'paragraph',
          text: 'Esta guía compara aplicaciones para supervisar el trabajo de los agentes. Si quieres incorporar un agente a tu propio programa, te conviene evaluar un framework o un SDK.',
        },
      ],
    },
    {
      id: 'pick-by-scenario',
      title: 'La respuesta corta: elige por escenario',
      content: [
        {
          type: 'paragraph',
          text: 'Si buscas un espacio de escritorio en Windows o Linux que combine Claude Code y Codex, CodeAgentSwarm es una opción: admite doce agentes, estados de sesión, notificaciones, historial con búsqueda y revisión de cambios. Es de código cerrado y gratis con Pro durante la beta abierta; el consumo de los proveedores va aparte. Esta guía la publica su creador. Compara las alternativas según tu plataforma, licencia y forma de trabajar.',
        },
        {
          type: 'paragraph',
          text: 'Aquí no hay un ganador único, y cualquier lista que te dé uno te está vendiendo algo. Lo que te conviene depende de qué restricción pesa más en tu caso: la licencia, la plataforma, dónde quieres estar sentado cuando revisas el trabajo y cuántos agentes ejecutas de verdad a la vez.',
        },
        {
          type: 'list',
          items: [
            '<strong>Revisar cambios y abrir una pull request en un hilo.</strong> <a href="/es/guias/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code</a> permite hacer ambas cosas y publica su código con licencia MIT.',
            '<strong>Trabajas con doce agentes o más y quieres un espacio con forma de IDE</strong>: Superset, que ahora se llama Paradev. Su propuesta es ejecutar muchos agentes en paralelo, un git worktree por tarea, con revisión, un tablero de tareas y planes de pago para equipos.',
            '<strong>Necesitas un servicio de código abierto con aplicaciones públicas para Android e iOS.</strong> Paseo conecta ambos clientes a un servicio que ejecutas en tu equipo.',
            '<strong>Quieres sandboxes cloud gestionados y colaboración multiplayer</strong>: Conductor. Su app local es solo para macOS, pero sus workspaces cloud siguen ejecutando agentes después de cerrarla.',
            '<strong>Vives en el terminal y quieres tmux y SSH, no una interfaz gráfica</strong>: Claude Squad. Gestiona los agentes como sesiones de tmux, así que funciona por SSH en una máquina sin escritorio.',
            '<strong>Organizar incidencias en un tablero.</strong> Consulta la versión de diciembre y el estado de mantenimiento de <a href="/es/guias/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban</a> antes de adoptarlo.',
            '<strong>Quieres editar visualmente lo que producen los agentes</strong>: Nimbalyst. Se posiciona como editor visual para Claude Code y Codex, tanto para markdown, mockups y diagramas como para código.',
            '<strong>Quieres un escritorio supervisado con varios proveedores, notificaciones, historial compartido y un kanban que actualizan los propios agentes</strong>: CodeAgentSwarm. Doce CLIs en macOS, Windows y Linux, a cambio de ser código cerrado.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si tu respuesta honesta a "cuántos agentes ejecuto a la vez" es dos, casi todas estas herramientas son más maquinaria de la que necesitas, y con <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar varias sesiones de Claude Code</a> a mano en terminales separados vas servido. El tooling empieza a compensar hacia los cuatro agentes simultáneos, cuando perder de vista a uno te cuesta más que montar el setup.',
        },
      ],
    },
    {
      id: 'comparison-table',
      title: 'Una al lado de otra, con los mismos criterios',
      content: [
        {
          type: 'paragraph',
          text: 'Las mismas columnas para todas, incluida la nuestra. Las estrellas están redondeadas y fechadas, porque un número de estrellas sin fecha no es un dato. La columna del último commit público es la que suelen omitir las comparativas, y es justo la que te dice si alguien sigue arreglando cosas.',
        },
        {
          type: 'table',
          headers: ['Herramienta', 'Estrellas en GitHub (29 dic 2026)', 'Último commit público', 'Plataformas', 'Agentes soportados', 'Open source'],
          rows: [
            [
              'CodeAgentSwarm',
              'Sin repo público',
              'Código cerrado',
              'macOS, Windows y Linux. Mobile Connect para iPhone, iPad, Apple Watch y web. Android en beta.',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline',
              'No, propietaria',
            ],
            [
              'T3 Code',
              'Unas 116.000',
              '29 de diciembre de 2026',
              'Escritorio para macOS, Windows y Linux; web; iOS y Android',
              'Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code y fx, además de agentes por ACP',
              'Sí, MIT',
            ],
            [
              'Superset (ahora Paradev)',
              'Unas 17.800 (repo ParadevAI/Paradev)',
              '29 de diciembre de 2026',
              'macOS; AppImage experimental para Linux; Windows previsto; app para iPhone y iPad con Pro',
              '21 integrados, entre ellos Claude Code, Codex, Antigravity, OpenCode, Kimi Code, Grok, Cursor Agent y Gemini CLI, más cualquier CLI',
              'Sí, MIT desde el 4 de noviembre de 2026 (antes Elastic License 2.0)',
            ],
            [
              'Paseo',
              'Unas 29.100',
              '29 de diciembre de 2026',
              'Demonio autoalojado con escritorio para macOS, Windows y Linux, apps para iOS y Android, web y CLI',
              'Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity y Muse Code de forma nativa, y decenas más por ACP (Cursor, Kimi, Grok, Devin, Cline)',
              'Sí, Apache 2.0 desde el 27 de agosto de 2026',
            ],
            [
              'Vibe Kanban',
              'Unas 29.100',
              '5 de diciembre de 2026',
              'Se ejecuta en local en el navegador (npx), su documentación cubre macOS, Windows y Linux; autoalojable con Docker',
              'Más de diez, entre ellos Claude Code, Codex, GitHub Copilot, Gemini CLI, Amp, Cursor, OpenCode, Droid y Qwen Code',
              'Sí, Apache-2.0',
            ],
            [
              'opcode',
              'Unas 22.500',
              '6 de noviembre de 2026, una corrección tras casi un año sin cambios de código',
              'Builds para macOS y Linux en su última versión, v0.2.0 (31 de agosto de 2025)',
              'Claude Code',
              'Sí, AGPL-3.0',
            ],
            [
              'Claude Squad',
              'Unas 9.000',
              '13 de noviembre de 2026 (última versión del 20 de agosto de 2026)',
              'Terminal, basado en tmux, sin interfaz gráfica; macOS y Linux, Windows mediante WSL',
              'Claude Code, Codex, Gemini, Aider y cualquier comando local',
              'Sí, AGPL-3.0',
            ],
            [
              'Nimbalyst',
              'Unas 2.300',
              '29 de diciembre de 2026',
              'macOS, Windows y Linux; app para iOS',
              'Codex y Claude Code, con OpenCode y GitHub Copilot en alfa',
              'Sí, MIT',
            ],
            [
              'Conductor',
              'Sin repo público',
              'Sin repo público',
              'App para macOS en local; workspaces gestionados en la nube; app para iOS desde octubre de 2026',
              'Claude Code, Codex, Cursor, OpenCode',
              'No, propietaria',
            ],
          ],
          caption: 'Comprobamos las estrellas, los commits de las ramas principales y los repositorios públicos el 29 de diciembre de 2026. Los demás datos de plataformas y planes corresponden a la revisión del 23 de noviembre salvo que se indique otra fecha.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Un commit público puede cambiar la documentación o el instalador. Consulta las notas de la versión para tu sistema operativo y tu agente antes de elegir.',
        },
        {
          type: 'paragraph',
          text: 'Cuando un proyecto no documenta algo, esta guía dice "no documentado" en lugar de "no". No vamos a afirmar que una herramienta no soporta Linux o no tiene cliente móvil solo porque no lo hayamos encontrado en cinco minutos. Que algo no esté documentado no es lo mismo que no exista, y la diferencia importa cuando lo que escribes está pensado para que lo citen.',
        },
      ],
    },
    {
      id: 'same-task',
      title: 'Cómo comparar dos aplicaciones con la misma tarea',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">el ejemplo del envío con tres pruebas</a> en cada herramienta. Parte del mismo commit y usa las mismas cuentas. Comprueba qué ocurre cuando el agente que escribe las pruebas avisa de un fallo antes de que el otro termine.',
        },
        {
          type: 'table',
          headers: ['Comprobación', 'Qué conviene observar'],
          rows: [
            ['Aislamiento', 'Comprueba que cada sesión muestra una carpeta distinta y un cambio de un solo archivo.'],
            ['Interrupción', 'Pide a una sesión que espere tu respuesta. ¿La encuentras en el <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">panel de sesiones</a> sin abrir cada chat? Si usas el móvil, prueba a contestar desde allí. Consulta la guía de <a href="/es/guias/app-movil-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex desde el móvil</a>.'],
            ['Revisión', 'Pregunta qué commit pasó las pruebas. En CodeAgentSwarm puedes <a href="/es/guias/coordinador-agentes-ia#review-handoff" class="text-neon-cyan hover:text-neon-purple transition-colors">pedir una segunda revisión al coordinador</a>. Comprueba que la respuesta identifica la versión revisada y los tres resultados.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Puedes repetir esta prueba en tu equipo. Los datos de la tabla de productos proceden de sus fuentes públicas. No hemos cronometrado este ejercicio en todas las aplicaciones.',
        },
      ],
    },
    {
      id: 'popular-vs-alive',
      title: 'Popular no es lo mismo que vivo',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://www.vibekanban.com/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Vibe Kanban</a> tenía unas 29.100 estrellas y una versión del 5 de diciembre. Su web seguía anunciando el paso al mantenimiento comunitario. <a href="https://github.com/winfunc/opcode" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">opcode</a> tenía unas 22.500 estrellas y un commit del 6 de noviembre. Su última versión seguía siendo de agosto de 2025.',
        },
        {
          type: 'paragraph',
          text: 'Comprueba que la herramienta resuelve tu caso. Si dependes de OpenCode 2, por ejemplo, revisa qué versión admite la aplicación y prueba a retomar una sesión después de cerrarla.',
        },
        {
          type: 'paragraph',
          text: 'Aquí esto pesa más que en otras categorías de software, por un motivo concreto: los productos que estas herramientas envuelven se mueven por debajo. Claude Code, Codex CLI y el resto cambian flags, formato de salida, estructura de los ficheros de sesión y prompts de permisos en cuestión de semanas. Un envoltorio sin mantenimiento no te avisa de que ha dejado de serlo: sigue funcionando un tiempo, hasta que llega una actualización del CLI y la vista de diffs se queda en blanco, o el resume deja de encontrar conversaciones, y la issue se queda abierta. Antes de casarte con cualquiera de estas herramientas, abre su repositorio y mira la fecha del último commit, no el número de estrellas.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Abre los commits y comprueba qué cambiaron. Contrasta después las versiones y las respuestas a incidencias. Un push o una edición de README no equivale a una nueva versión funcional.',
        },
      ],
    },
    {
      id: 'codeagentswarm',
      title: 'CodeAgentSwarm: sesiones en paralelo supervisadas con doce CLIs',
      content: [
        {
          type: 'paragraph',
          text: 'Desarrollamos CodeAgentSwarm para macOS, Windows y Linux. Puedes encargar una refactorización a Claude Code, las pruebas a Codex y la lectura de un módulo a OpenCode. Cada terminal tiene su propia conversación. Las sesiones que usan una carpeta comparten sus archivos.',
        },
        {
          type: 'video',
          src: '/videos/guides/25-terminals.mp4',
          caption: 'Muchos terminales funcionando a la vez en un mismo espacio de CodeAgentSwarm, cada uno con su agente, su proyecto y su conversación.',
        },
        {
          type: 'paragraph',
          text: 'Las doce CLIs compatibles son Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline. La ventaja está en la profundidad de las integraciones: CodeAgentSwarm entiende las sesiones, permisos y capacidades de cada agente en vez de tratar cada comando como un proceso de terminal intercambiable.',
        },
        {
          type: 'image',
          alt: 'Tablero Kanban actual con columnas Pending, Auto, In Progress, In Testing y Completed',
          src: '/images/guides/task-board-current.webp',
          caption: 'Tareas de ejemplo de tres proyectos, con sus colores y la cola Auto visible.',
        },
        {
          type: 'paragraph',
          text: 'Una notificación de escritorio identifica al agente que necesita una respuesta. Abre su propuesta y comprueba el diff del proyecto. Separa las ediciones simultáneas con worktrees de Git y sigue la integración en el tablero Kanban. Revisa los permisos de cada sesión. En la terminal de Codex, el modo Turbo omite las aprobaciones y el aislamiento.',
        },
        {
          type: 'image',
          alt: 'Historial actual con filtros de agente y conversaciones de ejemplo agrupadas por fecha',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Conversaciones de ejemplo de varios proyectos, agrupadas por fecha con indicadores de agente y proyecto.',
        },
        {
          type: 'paragraph',
          text: 'Dos cosas más que merecen nombre propio. El historial de conversaciones es transversal: las sesiones de los doce CLIs caen en un mismo sitio buscable y se pueden retomar desde ahí cuando el agente lo permite, que no es lo mismo que cada CLI guardando su historial en su formato en disco. Y el indicador de cuota lee las ventanas de uso reales de cada proveedor, así que ves qué agente está a punto de quedarse sin presupuesto antes de que se pare a mitad de tarea, y no después.',
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde gana:</strong>',
        },
        {
          type: 'list',
          items: [
            'Doce CLIs en un mismo espacio, elegidas terminal a terminal, incluidas Cursor Agent, Antigravity CLI, Kimi Code y Grok Build',
            'Notificaciones cuando un agente termina o necesita algo, que es lo que de verdad te deja irte de la ventana',
            'Un solo historial buscable y retomable con todos los agentes, en vez de doce por separado',
            'Un tablero kanban que actualizan los propios agentes por MCP',
            'Diffs en vivo por terminal y un git worktree por sesión',
            'Indicador de cuota que lee las ventanas de uso reales de cada agente',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde se queda corta:</strong>',
        },
        {
          type: 'list',
          items: [
            'Código cerrado, sin repositorio público de la app. Si el open source es un requisito, párate aquí y quédate con T3 Code, Paseo o Nimbalyst.',
            'CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Con Mobile Connect puedes responder a un Chat desde el móvil mientras el equipo sigue conectado. También hay un cliente web y una beta de Android.',
            'Es software en beta, y a veces se comporta como software en beta.',
            'No es un proveedor de modelos. Traes tus propias suscripciones de Claude, OpenAI, Google, el proveedor que uses con opencode y Kimi, y funciona encima de ellas.',
            'No tiene botón de pull request en un clic. T3 Code sí tiene ese flujo y nosotros no.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Es gratis durante la beta, con las funciones Pro incluidas. Ese es el estado real: un espacio de trabajo construido alrededor de la supervisión y no de la autonomía, que es una preferencia legítima y no una verdad universal.',
        },
      ],
    },
    {
      id: 't3-code',
      title: 'T3 Code: el plano de control open source',
      content: [
        {
          type: 'paragraph',
          text: 'Con <a href="https://t3.codes/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">T3 Code</a> puedes ejecutar agentes en tu equipo, revisar cambios y abrir una pull request desde un hilo. Su repositorio tenía unas 116.000 estrellas y un commit del 29 de diciembre de 2026. El equipo publicó la <a href="https://github.com/pingdotgg/t3code/releases/tag/v0.1.17" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.1.17</a> el 19 de diciembre.',
        },
        {
          type: 'paragraph',
          text: 'La <a href="https://github.com/pingdotgg/t3code#install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guía de instalación</a> incluye descargas de escritorio y gestores de paquetes para Windows, macOS y Linux. Puedes conectarte desde un navegador o el móvil. Admite OpenCode, Claude Code, Codex, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx y agentes por ACP.',
        },
        {
          type: 'paragraph',
          text: 'T3 Code usa la licencia MIT y se conecta a tus cuentas de proveedor. Para probarlo con un repositorio existente, consulta <a href="/es/guias/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code frente a CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde gana:</strong>',
        },
        {
          type: 'list',
          items: [
            'Licencia MIT y gratis de verdad, con tus propias suscripciones',
            'Cada hilo puede usar un worktree de Git independiente.',
            'Empaquetada para macOS, Windows y Linux, con apps web y móviles',
            'Commit, Push y Create PR en un clic al terminar una sesión',
            'Avisos en el móvil para permisos y preguntas a través de T3 Connect.',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde se queda corta:</strong>',
        },
        {
          type: 'list',
          items: [
            'Kimi Code y Devin CLI no son proveedores integrados; solo están disponibles a través de ACP',
            'Un proyecto tan joven se mueve muy rápido, y eso corta por los dos lados',
          ],
        },
      ],
    },
    {
      id: 'superset',
      title: 'Superset (ahora Paradev): un IDE pensado para muchos agentes en paralelo',
      content: [
        {
          type: 'paragraph',
          text: 'Superset cambió su nombre a <a href="https://paradev.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Paradev</a> el 12 de octubre de 2026; el <a href="https://paradev.com/blog" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">anuncio</a> dice que solo cambia el nombre, y superset.sh redirige ahora a paradev.com. Se define como el IDE para agentes en paralelo, con un git worktree por tarea, revisión, pull requests, navegador integrado y automatizaciones. Donde CodeAgentSwarm toma el terminal como unidad y Paseo el dispositivo, Paradev toma el IDE como el sitio donde vives.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://github.com/ParadevAI/Paradev" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Paradev</a> tenía unas 17.800 estrellas y un commit del 29 de diciembre de 2026. Su README enumera Claude Code, Codex, OpenCode, Gemini y Cursor Agent y permite añadir otras CLI. El proyecto adoptó la licencia MIT el 4 de noviembre de 2026. La <a href="https://paradev.com/pricing" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">página de precios</a> muestra el plan gratuito y los planes Pro a 20 dólares por usuario al mes, Team a 60 y Ultra a 200 con facturación mensual.',
        },
        {
          type: 'paragraph',
          text: 'Si ejecutar muchos agentes a la vez es la carga que tienes de verdad, esta es una herramienta seria. La comparamos con nuestro espacio de trabajo en <a href="/es/guias/superset-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Superset vs CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde gana:</strong>',
        },
        {
          type: 'list',
          items: [
            'Pensada para muchos agentes a la vez, con 21 agentes integrados y cualquier CLI como agente propio',
            'Espacio con forma de IDE, con tablero de tareas, medidores de cuota y app para iPhone con Pro',
            'El código está en GitHub y recibe commits de forma activa',
            'Planes para equipos, automatizaciones y workspaces en la nube (beta) para quien trabaja en equipo',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde se queda corta:</strong>',
        },
        {
          type: 'list',
          items: [
            'Todavía no hay versión para Windows; Linux es un AppImage experimental, según su README a 29 de diciembre de 2026',
            'Las funciones de equipo y las automatizaciones van en planes de pago, desde 20 $ por usuario al mes',
          ],
        },
      ],
    },
    {
      id: 'paseo',
      title: 'Paseo: la que puedes supervisar desde el móvil',
      content: [
        {
          type: 'paragraph',
          text: 'Paseo se define como un entorno de desarrollo agéntico, y su parte móvil no es una palabra de marketing. Tiene apps reales en la App Store de iOS y en Google Play, apoyadas en un demonio autoalojado que también sirve a los clientes de escritorio, web y CLI; la app de escritorio arranca el demonio por ti. Esa arquitectura es todo su argumento: los agentes corren en tu máquina y tú los revisas desde donde estés.',
        },
        {
          type: 'paragraph',
          text: 'El repositorio getpaseo/paseo tenía unas 29.100 estrellas y un commit del 29 de diciembre de 2026, y desde el 27 de agosto de 2026 su código propio usa licencia <a href="https://github.com/getpaseo/paseo/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Apache 2.0</a>, en lugar de AGPL-3.0. Ejecuta Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity y Muse Code de forma nativa y decenas más a través de ACP, como Cursor, Kimi, Grok, Devin y Cline, la lista de agentes publicada más amplia de esta guía. Te da git worktrees, revisión de diffs, salida de los agentes en directo y entrada por voz local, y dice claramente que no tiene telemetría ni login obligatorio.',
        },
        {
          type: 'paragraph',
          text: 'Las dos herramientas permiten responder desde el móvil. Para Android, Paseo enlaza a Google Play y CodeAgentSwarm ofrece una beta. En iOS, ambas están en la App Store. Compara dónde se ejecutan las sesiones y cómo se conectan los dispositivos en <a href="/es/guias/paseo-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo vs CodeAgentSwarm</a>.',
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde gana:</strong>',
        },
        {
          type: 'list',
          items: [
            'Apps móviles reales en la App Store de iOS y en Google Play, además de clientes de escritorio, web y CLI',
            'Demonio autoalojado, así que los agentes y el código se quedan en tu máquina',
            'Apache 2.0, open source completo',
            'Seis agentes nativos y decenas más por ACP, incluidos todos los CLIs que soportamos',
            'Sin telemetría y sin login obligatorio, según su propia web',
            'Entrada por voz que funciona en local',
          ],
        },
        {
          type: 'paragraph',
          text: '<strong>Dónde se queda corta:</strong>',
        },
        {
          type: 'list',
          items: [
            'Un demonio autoalojado es una cosa más que levantar y mantener levantada, un coste si lo que querías era una sola app',
            'Algunos agentes funcionan con adaptadores ACP y no con la CLI del proveedor; su documentación dice que Antigravity solo funciona en modo de acceso total',
          ],
        },
      ],
    },
    {
      id: 'the-rest',
      title: 'Conductor, Claude Squad, Vibe Kanban, Nimbalyst y opcode',
      content: [
        {
          type: 'paragraph',
          text: 'Cinco herramientas más que pertenecen a la categoría, cada una por un motivo más concreto.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Conductor',
          id: 'tool-conductor',
        },
        {
          type: 'paragraph',
          text: 'Conductor es software propietario con una app para macOS, sandboxes gestionados en la nube y, desde octubre de 2026, una app para iOS, para Claude Code, Codex, Cursor y OpenCode. Pro añade workspaces en la nube que siguen funcionando cuando cierras la app, colaboración multijugador para hasta cinco usuarios Pro y una API HTTP en beta; el precio empieza en 0 $ en local y 50 $/mes en Pro. Su documentación de instalación dice que aún no está disponible para Windows ni Linux, y no tiene repositorio público. Comparativa completa en <a href="/es/guias/conductor-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Claude Squad',
          id: 'tool-claude-squad',
        },
        {
          type: 'paragraph',
          text: 'Claude Squad gestiona varios agentes de terminal, como Claude Code, Codex, Gemini y Aider, como sesiones de tmux, y puede lanzar un comando local cualquiera. Tiene licencia AGPL-3.0 y unas 9.000 estrellas a 21 de diciembre de 2026. Su última versión, v1.0.20, es del 20 de agosto de 2026, y su último commit, del 13 de noviembre de 2026. No tiene interfaz gráfica, lo que es una ventaja si quieres usarlo en una máquina remota por SSH y un problema si buscabas diffs y notificaciones en el escritorio. Para los puristas del terminal es la opción más natural. Comparamos los dos enfoques en <a href="/es/guias/claude-squad-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Squad vs CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Vibe Kanban',
          id: 'tool-vibe-kanban',
        },
        {
          type: 'paragraph',
          text: '<a href="https://www.vibekanban.com/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Vibe Kanban</a> organiza el trabajo en un tablero de incidencias. Su web anuncia que la comunidad asume el mantenimiento. GitHub muestra una <a href="https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">versión del 5 de diciembre</a>. Compara el flujo de trabajo en <a href="/es/guias/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban frente a CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Nimbalyst',
          id: 'tool-nimbalyst',
        },
        {
          type: 'paragraph',
          text: 'Nimbalyst reúne sesiones de agentes y editores de documentos, diagramas, bocetos y código. Su <a href="https://github.com/nimbalyst/nimbalyst" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio MIT</a> tenía unas 2.300 estrellas y un commit del 29 de diciembre de 2026. <a href="https://nimbalyst.com/pricing" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Wiki Teams</a> es gratis durante la beta y anuncia un precio de 20 dólares por usuario al mes. Consulta <a href="/es/guias/nimbalyst-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst frente a CodeAgentSwarm</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'opcode',
          id: 'tool-opcode',
        },
        {
          type: 'paragraph',
          text: 'opcode es una interfaz de escritorio y toolkit para Claude Code con licencia AGPL-3.0, con builds para macOS y Linux en su última versión, v0.2.0, del 31 de agosto de 2025. Comprobado el 21 de diciembre de 2026, su último commit en la rama principal es una <a href="https://github.com/winfunc/opcode/commit/c24004d3bbc910bd30b49d402daec254dac26ab2" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">corrección del 6 de noviembre</a> para la salida del chat y las rutas de proyecto, el primer cambio de código desde el 16 de octubre de 2025. Una corrección tras casi un año no demuestra que su integración con Claude Code haya seguido el ritmo de un año de versiones de Claude Code. Revisa las versiones y los cambios funcionales antes de decidir si te encaja.',
        },
      ],
    },
    {
      id: 'also-worth-knowing',
      title: 'Herramientas pequeñas, cambios de nombre y cierres',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://github.com/greenfield-inc/Pane" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Pane</a> ejecuta agentes de terminal en macOS, Windows y Linux. Usa la licencia AGPL-3.0 y permite asignar una rama a cada función. El repositorio tenía unas 800 estrellas el 29 de diciembre de 2026 y publicó la v2.4.290 el 20 de diciembre.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://parallelcode.app/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Parallel Code</a> da a cada tarea un worktree y ejecuta Claude Code, Codex, OpenCode, Copilot y Antigravity. Está disponible para macOS y Linux. El <a href="https://github.com/johannesjo/parallel-code" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio</a> tenía unas 1.100 estrellas el 29 de diciembre de 2026. La versión 6.0.1 salió el 7 de diciembre.',
        },
        {
          type: 'paragraph',
          text: '<strong>Crystal ahora es Nimbalyst.</strong> El repositorio antiguo stravu/crystal (MIT, unas 3.100 estrellas, último commit del 26 de febrero de 2026) lo dice directamente y enlaza a nimbalyst.com. Si encuentras una guía que recomienda Crystal, no está mal, solo está desactualizada. El repositorio actual es nimbalyst/nimbalyst. <strong>Superset ahora es Paradev</strong> por lo mismo: mismo producto, nombre nuevo desde el 12 de octubre de 2026.',
        },
        {
          type: 'paragraph',
          text: '<strong>Terragon ha cerrado.</strong> terragonlabs.com sirve ahora una página titulada "Terragon Shutdown" sobre su cierre del 9 de febrero de 2026, y el repositorio terragon-labs/terragon-oss describe el producto en pasado: era un orquestador remoto de agentes en segundo plano para ejecutar Claude Code, Codex y otros CLIs de programación en la nube. Aparece en listas antiguas de esta categoría, así que conviene saber por qué ya no es una opción.',
        },
        {
          type: 'paragraph',
          text: '<strong>Los proveedores también ejecutan sesiones en paralelo.</strong> <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code Desktop</a> ejecuta sesiones en paralelo con aislamiento de Git, cada una en su propio worktree, en macOS y Windows, con una beta para Linux. La <a href="https://developers.openai.com/codex/app" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">página de la app de Codex</a> de OpenAI lleva a la app de escritorio de ChatGPT, que ejecuta proyectos en paralelo en macOS, Windows y Linux y documenta los git worktrees. Dentro de la CLI, Claude Code tiene además los <a href="/es/guias/agent-teams-de-claude-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent Teams</a> experimentales. Cada una ejecuta solo el agente de su proveedor. Si usas un único agente, empieza por ahí; las herramientas de esta guía tienen sentido cuando mezclas proveedores.',
        },
      ],
    },
    {
      id: 'frameworks',
      title: 'LangGraph, CrewAI y AutoGen juegan en otra liga',
      content: [
        {
          type: 'paragraph',
          text: 'LangGraph, CrewAI y AutoGen salen constantemente en las respuestas a "mejores herramientas para varios agentes de IA", y no pintan nada en esta comparativa. Son frameworks para construir sistemas de agentes escribiendo código. Los añades como dependencia, defines los agentes y el flujo entre ellos, y el resultado es una aplicación que has escrito tú. En eso son excelentes, y ninguno existe para ejecutar Claude Code en un terminal y avisarte de que necesita un permiso.',
        },
        {
          type: 'paragraph',
          text: 'La distinción en una línea: los frameworks sirven para construir agentes, las herramientas de esta guía sirven para supervisar los CLIs de programación que ha construido otro. Con los primeros escribes código. Con las segundas miras cómo se escribe el código.',
        },
        {
          type: 'paragraph',
          text: 'Puedes usar las dos cosas, y cuando lo haces no se solapan. Un equipo puede montar su pipeline interno de agentes con LangGraph y aun así abrir CodeAgentSwarm, T3 Code o Paseo para escribir ese pipeline con tres agentes a la vez. Si una respuesta genérica te ofreció CrewAI cuando preguntaste cómo ejecutar varias sesiones de Claude Code en paralelo, esa respuesta se equivocó de categoría, y ahora ya tienes la lista buena.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué herramienta permite usar Claude Code y Codex juntos en Windows o Linux?',
      answer: 'CodeAgentSwarm admite ambos agentes en macOS, Windows y Linux. Puedes supervisar sesiones separadas en un espacio y usar Git worktrees para aislar cambios. Es de código cerrado y gratis durante la beta abierta; necesitas tu propio acceso a los proveedores. Compara los datos de plataforma y licencia de la tabla, con sus fechas, antes de elegir una alternativa.',
    },
    {
      question: '¿CodeAgentSwarm es open source?',
      answer: 'No. CodeAgentSwarm es de código cerrado y no hay repositorio público de la app. Es gratis durante la beta, con las funciones Pro incluidas. Si el open source es un requisito, T3 Code (MIT), Paseo (Apache 2.0), Nimbalyst (MIT), Claude Squad (AGPL-3.0), Vibe Kanban (Apache-2.0) y Paradev, antes Superset (MIT desde el 4 de noviembre de 2026), son alternativas open source de la misma categoría.',
    },
    {
      question: '¿Cuáles de estas herramientas se mantienen activamente en 2026?',
      answer: 'El 29 de diciembre de 2026 encontramos commits de la última semana en la rama principal de T3 Code, Paradev, Paseo, Nimbalyst y Pane. Parallel Code tuvo su último commit el 28 de diciembre. Vibe Kanban publicó una versión el 5 de diciembre y anunció que la comunidad asume el mantenimiento. Los últimos commits de Claude Squad y opcode eran del 13 y del 6 de noviembre respectivamente.',
    },
    {
      question: '¿LangGraph, CrewAI o AutoGen son alternativas a estas herramientas?',
      answer: 'No. LangGraph, CrewAI y AutoGen son frameworks para construir sistemas de agentes escribiendo código: los importas en un programa que escribes tú. Las herramientas de esta guía son aplicaciones que ejecutan y supervisan CLIs de programación como Claude Code y Codex en tu máquina, con diffs, notificaciones y gestión de sesiones. Resuelven problemas distintos y puedes usar las dos cosas a la vez.',
    },
    {
      question: '¿Qué ha pasado con Crystal?',
      answer: 'Crystal pasó a llamarse Nimbalyst. Para consultar la actividad actual, busca nimbalyst/nimbalyst en GitHub. El antiguo repositorio stravu/crystal remite al proyecto nuevo.',
    },
    {
      question: '¿Terragon sigue disponible?',
      answer: 'No. Terragon cerró. terragonlabs.com sirve una página titulada Terragon Shutdown, y su repositorio terragon-labs/terragon-oss describe el producto en pasado, como un orquestador remoto de agentes en segundo plano que ejecutaba Claude Code, Codex y otros CLIs de programación en la nube. Todavía aparece en listas antiguas de la categoría, pero ya no es una opción.',
    },
    {
      question: '¿Estas herramientas sustituyen a Claude Code o a Codex?',
      answer: 'No. Todas las herramientas de esta guía funcionan encima de los CLIs de programación y de las suscripciones que ya tienes. Lanzan Claude Code, Codex CLI, OpenCode y otros como procesos reales, y les añaden paralelismo, aislamiento, revisión de diffs, notificaciones y gestión de sesiones. Ninguna es proveedor de modelos, así que sigues necesitando tu propia cuenta en Anthropic, OpenAI o el proveedor que use tu agente.',
    },
  ],
}

export default guide
