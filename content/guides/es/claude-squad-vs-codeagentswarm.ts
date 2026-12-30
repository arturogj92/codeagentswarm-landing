import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'claude-squad-vs-codeagentswarm',
    locale: 'es',
    title: 'Claude Squad vs CodeAgentSwarm | ¿tmux o escritorio?',
    metaTitle: 'Claude Squad vs CodeAgentSwarm | ¿tmux o escritorio?',
    metaDescription: 'Compara Claude Squad en tmux con CodeAgentSwarm en el escritorio. Revisa los worktrees, la compatibilidad con Windows y los avisos de cada agente.',
    intro: `Claude Squad ejecuta sesiones independientes en tmux. Si trabajas por SSH, puedes seguir en esa terminal. CodeAgentSwarm reúne sesiones, permisos y cambios de varios proyectos en una aplicación para macOS, Windows y Linux.

Somos el equipo de CodeAgentSwarm. Prueba una tarea en cada herramienta y comprueba cómo la recuperas al volver.`,
    ctaText: 'Abre dos sesiones en CodeAgentSwarm y deja una pendiente de aprobación. Comprueba si el aviso y la lista de proyectos te ayudan a volver a ella.',
    ctaAgent: 'comparison',
    highlightedWords: ['Claude Squad', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'claude-squad-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'La diferencia en una frase',
      content: [
        {
          type: 'paragraph',
          text: 'Claude Squad gestiona varios agentes de programación con IA dentro de tu terminal, mientras que CodeAgentSwarm le da a ese mismo paralelismo una app de escritorio con notificaciones, historial de conversaciones buscable entre agentes y tablero kanban.',
        },
        {
          type: 'paragraph',
          text: 'Todo lo demás sale de ahí. Uno es una aplicación de terminal que abres con una tecla por SSH, el otro es una ventana que dejas abierta en el segundo monitor. Si prefieres la foto completa de la categoría, empieza por <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">las mejores herramientas para ejecutar varios agentes de IA</a>, y la guía del <a href="/es/guias/enjambre-de-agentes-cli-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">enjambre de agentes CLI de IA</a> explica el flujo de trabajo en sí.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Somos el equipo de CodeAgentSwarm. Revisamos el <a href="https://github.com/smtg-ai/claude-squad" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio público de Claude Squad</a> el 29 de diciembre de 2026. Los demás datos del producto conservan su fecha de revisión salvo que indiquemos una fuente posterior.',
        },
      ],
    },
    {
      id: 'what-is-claude-squad',
      title: 'Qué es Claude Squad',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://smtg-ai.github.io/claude-squad/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Squad</a> es una aplicación de terminal que gestiona varios agentes de IA. Su <a href="https://github.com/smtg-ai/claude-squad" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">README</a> actual menciona Claude Code, Codex, Gemini y Aider, su descripción en GitHub cita además OpenCode y Amp, y permite lanzar comandos locales arbitrarios por sesión mediante el flag de programa o perfiles con nombre.',
        },
        {
          type: 'paragraph',
          text: 'El README explica cómo funciona por dentro: tmux para crear una sesión de terminal aislada por agente, git worktrees para que cada sesión trabaje en su propia rama, y una interfaz de texto para moverte entre ellas. Se instala con Homebrew o con un script de shell, queda como el binario <code>cs</code>, y tmux y la CLI de GitHub aparecen como requisitos previos. La última versión también publica binarios para Windows, pero la documentación de instalación no cubre Windows y el script de instalación pide a quien use Windows que instale tmux con WSL.',
        },
        {
          type: 'list',
          items: [
            'Código abierto con licencia AGPL-3.0 y unas 9.000 estrellas en GitHub (9.030 el 29 de diciembre de 2026)',
            'Última versión (v1.0.20) el 20 de agosto de 2026, y último commit el 13 de noviembre de 2026',
            'Una sesión de tmux y un worktree de Git por tarea para separar las ediciones simultáneas',
            'Una pestaña de diff para revisar cambios, más teclas para commitear, hacer push, pausar y reanudar una sesión',
            'Un modo de aceptación automática en segundo plano (el flag experimental autoyes) para los agentes que preguntan sin parar',
            'Gratis, sin cuenta y sin componente de servidor',
          ],
        },
        {
          type: 'paragraph',
          text: 'Es un diseño realmente bueno para quien ya trabaja en la terminal. No instalas nada más allá de un binario, se ejecuta en la máquina donde vive tu código, y todo es auditable porque el código fuente es público.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Qué es CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es una app de escritorio para ejecutar y supervisar varios agentes de programación con IA en paralelo. Funciona en macOS, Windows y Linux, cada terminal es un proceso de agente real, y eliges el agente por terminal: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'list',
          items: [
            'Notificaciones de escritorio cuando un agente termina o se para a preguntarte algo',
            'Historial de conversaciones buscable de los doce agentes, con reanudación cuando el agente la admite desde cualquier entrada',
            'Diffs de archivos en vivo por terminal, para ver qué toca cada agente mientras trabaja',
            'Modos de permisos según el agente y reglas por herramienta para Claude Code',
            'Un tablero kanban que los propios agentes actualizan por MCP',
            'Git worktrees por sesión, cambio entre proyectos, mensajes de commit con IA e indicador de cuota del proveedor',
            'Marketplaces de skills y de MCP compartidos entre los agentes que uses',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para usar Claude Squad, comprueba que puedes trabajar con tmux y la CLI de GitHub. CodeAgentSwarm es una aplicación de escritorio de código cerrado. CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Con Mobile Connect puedes responder a un Chat mientras tu ordenador sigue conectado. El consumo del proveedor se paga aparte.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Cara a cara',
      content: [
        {
          type: 'table',
          headers: ['', 'Claude Squad', 'CodeAgentSwarm'],
          rows: [
            ['Plataformas', 'Entornos de terminal con tmux y la CLI de GitHub instalados, vía Homebrew o script de shell. Hay binarios para macOS, Linux y Windows, pero una instalación nativa en Windows no está documentada en su web a 23 de noviembre de 2026, y el instalador remite a WSL para tmux en Windows', 'macOS, Windows y Linux. Mobile Connect para iPhone, iPad, Apple Watch y web. Android en beta.'],
            ['Interfaz', 'Interfaz de terminal, guiada por teclado', 'Espacio de trabajo gráfico de escritorio con paneles de terminal'],
            ['Agentes soportados', 'Claude Code, Codex, Gemini y Aider en el README (la descripción del repositorio cita además OpenCode y Amp); comandos locales arbitrarios mediante el flag de programa o perfiles', 'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline'],
            ['Modelo de aislamiento', 'Una sesión de tmux y un git worktree por tarea, con una rama para cada una', 'Un proceso separado por terminal, con git worktrees opcionales por sesión'],
            ['Notificaciones', 'No documentado en su web a 23 de noviembre de 2026', 'Avisos en el escritorio y notificaciones push en el móvil al terminar o pedir una respuesta'],
            ['Historial de conversaciones', 'Las sesiones se pueden pausar y reanudar en la app. Un historial buscable entre agentes no está documentado en su web a 23 de noviembre de 2026', 'Historial buscable de los doce agentes, con reanudación cuando el agente la admite'],
            ['Gestión de tareas', 'Lista de sesiones con su estado. Un tablero kanban no está documentado en su web a 23 de noviembre de 2026', 'Tablero kanban que los agentes actualizan por MCP'],
            ['Código abierto', 'Sí, AGPL-3.0', 'No, código cerrado y sin repositorio público de la app'],
            ['Precio', 'Gratis', 'Gratis durante la beta con Pro incluido, y tú pones tus suscripciones de agentes'],
            ['Último commit público (verificado el 21 dic 2026)', '13 de noviembre de 2026 (última versión v1.0.20 del 20 de agosto de 2026)', 'Código cerrado, sin repositorio público'],
          ],
          caption: 'Revisión del producto del 23 de noviembre de 2026. Actividad en GitHub y versiones comprobadas el 29 de diciembre de 2026.',
        },
      ],
    },
    {
      id: 'when-claude-squad',
      title: 'Cuándo Claude Squad es mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'Son ventajas de verdad, no concesiones de cortesía. Si alguna te describe, Claude Squad gana y deberías usarlo.',
        },
        {
          type: 'list',
          items: [
            '<strong>Trabajas en máquinas remotas.</strong> Claude Squad se ejecuta donde vive tu código. Por SSH contra un servidor de desarrollo, un VPS o una estación Linux, una app de terminal tiene la forma correcta y una interfaz de escritorio directamente no está.',
            '<strong>Quieres código abierto.</strong> AGPL-3.0, repositorio público y unas 9.000 estrellas. Puedes leer cada línea, hacer un fork y auditar qué hace con tu código. CodeAgentSwarm no puede ofrecerte eso.',
            '<strong>Ya vives en tmux.</strong> Si tu memoria muscular es de teclado y te molesta pasar al ratón, una interfaz de texto con gestión de sesiones a una tecla te va a parecer más rápida que cualquier ventana.',
            '<strong>Quieres cero peso de instalación.</strong> Un binario, sin cuenta, sin actualizador y sin runtime de escritorio empaquetado.',
            '<strong>Quieres Aider u otro agente local.</strong> Su flag de programa lanza cualquier comando de agente local, algo más amplio que nuestra lista fija de doce.',
          ],
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'Cuándo CodeAgentSwarm es mejor opción',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Prefieres que te avisen a estar mirando.</strong> Las notificaciones de escritorio saltan cuando un agente termina o necesita respuesta, así puedes irte a otra cosa en vez de vigilar un panel.',
            '<strong>Usas doce agentes CLI.</strong> Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline están soportados directamente. Antigravity, Kimi y Grok Build no aparecen entre los agentes del README de Claude Squad a 23 de noviembre de 2026.',
            '<strong>Necesitas recuperar una decisión.</strong> Busca el archivo en los mensajes locales de Claude Code o Codex, comprueba el resultado y retoma las sesiones compatibles. <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">Consulta los demás agentes</a>.',
            '<strong>Quieres ver los diffs en vivo.</strong> Los diffs por terminal se actualizan mientras el agente edita, así ves pronto si dos agentes se pisan en vez de descubrirlo al revisar.',
            '<strong>Quieres el trabajo registrado.</strong> El tablero kanban lo actualizan los propios agentes por MCP, así que refleja lo que ha pasado de verdad.',
            '<strong>Estás en Windows.</strong> CodeAgentSwarm es una app de Windows de primera clase, mientras que Claude Squad publica binarios para Windows pero no documenta en su web una instalación nativa a 23 de noviembre de 2026, y su instalador remite a WSL para tmux.',
            '<strong>Te chocas con los límites del plan.</strong> El indicador de cuota te enseña cuánto te queda del proveedor antes de que un agente se quede a medias.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Una forma justa de decidir: si prefieres pulsar una tecla antes que hacer clic, quédate con Claude Squad. Si prefieres que te interrumpa una notificación antes que acordarte de mirar, quédate con CodeAgentSwarm.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Usar los dos',
      content: [
        {
          type: 'paragraph',
          text: 'No se estorban. Un reparto habitual es Claude Squad en la máquina remota, donde una app de terminal es la única opción sensata, y CodeAgentSwarm en el portátil para los proyectos que estás supervisando activamente. Los dos usan git worktrees, así que la organización de ramas te resulta familiar en cualquiera de los dos.',
        },
        {
          type: 'paragraph',
          text: 'Si estás valorando más de dos herramientas, la <a href="/es/guias/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa con Vibe Kanban</a> cubre el enfoque de kanban primero para el mismo problema, y <a href="/es/guias/nimbalyst-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst, antes Crystal</a>, cubre el enfoque de editor visual.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Claude Squad es código abierto?',
      answer: 'Sí. Claude Squad se publica en github.com/smtg-ai/claude-squad con licencia AGPL-3.0 y unas 9.000 estrellas (9.030 al verificarlo el 29 de diciembre de 2026). CodeAgentSwarm es de código cerrado y no tiene repositorio público de la aplicación, lo cual es un punto real a favor de Claude Squad si te importa auditar el código o hacer un fork.',
    },
    {
      question: '¿Claude Squad sigue mantenido?',
      answer: 'Su última versión, la v1.0.20, es del 20 de agosto de 2026. Su último commit en la rama principal, una corrección en la forma en que las sesiones suben su rama, llegó el 13 de noviembre de 2026, 46 días antes de verificar esta página el 29 de diciembre de 2026. Las versiones anteriores de 2026 salieron en marzo, mayo y junio. En noviembre de 2026 se seguían abriendo issues y pull requests nuevos, y el proyecto no ha anunciado que deje de mantenerse. Mira tú mismo el repositorio antes de montar un flujo de trabajo encima.',
    },
    {
      question: '¿Claude Squad soporta Antigravity CLI o Kimi Code?',
      answer: 'Ninguno aparece nombrado en el README de Claude Squad a 23 de noviembre de 2026, que menciona Claude Code, Codex, Gemini y Aider (su descripción en GitHub cita además OpenCode y Amp). Su flag de programa lanza un comando local arbitrario, así que apuntarlo a otra CLI puede funcionar, pero no es una integración propia documentada. CodeAgentSwarm soporta Antigravity CLI, OpenCode y Kimi Code de forma directa.',
    },
    {
      question: '¿Necesito saber tmux para usar Claude Squad?',
      answer: 'Su README lista tmux y la CLI de GitHub como requisitos previos y explica que tmux es lo que crea la sesión aislada de cada agente, mientras los git worktrees aíslan el código. No hace falta que seas experto en tmux, porque la interfaz de texto crea y cambia de sesión con teclas sueltas, pero sí necesitas tener tmux instalado y estar cómodo trabajando en una terminal. CodeAgentSwarm resuelve ese aislamiento equivalente dentro de una app de escritorio.',
    },
  ],
}

export default guide
