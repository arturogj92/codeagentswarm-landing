import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'interfaz-grafica-claude-code',
    locale: 'es',
    title: 'Interfaz gráfica de Claude Code: una app de escritorio visual para tus CLIs de IA',
    metaTitle: 'Interfaz gráfica de Claude Code: app, tareas y diffs (2026)',
    metaDescription: 'Una interfaz gráfica de Claude Code es una app de escritorio sobre el CLI. CodeAgentSwarm le da a Claude Code un workspace visual, tablero, diffs y avisos.',
    intro: 'Anthropic ofrece una interfaz gráfica para Claude Code. CodeAgentSwarm es una aplicación independiente para macOS, Windows y Linux en la que también puedes revisar los cambios de Claude junto a Codex y otros agentes. Prueba con un cambio pequeño para decidir qué interfaz te sirve.',
    ctaText: 'Abre un proyecto, pide a Claude Code un cambio en un solo archivo y revisa el diff antes del commit.',
    ctaAgent: 'claude-code',
    highlightedWords: ['interfaz gráfica de Claude Code', 'app de escritorio'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'claude-code-gui',
    relatedSlug: 'panel-de-control-claude-code',
  },
  sections: [
    {
      id: 'what-is-a-claude-code-gui',
      title: '¿Qué es una interfaz gráfica de Claude Code?',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: '<a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code para escritorio</a> permite abrir sesiones en paralelo y revisar cambios de forma visual. Si solo usas Claude y su app encaja con tu equipo, empieza por ahí.',
        },
        {
          type: 'paragraph',
          text: 'Una aplicación independiente como CodeAgentSwarm te permite usar también la <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">interfaz de Codex</a> y tener un <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">panel para varios proyectos</a>. En la vista de lista puedes localizar una sesión por tarea y estado antes de abrir sus cambios.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Tu cuenta del proveedor determina los modelos disponibles y los límites de uso. CodeAgentSwarm incluye Pro durante la beta de escritorio.',
        },
        {
          type: 'paragraph',
          text: 'Para dos tareas de Claude, consulta <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo abrir sesiones independientes</a>. Si quieres revisar con Codex una corrección de Claude, prueba el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio de los gastos de envío</a>.',
        },
      ],
    },
    {
      id: 'review-one-change',
      title: 'Prueba a revisar un solo archivo en la interfaz',
      content: [
        {
          type: 'paragraph',
          text: 'Abre en CodeAgentSwarm una copia del proyecto sin cambios pendientes e inicia Claude Code. Revisa la carpeta y los permisos. Elige un archivo Markdown con un enlace roto o usa una copia de prueba.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Comprueba los enlaces relativos de README.md. Indica un enlace roto y el archivo al que debería apuntar. Espera mi aprobación. Si la doy, cambia solo ese enlace. No hagas commit.',
        },
        {
          type: 'list',
          items: [
            '<strong>Antes de aprobar,</strong> comprueba que existe el destino. Si todos los enlaces funcionan, lo correcto es que no haya cambios.',
            '<strong>Tras la edición,</strong> abre los cambios y comprueba la ruta original y la nueva. Revisa si se ha tocado el formato de otras líneas.',
            '<strong>Antes del commit,</strong> prueba el enlace desde la vista previa del README. Una ruta válida también puede llevar a la página equivocada.',
          ],
        },
      ],
    },
    {
      id: 'what-you-get-in-the-gui',
      title: 'Qué te da la interfaz',
      content: [
        {
          type: 'paragraph',
          text: 'Sigue un cambio desde la primera petición hasta la revisión final. Estos son los controles que puedes usar en cada paso.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Un workspace visual con varios terminales',
          id: 'visual-workspace',
        },
        {
          type: 'paragraph',
          text: 'En vez de un terminal en una ventana, tienes una rejilla de varios terminales en una sola app. Cada uno ejecuta su propia sesión de Claude Code, sobre el mismo proyecto o sobre proyectos distintos. Puedes organizarlos, centrarte en uno y echar un vistazo al resto, que es el núcleo de cualquier panel de Claude Code usable. Para montarlo paso a paso, mira <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar varias sesiones de Claude Code</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Vincula la tarea con la sesión que la ejecuta',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Con la conexión MCP de CodeAgentSwarm configurada, pide a Claude Code que actualice una tarea mientras trabaja. Guarda en la tarjeta los criterios de aceptación para que quien revise sepa qué probar. Consulta <a href="/es/guias/gestion-de-tareas-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo gestionar tareas con Claude Code</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Historial buscable de todas las sesiones',
          id: 'searchable-history',
        },
        {
          type: 'paragraph',
          text: 'Claude Code ya guarda conversaciones y permite retomar sesiones anteriores. CodeAgentSwarm reúne los historiales de agentes compatibles en una interfaz con búsqueda entre proyectos. La <a href="/es/guias/historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial de Claude Code</a> explica la reanudación nativa y la búsqueda compartida.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Diffs en vivo de lo que cambió el agente',
          id: 'live-diffs',
        },
        {
          type: 'paragraph',
          text: 'Abre la <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">vista de cambios en tiempo real</a> y compara los archivos con el alcance pedido. Si dos sesiones pueden escribir en la misma carpeta, el diff por sí solo no identifica al autor de cada línea.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notificaciones de escritorio',
          id: 'notifications',
        },
        {
          type: 'paragraph',
          text: 'Cuando una sesión termina su tarea o se para a preguntarte algo, recibes una notificación de escritorio nativa. Puedes trabajar en un terminal y dejar que el resto te avise cuando te necesite, en lugar de estar pendiente de un prompt que puede tardar minutos en responder.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Controles de permisos que puedes pulsar',
          id: 'permission-controls',
        },
        {
          type: 'paragraph',
          text: 'Los controles de permisos granulares te dejan decidir qué puede hacer el agente sin supervisión y qué queda bajo tu aprobación. Lo configuras en la interfaz en lugar de hacer malabares con flags de línea de comandos, algo que importa más en cuanto hay varias sesiones actuando a la vez.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Accesos directos a proyectos y un marketplace de skills + MCP',
          id: 'shortcuts-marketplace',
        },
        {
          type: 'paragraph',
          text: 'Los accesos directos a proyectos te dejan saltar directo a los repos en los que trabajas sin reescribir rutas. Un marketplace de skills integrado y un marketplace de MCP te dejan añadir capacidades y conectar herramientas externas desde la interfaz, así el workspace crece contigo en lugar de quedarse en un terminal pelado.',
        },
      ],
    },
    {
      id: 'how-it-compares-to-the-raw-terminal',
      title: 'Cómo se compara con el terminal pelado',
      content: [
        {
          type: 'paragraph',
          text: 'Haz la misma revisión en ambas interfaces. Cuenta cuántas veces tienes que cambiar de ventana para localizar la tarea, ver sus cambios y volver a la conversación.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Lo que el terminal pelado ya hace bien',
          id: 'terminal-strengths',
        },
        {
          type: 'list',
          items: [
            'No hace falta instalar otro espacio de trabajo si ya usas Claude Code',
            'Para una sola sesión, centrada en una tarea, es todo lo que necesitas',
            'Toda la potencia del agente, un envoltorio no esconde ni quita nada',
            'Se programa y se encadena con pipes como cualquier otra herramienta de línea de comandos',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Dónde el terminal se vuelve incómodo',
          id: 'terminal-pain',
        },
        {
          type: 'list',
          items: [
            'Varias sesiones a la vez se convierten en un montón de pestañas que parecen iguales',
            'Los avisos dependen del terminal y de los hooks que configures',
            'Las conversaciones guardadas de distintos agentes están en historiales separados',
            'Revisar cambios de varias sesiones exige seguir sus repositorios y ramas',
            'Hay que revisar los permisos de cada sesión, uses la interfaz que uses',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Lo que añade la interfaz por encima',
          id: 'gui-adds',
        },
        {
          type: 'paragraph',
          text: 'Una ventana compartida resulta útil cuando el siguiente paso depende de otra sesión. Puedes consultar la tarea al revisar los cambios y recuperar la conversación que explica el resultado esperado.',
        },
        {
          type: 'image',
          alt: 'Tablero Kanban actual con columnas Pending, Auto, In Progress, In Testing y Completed',
          src: '/images/guides/task-board-current.webp',
          caption: 'Tareas de ejemplo de tres proyectos, con sus colores y la cola Auto visible.',
          size: 'full',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Mantén tus scripts en la terminal habitual. Usa la vista gráfica para tareas en las que te sirva un tablero o una revisión con distintos proveedores.',
        },
        {
          type: 'paragraph',
          text: 'Para seguir una sesión fuera de casa, consulta <a href="/es/guias/app-movil-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code en el móvil</a>. Para instalar la CLI, sigue la guía de <a href="/es/guias/claude-code-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>, <a href="/es/guias/claude-code-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> o <a href="/es/guias/claude-code-en-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Existe una interfaz gráfica para Claude Code?',
      answer: 'Sí. Anthropic ofrece una interfaz de escritorio para Claude Code. CodeAgentSwarm es una opción independiente para macOS, Windows y Linux que reúne Claude Code con otros agentes, tareas por proyecto, historial buscable, diffs en vivo y notificaciones.',
    },
    {
      question: '¿Una interfaz gráfica de Claude Code reemplaza al CLI?',
      answer: 'CodeAgentSwarm usa la CLI de Claude Code. Puedes seguir ejecutando comandos en tu terminal y Anthropic controla el acceso a los modelos.',
    },
    {
      question: '¿Cuál es la diferencia entre el terminal de Claude Code y un panel de Claude Code?',
      answer: 'La terminal te permite ejecutar comandos y conversar con el agente. Un panel agrupa el estado de las sesiones, tareas, historial y cambios de varios proyectos.',
    },
    {
      question: '¿CodeAgentSwarm funciona con Claude Code en Windows y macOS?',
      answer: 'Sí. CodeAgentSwarm es una app de escritorio para macOS, Windows y Linux. Se instala en local, ejecuta el CLI de Claude Code en tu máquina y usa tu propia suscripción de Claude. No hay ningún modelo ni plan aparte.',
    },
    {
      question: '¿La misma interfaz puede ejecutar Codex y Antigravity también?',
      answer: 'Sí. CodeAgentSwarm no está atado a un solo proveedor. Cada terminal tiene un selector de agente, así que puedes poner uno en Claude Code, otro en Codex CLI y otro en Antigravity CLI, todo en el mismo workspace visual. El montaje entre proveedores se cubre en la guía del enjambre de agentes CLI de IA.',
    },
    {
      question: '¿Necesito una interfaz gráfica de Claude Code si solo ejecuto una sesión?',
      answer: 'No necesariamente. Para una sola sesión centrada en una tarea, el terminal pelado es suficiente. Una interfaz se gana su sitio en cuanto ejecutas varias sesiones, quieres avisos cuando el agente termina, necesitas historial buscable, o quieres ver diffs y gestionar permisos de forma visual en lugar de en el scrollback y los flags.',
    },
  ],
}

export default guide
