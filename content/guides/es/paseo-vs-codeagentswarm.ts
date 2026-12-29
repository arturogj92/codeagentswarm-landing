import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'paseo-vs-codeagentswarm',
    locale: 'es',
    title: 'Paseo vs CodeAgentSwarm en Windows, macOS y Linux',
    metaTitle: 'Paseo vs CodeAgentSwarm en Windows, macOS y Linux',
    metaDescription: 'Compara Paseo y CodeAgentSwarm para el acceso remoto, los permisos, los worktrees de Git y el uso de varios agentes en Windows, macOS o Linux.',
    intro: `Paseo ejecuta los agentes en un equipo que controlas y permite seguirlos desde el escritorio, la web, el móvil o la CLI. CodeAgentSwarm agrupa en el escritorio las sesiones, los cambios y las tareas de cada proyecto. Con ambos puedes responder desde el móvil.

Somos el equipo de CodeAgentSwarm. Empieza por decidir dónde se ejecutarán los agentes y cómo accederás a ese ordenador.`,
    ctaText: 'Abre un proyecto en CodeAgentSwarm e inicia dos sesiones. Cuando una pida ayuda, revisa sus archivos y responde desde la misma ventana.',
    ctaAgent: 'comparison',
    highlightedWords: ['Paseo', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'paseo-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'La diferencia en una frase',
      content: [
        {
          type: 'paragraph',
          text: 'Paseo es un entorno de desarrollo agéntico open source y autoalojado, con clientes de escritorio, móvil, web y CLI que hablan con un daemon en tu propia máquina; CodeAgentSwarm es una app de escritorio de código cerrado para macOS, Windows y Linux que ejecuta doce CLIs de agentes a la vez en terminales paralelos.',
        },
        {
          type: 'paragraph',
          text: 'Con ambas puedes dejar una tarea en marcha y consultarla desde el móvil. Para elegir, prueba dónde quieres ejecutar la sesión y cómo quieres volver a conectarte.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Somos el equipo de CodeAgentSwarm. Revisamos el <a href="https://github.com/getpaseo/paseo" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio público de Paseo</a> el 29 de diciembre de 2026. Los demás datos del producto conservan su fecha de revisión salvo que indiquemos una fuente posterior.',
        },
      ],
    },
    {
      id: 'what-is-paseo',
      title: 'Qué es Paseo',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://paseo.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Paseo</a> se define como un entorno de desarrollo agéntico: muchos agentes de programación a la vez, en cualquier máquina, desde el escritorio y desde el móvil. Por dentro es un daemon local que gestiona los agentes, más clientes de escritorio, móvil, web y CLI que se conectan a él. Instalas el daemon en la máquina donde vive tu código y tus credenciales, y llegas a ella desde el dispositivo que tengas a mano, por red local, con un relay cifrado de extremo a extremo o con tu propio túnel.',
        },
        {
          type: 'paragraph',
          text: 'El 29 de diciembre de 2026 el <a href="https://github.com/getpaseo/paseo" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio de Paseo</a> tenía unas 29.100 estrellas y un commit de ese día en la rama principal. La versión <a href="https://github.com/getpaseo/paseo/releases/tag/v0.22.2" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">v0.22.2</a> salió el 21 de diciembre. Paseo publica su código con licencia Apache 2.0.',
        },
        {
          type: 'list',
          items: [
            '<strong>Multiplataforma de verdad:</strong> apps nativas de iOS y Android que, según ellos, tienen todas las funciones del escritorio, más web y una CLI scriptable',
            '<strong>Autoalojado por diseño:</strong> el daemon y los agentes corren en tu portátil, tu VM o tu servidor, y la app de escritorio incluye y arranca el daemon por ti',
            '<strong>Varios proveedores:</strong> soporte nativo para Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity y Muse Code, y decenas más mediante un catálogo ACP que incluye Cursor, Kimi Code CLI, Grok, Devin CLI y Cline',
            '<strong>Flujo de desarrollo completo:</strong> editor de ficheros, terminales, revisión de diffs, pull requests y un navegador integrado en paneles divididos',
            '<strong>Orquestación:</strong> los agentes pueden crear worktrees, lanzar otros agentes y hablar con ellos, y los schedules arrancan agentes con una cadencia cron',
            '<strong>Worktrees de git:</strong> aislamiento opcional por workspace, para que cada tarea trabaje en su rama',
            '<strong>Notificaciones push:</strong> en el repositorio hay código de push y de avisos de "el agente te necesita"',
            '<strong>Voz en local</strong> y una política declarada de cero telemetría, cero tracking y ningún login obligatorio',
            '<strong>Hub opcional:</strong> disparadores desde GitHub, Slack y Discord que arrancan agentes en tus daemons, gratis si lo alojas tú o alojado por Paseo',
          ],
        },
        {
          type: 'paragraph',
          text: 'Compara los clientes en tus dispositivos. Paseo publica sus <a href="https://paseo.sh/download" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">descargas para iOS y Android</a>. CodeAgentSwarm ofrece una app pública para iOS, un cliente web y una beta de Android. Consulta <a href="/es/guias/app-movil-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo conectar el móvil</a> antes de probarlo.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Qué es CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es una app de escritorio para ejecutar y supervisar varios agentes de programación con IA en paralelo. Funciona en macOS, Windows y Linux, no es un proveedor de modelos, y pilota las CLIs de agentes que ya tienes instaladas: Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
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
            'Terminales en paralelo, cada uno con su agente, su proyecto y su conversación',
            'Notificaciones de escritorio cuando un agente termina o se para a preguntarte algo',
            'Historial buscable de los doce agentes, con reanudación cuando el agente la admite',
            'Diffs de ficheros en vivo por terminal, mientras el agente sigue trabajando',
            'Revisa las solicitudes de varios proveedores en un espacio de trabajo y elige los permisos de cada sesión',
            'Un tablero kanban que los propios agentes actualizan por MCP',
            'Worktrees de git por sesión, para que los agentes en paralelo no se peleen por el mismo directorio',
            'Marketplaces de skills y de MCP, indicador de cuota, mensajes de commit con IA y cambio rápido de proyecto',
          ],
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es de código cerrado. Pro está incluido durante la beta de escritorio y el consumo de los modelos depende del proveedor. CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Para conectarte al escritorio, deja CodeAgentSwarm abierto y el ordenador conectado.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Cara a cara',
      content: [
        {
          type: 'table',
          headers: ['', 'Paseo', 'CodeAgentSwarm'],
          rows: [
            [
              '<strong>Plataformas</strong>',
              'Apps de escritorio para macOS (13 o posterior), Windows y Linux, apps de iOS y Android, app web, CLI y Docker',
              'macOS, Windows y Linux. Mobile Connect para iPhone, iPad, Apple Watch y web. Android en beta.',
            ],
            [
              '<strong>Interfaz</strong>',
              'App de escritorio que incluye su propio daemon, más clientes de móvil, web y CLI que se conectan a un daemon en cualquier máquina',
              'Mobile Connect se vincula con el ordenador que ejecuta el Chat. Déjalo conectado.',
            ],
            [
              '<strong>Agentes soportados</strong>',
              'Nativos: Claude Code, Codex, GitHub Copilot, OpenCode, Pi, Antigravity y Muse Code. Decenas más mediante su catálogo ACP, entre ellos Cursor, Kimi Code CLI, Grok, Gemini CLI, Devin CLI y Cline',
              'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline',
            ],
            [
              '<strong>Modelo de aislamiento</strong>',
              'Workspaces con aislamiento local o por worktree de git, una rama por worktree',
              'Worktree de git por sesión y un proceso independiente por terminal',
            ],
            [
              '<strong>Notificaciones</strong>',
              'Notificaciones push, también al móvil (el código de push y de avisos de atención es público en el repo)',
              'Avisos en el escritorio y notificaciones push en el móvil al terminar o pedir una respuesta',
            ],
            [
              '<strong>Historial de conversaciones</strong>',
              'La app tiene una vista History y el repo incluye código de búsqueda en el historial de agentes. Cómo funcionan la búsqueda y la reanudación entre proveedores no está documentado a 23 de noviembre de 2026',
              'Buscable en los doce agentes, con reanudación cuando cada agente la admite',
            ],
            [
              '<strong>Gestión de tareas</strong>',
              'Schedules, heartbeats y orquestación entre agentes, más disparadores desde GitHub, Slack y Discord con el Hub opcional. Un tablero tipo kanban no está documentado a 23 de noviembre de 2026',
              'Tablero kanban que los propios agentes actualizan por MCP',
            ],
            [
              '<strong>Open source</strong>',
              'Sí. Apache 2.0 para el código propio de Paseo (los componentes de terceros mantienen sus licencias), autoalojable y sin telemetría',
              'No. Código cerrado, sin repositorio público de la app',
            ],
            [
              '<strong>Precio</strong>',
              'Gratis y open source según su FAQ, con tus propias credenciales de los agentes. El Hub opcional es gratis si lo alojas tú; el Hub alojado tiene un plan gratuito (50 ejecuciones de agentes al mes, 1 asiento) y Pro a 15 $ por asiento al mes',
              'Gratis durante la beta con Pro incluido, y pones tú las suscripciones de las CLIs',
            ],
            [
              '<strong>Último commit público</strong>',
              '29 de diciembre de 2026. Unas 29.100 estrellas. La versión v0.22.2 salió el 21 de diciembre.',
              'Código cerrado, sin repositorio público',
            ],
          ],
          caption: 'Revisión del producto del 23 de noviembre de 2026. Actividad en GitHub y versiones comprobadas el 29 de diciembre de 2026.',
        },
      ],
    },
    {
      id: 'when-paseo',
      title: 'Cuándo Paseo es la mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'Hay un perfil para el que esta comparativa no está ni reñida, y preferimos decírtelo antes de que pierdas la tarde.',
        },
        {
          type: 'list',
          items: [
            '<strong>Necesitas una descarga pública para Android.</strong> Paseo enlaza a Google Play. CodeAgentSwarm ofrece una beta de Android y un cliente web.',
            '<strong>Necesitas autoalojarlo.</strong> Paseo es un daemon que levantas en tu portátil, tu VM o tu servidor. Esa es su arquitectura, no un extra.',
            '<strong>El open source es un requisito.</strong> El código está bajo Apache 2.0: lo puedes leer, hacer un fork y seguir usando pase lo que pase con el proyecto. Con nosotros te toca fiarte.',
            '<strong>Te importan la telemetría y los logins obligatorios.</strong> Paseo declara que no tiene ninguna de las dos cosas, respuesta fácil si te lo pregunta compras.',
            '<strong>Usas un agente que no está entre nuestros doce.</strong> Gemini CLI, Amp, goose y decenas más están en la lista de proveedores o en el catálogo ACP de Paseo, y el resto de agentes que soporta CodeAgentSwarm aparecen ahí también. En cobertura de agentes, Paseo llega más lejos.',
            '<strong>Quieres el agente, el editor y el navegador en una sola ventana.</strong> Paseo trae editor de ficheros, terminales, revisión de diffs, pull requests y un navegador integrado, y su objetivo declarado es sustituir a tu IDE cuando trabajas con agentes.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Una prueba rápida: imagínate a veinte minutos de tu mesa con un agente a mitad de tarea. Si esa escena te importa, eso es terreno de Paseo, y por muy pulido que esté un escritorio no lo sustituye.',
        },
      ],
    },
    {
      id: 'when-codeagentswarm',
      title: 'Cuándo CodeAgentSwarm es la mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'La otra cara es un flujo que ocurre delante del ordenador, en macOS, Windows o Linux, donde el cuello de botella no es el acceso sino la atención: demasiados agentes y pocos ojos.',
        },
        {
          type: 'list',
          items: [
            '<strong>Quieres cada agente en su propio terminal.</strong> CodeAgentSwarm ejecuta las CLIs de cada proveedor una al lado de otra en terminales paralelos. Paseo maneja los agentes con integraciones nativas y ACP dentro de su propia interfaz, y para Antigravity su documentación pone el acceso total como modo por defecto, en el que Paseo aprueba automáticamente las peticiones de herramientas que ofrecen una sola opción.',
            '<strong>Quieres un único historial buscable entre proveedores,</strong> con cualquier conversación recuperable en un terminal vivo.',
            '<strong>Quieres que sean los agentes quienes mantengan el tablero.</strong> El kanban lo escriben ellos por MCP mientras trabajan.',
            '<strong>Revisas sobre la marcha.</strong> Los diffs en vivo cazan el desvío durante la tarea, no en la pull request. Paseo también revisa diffs, así que pruébalos los dos con una tarea real.',
            '<strong>Andas justo de cuota.</strong> El indicador te dice cómo vas antes de que un agente se quede tirado. El repositorio de Paseo también tiene plugins de uso para varios proveedores.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Lo de los worktrees merece una nota, porque los dos productos se lo toman en serio y es lo que hace soportable tener agentes en paralelo. Si nunca lo has montado, en <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktrees para agentes de IA</a> está el patrón explicado al margen de cualquier herramienta. Y si estás en Mac y miras opciones nativas, la comparativa hermana es <a href="/es/guias/conductor-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Conductor vs CodeAgentSwarm</a>.',
        },
      ],
    },
    {
      id: 'use-both',
      title: '¿Puedes usar los dos?',
      content: [
        {
          type: 'paragraph',
          text: 'Sí, y es menos raro de lo que suena, porque ninguno de los dos es proveedor de modelos. Los dos pilotan las CLIs que ya tienes instaladas con tus credenciales, así que Paseo puede llevar las tareas que quieras vigilar desde el móvil y CodeAgentSwarm las sesiones largas de escritorio.',
        },
        {
          type: 'paragraph',
          text: 'Un aviso: no apuntes dos orquestadores al mismo repositorio y la misma rama a la vez. Dale a cada uno su worktree, o su proyecto, y conviven. Si eso te parece más coordinación de la que quieres, quédate con el que encaje con el sitio donde de verdad trabajas.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Paseo es open source?',
      answer: 'Sí. El repositorio de Paseo usa la licencia Apache 2.0 para su código. CodeAgentSwarm es una aplicación propietaria.',
    },
    {
      question: '¿Puedo supervisar CodeAgentSwarm desde el móvil?',
      answer: 'Sí. Con Mobile Connect puedes leer y responder a las sesiones de Chat de un ordenador vinculado. CodeAgentSwarm está en la App Store para iPhone, iPad y Apple Watch. También hay un cliente web y una beta de Android. Mantén conectado el ordenador que ejecuta la sesión.',
    },
    {
      question: '¿Paseo soporta Antigravity CLI o Kimi Code?',
      answer: 'Sí, los dos, a 23 de noviembre de 2026. Antigravity es un proveedor nativo de Paseo que usa la CLI agy que tengas instalada, y su documentación pone ahí el acceso total como modo de permisos por defecto. Kimi Code CLI está en el catálogo ACP de Paseo. CodeAgentSwarm también soporta Antigravity CLI y Kimi Code, junto a Claude Code, Codex CLI y OpenCode. La lista de proveedores de Paseo cambia a menudo, así que revisa su página de proveedores compatibles.',
    },
    {
      question: '¿Están los dos proyectos mantenidos?',
      answer: 'Paseo publicó la v0.22.2 el 21 de diciembre de 2026 y recibió un commit el día 29. Puedes consultar su repositorio público. El código de escritorio de CodeAgentSwarm es privado. Para compararlo, revisa las versiones publicadas.',
    },
  ],
}

export default guide
