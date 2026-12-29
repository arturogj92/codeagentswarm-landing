import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'panel-de-control-claude-code',
    locale: 'es',
    title: 'Panel de control de Claude Code: gestiona todas tus sesiones desde una ventana',
    metaTitle: 'Panel de control de Claude Code: gestiona tus sesiones (2026)',
    metaDescription: 'Un panel de control de Claude Code te deja supervisar y gestionar todas tus sesiones desde una ventana: estado por terminal, tablero kanban, avisos e historial.',
    intro: 'Usa el panel de Claude Code para decidir qué sesión abrir primero. En CodeAgentSwarm empieza por las que esperan una decisión y luego revisa los cambios terminados. En la misma lista puedes seguir Claude Code, Codex y otros agentes en macOS, Windows o Linux.',
    ctaText: 'Abre dos sesiones en la vista de lista. Identifica cuál espera tu respuesta y revisa los cambios de la otra sin cambiar de proyecto.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Panel de control de Claude Code', 'todas tus sesiones'],
    publishedAt: '2026-07-13',
    updatedAt: '2026-12-29',
    alternateSlug: 'claude-code-dashboard',
    relatedSlug: 'coordinador-agentes-ia',
  },
  sections: [
    {
      id: 'the-status-problem',
      title: '¿Qué sesión abro primero?',
      content: [
        {
          type: 'table',
          headers: ['Qué ves', 'Qué comprobar antes de actuar'],
          rows: [
            ['Espera una respuesta', 'Abre la pregunta. Comprueba el proyecto y el comando o archivo propuestos antes de aprobar nada.'],
            ['Ha terminado', 'Lee el resultado, revisa los cambios y comprueba qué tests se ejecutaron. Un turno puede terminar con tests fallidos.'],
            ['Sigue trabajando', 'Revisa la actividad y los archivos previstos. Si otra sesión no toca esos archivos, deja que continúe.'],
            ['Sin actividad reciente', 'Lee el último mensaje y comprueba si hay un comando en curso o un límite del proveedor antes de duplicar la tarea.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si estás eligiendo entre <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la interfaz de escritorio de Anthropic</a> y una app independiente, consulta la <a href="/es/guias/interfaz-grafica-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de interfaces gráficas de Claude Code</a>.',
        },
      ],
    },
    {
      id: 'what-the-dashboard-shows',
      title: 'Qué te enseña el panel',
      content: [
        {
          type: 'paragraph',
          text: 'La vista de sesiones indica dónde mirar. La tarjeta, la conversación y los cambios de archivos ayudan a decidir el siguiente paso.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Todos los terminales en una ventana, cada uno con su estado',
          id: 'terminals-with-status',
        },
        {
          type: 'paragraph',
          text: 'Abre la vista de lista cuando tengas <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Claude Code</a>. Compara el proyecto, título, actividad y estado. Si dos filas tienen títulos parecidos, comprueba la carpeta antes de dar instrucciones.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
          size: 'medium',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Un tablero de tareas conectado a tus terminales',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Usa una tarjeta para guardar el responsable, los archivos previstos y una comprobación que se pueda repetir. Con la conexión MCP de CodeAgentSwarm, los agentes pueden actualizar tarjetas. Consulta cómo <a href="/es/guias/gestion-de-tareas-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">asignar una tarea</a> y <a href="/es/guias/kanban-automatico-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">poner trabajo en cola con Auto Kanban</a>.',
        },
        {
          type: 'image',
          alt: 'Tablero Kanban actual con columnas Pending, Auto, In Progress, In Testing y Completed',
          src: '/images/guides/task-board-current.webp',
          caption: 'Tareas de ejemplo de tres proyectos, con sus colores y la cola Auto visible.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Avisos cuando un agente termina o se atasca',
          id: 'notifications',
        },
        {
          type: 'paragraph',
          text: 'Configura los <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">avisos de finalización y de solicitudes de respuesta</a>. Haz una prueba con una tarea breve antes de depender de ellos en otra más larga.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Historial buscable de todas las conversaciones',
          id: 'searchable-history',
        },
        {
          type: 'paragraph',
          text: 'Busca un archivo o mensaje de error en las <a href="/es/guias/historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">conversaciones guardadas</a>. Comprueba la fecha, el agente y el proyecto. La opción de reanudar depende del proveedor y de la sesión.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cambios de archivos de un vistazo',
          id: 'file-changes',
        },
        {
          type: 'paragraph',
          text: 'Compara el diff con la lista de archivos previstos. Si dos agentes trabajan en la misma carpeta, los cambios pueden solaparse. Comprueba las ramas antes de atribuir una edición a una sesión.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cambio de proyecto con un clic',
          id: 'project-switching',
        },
        {
          type: 'paragraph',
          text: 'Los accesos directos a proyectos de la barra superior abren un terminal nuevo ya dentro de un proyecto concreto, con el agente y los ajustes de arranque que guardaste para él. Gestionar sesiones en varios repos deja de significar "navega a la carpeta y reescribe el comando" y pasa a ser un clic por proyecto.',
        },
      ],
    },
    {
      id: 'managing-a-real-session',
      title: 'Gestionar una sesión de trabajo real desde el panel',
      content: [
        {
          type: 'paragraph',
          text: 'Imagina que la tienda cobra a veces gastos de envío en pedidos con derecho a envío gratis. Así puedes seguir la corrección entre tres sesiones.',
        },
        {
          type: 'list',
          items: [
            'Anota el umbral en la tarjeta. El envío es gratis a partir de 5.000 céntimos, inclusive.',
            'Asigna la función de cálculo a la primera sesión y los tests a la segunda. Abre ambas en worktrees separados desde el mismo commit.',
            'Deja la tercera en modo de solo lectura. Pídele que compruebe los criterios y espere los identificadores de ambos commits.',
            'Si los tests terminan primero, abre el resultado. Un fallo justo en 5.000 sobre el código anterior demuestra que el test detecta el error.',
            'Si la sesión que corrige la función pide editar también los tests, deja esos archivos a cargo de la segunda sesión.',
            'Revisa ambos cambios, júntalos en una rama de revisión y ejecuta los tests allí. Da a la tercera sesión el identificador del commit combinado.',
            'Cierra la tarea tras contrastar los tres importes con el requisito.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Puedes <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar los tres tests en local</a> o usar las <a href="/es/guias/coordinador-agentes-ia#review-handoff" class="text-neon-cyan hover:text-neon-purple transition-colors">instrucciones para el coordinador</a> para repetir la revisión.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'El panel no es solo para Claude. Cada terminal tiene un selector de agente, así que el mismo tablero y los mismos estados funcionan cuando algunas de tus sesiones ejecutan Codex, Antigravity CLI u opencode junto a Claude Code.',
        },
      ],
    },
    {
      id: 'dashboard-vs-plain-terminals',
      title: 'Panel vs malabares con terminales sueltos',
      content: [
        {
          type: 'paragraph',
          text: 'Los títulos de terminal, tmux y los hooks pueden cubrir gran parte del flujo. Compara cuánto tardas en responder a una pregunta concreta. ¿Qué tarea te espera y qué ha tocado?',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Lo que pestañas y tmux te dejan a ti',
          id: 'tabs-tmux-gaps',
        },
        {
          type: 'list',
          items: [
            '¿Qué actualiza el título o estado de cada tarea?',
            '¿Qué aviso te indica que una tarea en segundo plano necesita respuesta?',
            '¿Dónde guardas el responsable y los criterios de aceptación?',
            '¿Cómo buscas conversaciones anteriores entre proveedores?',
            '¿Qué rama y cambios corresponden al trabajo que revisas?',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Lo que el panel asume por ti',
          id: 'dashboard-takes-over',
        },
        {
          type: 'list',
          items: [
            'El estado por terminal y los títulos dinámicos responden "qué está haciendo cada uno" de un vistazo.',
            'Las notificaciones sacan a la luz las sesiones terminadas y bloqueadas en el momento en que ocurre.',
            'Vincula una tarjeta a la sesión y pide al agente que guarde el plan y el resultado mediante MCP.',
            'Filtra el historial guardado por proyecto o agente y retoma las conversaciones compatibles.',
            'Los cambios de archivos se ven por terminal y por proyecto, en formato diff.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para una sesión ocasional, tu terminal habitual o la app del proveedor pueden ser suficientes. Considera CodeAgentSwarm cuando quieras tareas, historial y estado compartidos entre proveedores. Los agentes en paralelo pueden editar los mismos archivos: usa <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktrees separados si necesitas copias aisladas</a> y revisa el resultado antes de integrarlo.',
        },
      ],
    },
    {
      id: 'getting-started',
      title: 'Cómo empezar con el panel',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es gratis durante la beta abierta, con todas las funciones Pro incluidas. Se instala en local en macOS, Windows o Linux y ejecuta la CLI oficial de Claude Code en terminales estándar con tu cuenta actual de Anthropic. CodeAgentSwarm añade un panel y una capa de supervisión; Anthropic sigue proporcionando el modelo y definiendo tu plan y tus límites de uso.',
        },
        {
          type: 'paragraph',
          text: 'Activa las notificaciones, abre un proyecto y prueba con una tarea pequeña que necesite tu respuesta. Para contestar desde fuera, <a href="/es/guias/app-movil-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">vincula el móvil con Mobile Connect</a>. Mantén conectado el ordenador que ejecuta el Chat.',
        },
        {
          type: 'paragraph',
          text: 'Añade otra sesión cuando ya puedas identificar el proyecto y comprobar el resultado de la primera.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Existe un panel de control oficial de Anthropic para Claude Code?',
      answer: 'Sí. Anthropic ofrece Claude Code en su app de escritorio, con sesiones paralelas y revisión visual de diffs. CodeAgentSwarm es un espacio independiente para supervisar Claude Code junto a otros agentes, con tareas por proyecto, historial y notificaciones compartidos.',
    },
    {
      question: '¿Puedo gestionar varias sesiones de Claude Code desde un solo panel?',
      answer: 'Sí, para eso existe CodeAgentSwarm. Todas tus sesiones corren como terminales en un solo workspace, cada una con un título dinámico y un estado visible. Asignas tareas a los terminales en el tablero kanban, recibes un aviso cuando una sesión termina o necesita algo, y buscas en el historial de todas las conversaciones desde un solo sitio.',
    },
    {
      question: '¿El panel muestra el consumo o el coste en tokens de Claude Code?',
      answer: 'CodeAgentSwarm puede mostrar cuotas y ventanas de uso del proveedor cuando la cuenta y la integración elegidas ofrecen esa información. Ese indicador es distinto de un informe de facturación: consulta la cuenta del proveedor para conocer los cargos y límites oficiales.',
    },
    {
      question: '¿El panel cambia cómo funciona Claude Code?',
      answer: 'No. Por debajo es el mismo CLI de Claude Code corriendo en un terminal de verdad, con el mismo modelo y tu propia suscripción de Claude. El panel añade visibilidad y control a su alrededor: estados, tareas, notificaciones, historial y diffs. Puedes volver a un terminal pelado cuando quieras, nada queda encerrado.',
    },
    {
      question: '¿El mismo panel puede gestionar agentes que no sean Claude Code?',
      answer: 'Sí. Cada terminal de CodeAgentSwarm tiene un selector de agente, así que el mismo workspace puede ejecutar Claude Code, Codex, Antigravity CLI y opencode en paralelo. El tablero de tareas, los estados, las notificaciones y el historial funcionan igual sea cual sea el agente de cada terminal.',
    },
    {
      question: '¿Cómo me avisa el panel de que una sesión necesita mi respuesta?',
      answer: 'De dos formas. El propio terminal muestra un estado de espera, así que un vistazo al workspace revela qué sesión está bloqueada. Y salta una notificación de escritorio nativa cuando una sesión se para a preguntarte algo o termina su tarea, así que te enteras aunque estés centrado en otro terminal o en otra app.',
    },
  ],
}

export default guide
