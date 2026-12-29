import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'conductor-vs-codeagentswarm',
    locale: 'es',
    title: 'Conductor vs CodeAgentSwarm: comparativa honesta (2026)',
    metaTitle: 'Conductor vs CodeAgentSwarm: comparativa honesta (2026)',
    metaDescription: 'Compara los workspaces locales y cloud, cuatro agentes y precios de Conductor con CodeAgentSwarm en macOS, Windows y Linux.',
    intro: `Conductor combina una app para macOS y otra para iOS con workspaces cloud aislados para Claude Code, Codex, Cursor y OpenCode. CodeAgentSwarm es un workspace de escritorio para macOS, Windows y Linux que ejecuta varias CLIs de agentes en terminales paralelos. Misma idea, distinto modelo de despliegue.

Aviso: CodeAgentSwarm lo hacemos nosotros. Todos los datos de terceros se comprobaron el 31 de octubre de 2026 en la web, la página de precios, la documentación y el changelog de Conductor.

Resumen rápido: elige Conductor por sus sandboxes cloud, la colaboración multiplayer y su API. Elige CodeAgentSwarm por Windows y Linux, varias CLIs integradas, historial buscable entre agentes y un kanban gestionado por los propios agentes.`,
    ctaText: '¿Necesitas un workspace de agentes en paralelo que también funcione en Windows y Linux, y con varios agentes compatibles? Descarga CodeAgentSwarm y monta tu primera tanda de terminales en paralelo.',
    ctaAgent: 'comparison',
    highlightedWords: ['Conductor', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'conductor-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'La diferencia en una frase',
      content: [
        {
          type: 'paragraph',
          text: 'Conductor ejecuta Claude Code, Codex, Cursor y OpenCode en workspaces locales de Mac o sandboxes cloud gestionados; CodeAgentSwarm ejecuta varias CLIs localmente en macOS, Windows y Linux, con notificaciones, diffs en vivo y un tablero compartido.',
        },
        {
          type: 'paragraph',
          text: 'Los dos aíslan el trabajo del agente y facilitan su revisión. Conductor extiende ese modelo a sandboxes cloud gestionados, colaboración multiplayer y una API HTTP. CodeAgentSwarm mantiene el trabajo local y cubre tres sistemas operativos y varios proveedores. Para el panorama general, empieza por <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">las mejores herramientas para agentes de IA en paralelo</a>.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Transparencia: CodeAgentSwarm es nuestro, así que léelo como una comparativa escrita por parte interesada. Todos los datos de Conductor se verificaron el 31 de octubre de 2026 en conductor.build, su página de precios, su documentación y su changelog. Conductor no tiene repositorio público, así que no hay historial público de código que comparar.',
        },
      ],
    },
    {
      id: 'what-is-conductor',
      title: 'Qué es Conductor',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://conductor.build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor</a> se presenta ahora como un equipo de agentes cloud. Los workspaces locales siguen ejecutándose en Mac, mientras que Pro y planes superiores crean sandboxes gestionados que continúan trabajando después de cerrar la app. También ofrece workspaces multiplayer, una API HTTP beta, un servidor MCP y, desde octubre de 2026, una app para iOS que funciona con workspaces cloud y puede controlar a distancia los workspaces locales de tu Mac (un ajuste experimental).',
        },
        {
          type: 'paragraph',
          text: 'Los workspaces locales usan git worktrees en tu Mac. Los cloud se ejecutan en microVMs aisladas de Vercel Sandbox en us-east-1, con 8 vCPU, 16 GB de RAM y 32 GB de almacenamiento efímero, y solo admiten repositorios de GitHub. Conductor guarda en sus servidores las entradas y salidas de sesiones cloud; los datos de sesiones locales permanecen en tu dispositivo.',
        },
        {
          type: 'list',
          items: [
            '<strong>Local y cloud:</strong> worktrees en Mac para trabajo local y sandboxes gestionados para agentes que siguen tras cerrar la app',
            '<strong>Workspaces aislados:</strong> un worktree de git, una rama, un entorno de ejecución y una carpeta de contexto compartido por agente',
            '<strong>Revisar y mergear dentro de la app:</strong> el producto gira alrededor de meter en la rama lo que hizo el agente, no solo de lanzarlo',
            '<strong>Cuatro agentes integrados:</strong> Claude Code, Codex, Cursor y OpenCode',
            '<strong>Usa tu sesión actual:</strong> su FAQ dice que Conductor utiliza Claude Code tal y como ya hayas iniciado sesión, sea con API key o con un plan Claude Pro o Max',
          ],
        },
        {
          type: 'paragraph',
          text: 'Los precios son públicos: Free a $0 para workspaces locales en Mac, Pro a $50/mes con horas de workspaces cloud, colaboración en directo para hasta cinco usuarios Pro, la API y la app móvil, Teams a $60/usuario/mes (de momento solo por invitación, según su FAQ de Cloud) y Enterprise con precio personalizado. El cómputo cloud aún no tiene coste adicional, pero Conductor avisa de que planea cobrarlo por uso.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Qué es CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es una app de escritorio para ejecutar y supervisar varios agentes de programación con IA en paralelo. Funciona en macOS, Windows y Linux, no es un proveedor de modelos, y pilota las CLIs de agentes que instalas tú, como: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
        },
        {
          type: 'image',
          alt: 'Panel de worktrees de git en CodeAgentSwarm, donde cada sesión de agente en paralelo tiene su propio worktree para que no compartan directorio de trabajo',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'Worktrees por sesión en CodeAgentSwarm. Los dos productos llegan a la misma pieza de aislamiento, porque tener agentes compartiendo directorio acaba mal.',
        },
        {
          type: 'list',
          items: [
            'Terminales en paralelo, cada uno con su agente, su proyecto y su conversación',
            'Notificaciones de escritorio cuando un agente termina o se para a preguntarte algo',
            'Historial buscable de los agentes compatibles, con reanudación cuando el agente la admite',
            'Diffs de ficheros en vivo por terminal, mientras el agente sigue trabajando',
            'Modos de permisos según el agente y un editor de reglas para Claude Code',
            'Un tablero kanban que los propios agentes actualizan por MCP',
            'Worktrees de git por sesión, además de marketplaces de skills y de MCP',
            'Indicador de cuota, mensajes de commit con IA y cambio rápido entre proyectos',
          ],
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es de código cerrado e incluye Pro durante la beta. Necesitas tus propias cuentas de los proveedores. CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Mobile Connect te permite responder a una sesión que se ejecuta en tu ordenador. Déjalo conectado mientras trabajas desde el móvil.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Cara a cara',
      content: [
        {
          type: 'table',
          headers: ['', 'Conductor', 'CodeAgentSwarm'],
          rows: [
            [
              '<strong>Plataformas</strong>',
              'App macOS para local; workspaces cloud; app iOS (desde octubre de 2026). Sin app para Windows ni Linux',
              'macOS, Windows y Linux. Mobile Connect para iPhone, iPad, Apple Watch y web. Android en beta.',
            ],
            [
              '<strong>Interfaz</strong>',
              'App de Mac, workspaces cloud, colaboración multiplayer y revisión de código',
              'Workspace de escritorio con terminales en paralelo, diffs en vivo y tablero',
            ],
            [
              '<strong>Agentes soportados</strong>',
              'Claude Code, Codex, Cursor y OpenCode',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline',
            ],
            [
              '<strong>Modelo de aislamiento</strong>',
              'Git worktrees locales o sandboxes cloud gestionados y aislados',
              'Worktree de git por sesión y un proceso independiente por terminal',
            ],
            [
              '<strong>Notificaciones</strong>',
              'Notificaciones por chat en el Mac; la app iOS sigue los workspaces cloud y puede controlar el Mac a distancia',
              'Avisos en el escritorio y notificaciones push en el móvil al terminar o pedir una respuesta',
            ],
            [
              '<strong>Historial de conversaciones</strong>',
              'Conductor guarda las transcripciones cloud y permite acceder a ellas por API',
              'Buscable en los agentes compatibles, con reanudación cuando cada agente la admite',
            ],
            [
              '<strong>Gestión de tareas</strong>',
              'API HTTP beta y servidor MCP; sin kanban público documentado',
              'Tablero kanban que los propios agentes actualizan por MCP',
            ],
            [
              '<strong>Open source</strong>',
              'Sin repositorio público a 31 de octubre de 2026. Desarrollado por Melty Labs',
              'No. Código cerrado, sin repositorio público de la app',
            ],
            [
              '<strong>Precio</strong>',
              'Free $0; Pro $50/mes; Teams $60/usuario/mes (por invitación); Enterprise personalizado. Planean cobrar el uso cloud',
              'Gratis durante la beta con Pro incluido, y pones tú las suscripciones de las CLIs',
            ],
            [
              '<strong>Último commit público</strong>',
              'Sin repositorio público',
              'Código cerrado, sin repositorio público',
            ],
          ],
          caption: 'Todos los datos de Conductor se comprobaron el 31 de octubre de 2026 en conductor.build, su página de precios, su documentación y su changelog.',
        },
      ],
    },
    {
      id: 'when-conductor',
      title: 'Cuándo Conductor es la mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'Centrarse también es una virtud, y Conductor eligió su carril a conciencia. Hay casos en los que ese carril es el tuyo.',
        },
        {
          type: 'list',
          items: [
            '<strong>Trabajas solo en Mac y quieres una app nativa.</strong> La app de escritorio de Conductor apunta solo a Mac, y eso se suele notar en el día a día.',
            '<strong>Tu cuello de botella es revisar, no lanzar.</strong> Su producto está montado alrededor de ver qué hizo cada agente y mergearlo, la parte que más gente subestima.',
            '<strong>Quieres agentes cloud gestionados.</strong> Pro y planes superiores mantienen agentes en sandboxes aislados aunque cierres la app de Mac.',
            '<strong>Te convence el workspace aislado como concepto central.</strong> Una rama, un worktree, un entorno de ejecución y una carpeta de contexto compartido por agente es un modelo mental limpio.',
            '<strong>Quieres colaboración cloud.</strong> Compartir workspaces y usar su API beta da al equipo una coordinación remota que CodeAgentSwarm aún no ofrece.',
            '<strong>Quieres apagar el Mac.</strong> Conductor puede ejecutar un trabajo en la nube y dejar que lo consultes desde el iPhone. Una sesión local de CodeAgentSwarm requiere que el ordenador siga conectado.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Sobre madurez: Conductor lo hace una empresa de Y Combinator (verano de 2024) que dice haber levantado 24 millones de dólares y tener más de 100.000 usuarios. CodeAgentSwarm es software en beta de una operación mucho más pequeña. Es un factor legítimo, y preferimos que lo valores con la información real delante.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'Cuándo CodeAgentSwarm es la mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'La comparativa cambia de lado justo en los bordes de ese enfoque: el sistema operativo, el número de proveedores y lo que pasa cuando el agente deja de escribir.',
        },
        {
          type: 'list',
          items: [
            '<strong>Tú o tu equipo usáis Windows o Linux.</strong> Conductor es solo macOS según su web. CodeAgentSwarm funciona en macOS, Windows y Linux, algo que pesa en cuanto una persona del equipo no está en Mac.',
            '<strong>Quieres varias CLIs de agentes.</strong> Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline, mezclados entre terminales. Antigravity, Kimi y Grok no están entre los agentes que documenta Conductor.',
            '<strong>Quieres un único historial buscable entre proveedores,</strong> con cualquier conversación recuperable en un terminal vivo.',
            '<strong>Quieres que sean los agentes quienes mantengan el tablero.</strong> El kanban lo actualizan ellos por MCP mientras trabajan, no tú después.',
            '<strong>Quieres que te avisen, no estar mirando, en cualquier sistema.</strong> Las notificaciones de escritorio saltan cuando un agente termina o necesita algo, también en Windows y Linux.',
            '<strong>Andas justo de cuota.</strong> El indicador te enseña cómo vas antes de que un agente se quede a medias.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Alternativas a Conductor en Windows',
          id: 'windows-alternative',
        },
        {
          type: 'paragraph',
          text: 'Si descubriste Conductor, te gustó la idea y luego viste que su app local es solo para macOS, esta es la sección que buscabas. A 31 de octubre de 2026 no hay build de escritorio para Windows, y su guía de instalación dice que Windows y Linux aún no están disponibles. Te quedan unas cuantas opciones honestas.',
        },
        {
          type: 'list',
          items: [
            '<strong>CodeAgentSwarm</strong> funciona en macOS, Windows y Linux, con terminales en paralelo, worktrees por sesión, diffs en vivo, notificaciones de escritorio y tablero compartido. Es nuestro, es cerrado y está en beta, tenlo en cuenta.',
            '<strong>Paseo</strong> publica builds de escritorio para Windows y Linux además de macOS, es open source bajo licencia Apache 2.0 y añade clientes para iOS, Android y web. Lo desglosamos en <a href="/es/guias/paseo-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo vs CodeAgentSwarm</a>.',
            '<strong>T3 Code</strong> también sale de macOS. Lo comparamos en <a href="/es/guias/t3-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">T3 Code vs CodeAgentSwarm</a>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Elijas la que elijas, la pieza de aislamiento es la que usa Conductor, y merece la pena entenderla antes de dejar varios agentes sueltos sobre un repositorio. En <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktrees para agentes de IA</a> está explicada sin depender de ningún producto.',
        },
      ],
    },
    {
      id: 'use-both',
      title: '¿Puedes usar los dos?',
      content: [
        {
          type: 'paragraph',
          text: 'En Mac, sí. Ninguno es proveedor de modelos y los dos pilotan CLIs instaladas en tu máquina con tus credenciales, así que puedes dejar Conductor para los repositorios donde te interesa su flujo de revisar y mergear, y CodeAgentSwarm para aquellos en los que quieres varios agentes y un tablero compartido.',
        },
        {
          type: 'paragraph',
          text: 'La regla es la de siempre con dos orquestadores: no apuntes los dos a la misma rama del mismo repositorio a la vez. Worktrees separados o proyectos separados, y no se estorban. En Windows o Linux la duda ni aparece, porque de los dos solo funciona uno.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Conductor funciona en Windows?',
      answer: 'No. Conductor ofrece una app para macOS y workspaces cloud, pero no tiene build de escritorio para Windows a 31 de octubre de 2026, ni tampoco para Linux. CodeAgentSwarm funciona localmente en macOS, Windows y Linux.',
    },
    {
      question: '¿Conductor es open source?',
      answer: 'No hay repositorio público de Conductor a 31 de octubre de 2026. Es software propietario desarrollado por Melty Labs, así que no hay historial de commits que puedas inspeccionar. CodeAgentSwarm también es cerrado y sin repositorio público. Si necesitas acceso al código, mira Paseo, que lo publica bajo licencia Apache 2.0.',
    },
    {
      question: '¿Qué agentes soporta cada uno?',
      answer: 'Conductor soporta Claude Code, Codex, Cursor y OpenCode. CodeAgentSwarm soporta CLIs como: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline. Los dos ejecutan Cursor y OpenCode; CodeAgentSwarm también ejecuta Antigravity CLI, Kimi Code y Grok Build.',
    },
    {
      question: '¿Hay forma de probar los dos gratis?',
      answer: 'Sí. CodeAgentSwarm es gratis durante la beta con Pro incluido. Conductor tiene un plan Free de $0 para workspaces locales en Mac; Pro cuesta $50/mes, Teams $60/usuario/mes (de momento por invitación) y Enterprise tiene precio personalizado. Conductor dice que el cómputo cloud todavía no tiene coste adicional, pero que planea cobrarlo por uso. Ambos usan las suscripciones de agentes que tú aportas.',
    },
  ],
}

export default guide
