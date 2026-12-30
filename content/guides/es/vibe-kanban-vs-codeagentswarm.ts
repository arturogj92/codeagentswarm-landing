import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'vibe-kanban-vs-codeagentswarm',
    locale: 'es',
    title: 'Vibe Kanban vs CodeAgentSwarm | Tareas y sesiones de agentes',
    metaTitle: 'Vibe Kanban vs CodeAgentSwarm | Tareas y sesiones de agentes',
    metaDescription: 'Vibe Kanban pasa a manos de la comunidad. Compara su tablero, worktrees y alojamiento propio con las sesiones de escritorio de CodeAgentSwarm.',
    intro: `Vibe Kanban organiza el trabajo de los agentes en un tablero de incidencias. Con CodeAgentSwarm puedes seguir sesiones en directo y vincularlas con tareas. Vibe Kanban ha anunciado que el mantenimiento pasa a la comunidad y su repositorio publicó una versión el 5 de diciembre de 2026.

Somos el equipo de CodeAgentSwarm. Conviene revisar tanto el mantenimiento como las funciones que necesitas.`,
    ctaText: 'Prueba una tarea del tablero kanban en CodeAgentSwarm. Abre la sesión que se ocupa de ella y revisa qué archivos cambiaron antes de avanzar la tarea.',
    ctaAgent: 'comparison',
    highlightedWords: ['Vibe Kanban', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-29',
    alternateSlug: 'vibe-kanban-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'La diferencia en una frase',
      content: [
        {
          type: 'paragraph',
          text: 'Vibe Kanban convierte el trabajo de los agentes en un kanban de issues que un equipo puede planificar y revisar, mientras que CodeAgentSwarm te deja ejecutar y supervisar las propias terminales de los agentes, con el tablero de tareas como una parte más de un espacio de trabajo mayor.',
        },
        {
          type: 'paragraph',
          text: 'Dicho de otra forma: su producto es el tablero, el nuestro es la sala donde trabajan los agentes. Para ver el panorama completo, tienes <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">las mejores herramientas para ejecutar varios agentes de IA</a>, y si lo que te interesa es el tablero en sí, nuestra guía de <a href="/es/guias/gestion-de-tareas-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">gestión de tareas con Claude Code</a> enseña cómo los agentes actualizan tareas por MCP.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Somos el equipo de CodeAgentSwarm. Revisamos el <a href="https://github.com/BloopAI/vibe-kanban" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio público de Vibe Kanban</a> el 21 de diciembre de 2026. Los demás datos del producto conservan su fecha de revisión salvo que indiquemos una fuente posterior.',
        },
      ],
    },
    {
      id: 'what-is-vibe-kanban',
      title: 'Qué es Vibe Kanban',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://vibekanban.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Vibe Kanban</a> se define como gestión de proyectos para equipos que construyen con agentes de programación con IA. Planificas el trabajo como issues de kanban y luego creas un workspace donde el agente ejecuta: su README dice que cada workspace le da al agente una rama, una terminal y un servidor de desarrollo. Revisas el diff, dejas comentarios en línea que van directos al agente, previsualizas la app en un navegador integrado y abres una pull request con descripción escrita por IA.',
        },
        {
          type: 'paragraph',
          text: 'Se arranca con un solo comando, <code>npx vibe-kanban</code>, y su README dice que soporta 10+ agentes y nombra diez: Claude Code, Codex, Gemini CLI, GitHub Copilot, Amp, Cursor, OpenCode, Droid, CCR y Qwen Code. Su documentación lista los mismos diez y también cubre un servidor MCP propio, integraciones con GitHub y Azure Repos, una extensión de VSCode y autohospedaje con Docker Compose.',
        },
        {
          type: 'list',
          items: [
            'Licencia Apache 2.0 y unas 29.100 estrellas en GitHub el 21 de diciembre de 2026',
            'Las issues del kanban como unidad principal de trabajo, pensadas para equipos y no para una sola persona',
            'Revisión de diffs con comentarios en línea que vuelven al agente sin salir de la interfaz',
            'Un navegador integrado con devtools, modo inspección y emulación de dispositivos',
            'Creación y merge de pull requests desde la propia herramienta',
            'Efectos de sonido y notificaciones push del navegador cuando una tarea termina o necesita atención, según su documentación de ajustes',
            'El último commit de la rama principal y la <a href="https://github.com/BloopAI/vibe-kanban/releases/tag/v0.1.48.1796459290" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">versión v0.1.48</a> llevan fecha del 5 de diciembre de 2026.',
          ],
        },
        {
          type: 'paragraph',
          text: 'La <a href="https://www.vibekanban.com/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">web de Vibe Kanban</a> indica que la comunidad se hará cargo del mantenimiento. La versión de diciembre muestra que siguen publicando cambios. Antes de adoptarlo, revisa si se han resuelto las incidencias que afectan a tu equipo.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Aquí damos fechas, no veredictos. Un proyecto Apache-2.0 con unas 29.100 estrellas no se evapora, y hay software mantenido por la comunidad que sobrevive a su empresa. Lee el anuncio, mira tú mismo la actividad del repositorio y decide qué significa eso para la forma de trabajar de tu equipo.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Qué es CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es una app de escritorio para ejecutar y supervisar varios agentes de programación con IA en paralelo. Funciona en macOS, Windows y Linux, cada terminal es un proceso de agente real y eliges el agente por terminal entre Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
        },
        {
          type: 'image',
          alt: 'Tablero Kanban actual con columnas Pending, Auto, In Progress, In Testing y Completed',
          src: '/images/guides/task-board-current.webp',
          caption: 'Tareas de ejemplo de tres proyectos, con sus colores y la cola Auto visible.',
        },
        {
          type: 'paragraph',
          text: 'El tablero existe, pero no es el eje. El eje es la supervisión: notificaciones de escritorio cuando un agente termina o necesita respuesta, historial de conversaciones buscable de los doce agentes con reanudación cuando el agente la admite, diffs de archivos en vivo por terminal, control de permisos con modo Turbo, git worktrees por sesión, cambio entre proyectos, mensajes de commit con IA, indicador de cuota del proveedor y marketplaces de skills y de MCP compartidos entre agentes.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm incluye Pro durante la beta abierta. Es de código cerrado y cada agente usa tu cuenta del proveedor. CodeAgentSwarm está disponible para iPhone, iPad y Apple Watch en la <a href="https://apps.apple.com/es/app/codeagentswarm/id6801180696" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">App Store</a>. Con Mobile Connect puedes consultar una sesión y responder mientras el ordenador que la ejecuta sigue conectado.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Cara a cara',
      content: [
        {
          type: 'table',
          headers: ['', 'Vibe Kanban', 'CodeAgentSwarm'],
          rows: [
            ['Plataformas', 'Se ejecuta en local con npx vibe-kanban y se usa desde el navegador; su documentación cubre macOS, Linux y Windows, y el autohospedaje con Docker Compose', 'macOS, Windows y Linux. Mobile Connect para iPhone, iPad, Apple Watch y web. Android en beta.'],
            ['Interfaz', 'Tablero kanban e interfaz de workspaces en el navegador, con previsualización integrada de la app', 'Espacio de trabajo de escritorio con paneles de terminal en vivo'],
            ['Agentes soportados', 'Claude Code, Codex, Gemini CLI, GitHub Copilot, Amp, Cursor, OpenCode, Droid, CCR y Qwen Code según su README', 'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline'],
            ['Modelo de aislamiento', 'Un workspace por issue, cada uno con su rama, su terminal y su servidor de desarrollo', 'Un proceso separado por terminal, con git worktrees opcionales por sesión'],
            ['Notificaciones', 'Efectos de sonido y notificaciones push del navegador cuando una tarea termina o necesita atención, según su documentación de ajustes', 'Avisos en el escritorio y notificaciones push en el móvil al terminar o pedir una respuesta'],
            ['Historial de conversaciones', 'Sesiones por workspace con interfaz de chat y panel de cambios, documentadas por workspace', 'Historial buscable de los doce agentes, con reanudación cuando el agente la admite'],
            ['Gestión de tareas', 'Es el producto entero: issues de kanban, filtros, personalización del tablero, asignación en equipo. Su anuncio del 10 de abril de 2026 incluye las issues del kanban entre los servicios remotos retirados', 'Una función más del espacio de trabajo: un kanban que los agentes actualizan por MCP'],
            ['Código abierto', 'Sí, Apache-2.0, unas 29.100 estrellas', 'No, código cerrado y sin repositorio público de la app'],
            ['Precio', 'Gratis y de código abierto. Su anuncio del 10 de abril de 2026 dice que las suscripciones de pago se cancelaron, aunque su página de precios sigue mostrando Free, Pro a 30 $ por usuario al mes y Enterprise', 'Gratis durante la beta con Pro incluido, y tú pones tus suscripciones de agentes'],
            ['Último commit público (verificado el 21 dic 2026)', '5 de diciembre de 2026', 'Código cerrado, sin repositorio público'],
          ],
          caption: 'Revisión del producto del 23 de noviembre de 2026. Actividad en GitHub y versiones comprobadas el 21 de diciembre de 2026.',
        },
      ],
    },
    {
      id: 'when-vibe-kanban',
      title: 'Cuándo Vibe Kanban es mejor opción',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Tu unidad de trabajo es una issue, no una sesión.</strong> Si el trabajo consiste en planificar y repartir tickets y los agentes son la forma de completarlos, una herramienta que arranca por el kanban encaja mejor que un espacio de terminales.',
            '<strong>Quieres código abierto que puedas hospedar.</strong> Apache-2.0, unas 29.100 estrellas y autohospedaje documentado con Docker Compose. Nuestra app es de código cerrado y no hay nada que hospedar.',
            '<strong>Revisas en el navegador.</strong> Los comentarios en línea sobre un diff que vuelven directos al agente, más una previsualización integrada con devtools y emulación de dispositivos, están muy bien y nosotros no tenemos equivalente.',
            '<strong>Usas Gemini CLI, Amp, Droid, CCR o Qwen Code.</strong> Los cinco están en su lista de diez agentes y ninguno en la nuestra. GitHub Copilot está en las dos, como GitHub Copilot CLI desde CodeAgentSwarm 2.5.0. Su lista tiene diez agentes y la nuestra doce, con elecciones distintas.',
            '<strong>Quieres gestionar las pull requests dentro de la herramienta.</strong> Abrir una PR con descripción escrita por IA y hacer merge desde la misma interfaz forma parte de su flujo.',
            '<strong>No quieres instalar una app de escritorio.</strong> Se lanza con npx allí donde haya Node y se usa desde el navegador. CodeAgentSwarm necesita su app de escritorio.',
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
            '<strong>Quieres ver trabajar a los agentes.</strong> Paneles de terminal en vivo, diffs de archivos por terminal según ocurren y títulos que te dicen en qué anda cada sesión ahora mismo.',
            '<strong>Quieres notificaciones nativas de escritorio.</strong> CodeAgentSwarm te avisa en cuanto un agente termina o se para a preguntar algo, desde una app de escritorio y no desde una pestaña del navegador. Vibe Kanban documenta efectos de sonido y notificaciones push del navegador, así que la diferencia está en la forma, no en que a ellos les falte la función.',
            '<strong>Usas Antigravity CLI o Kimi Code.</strong> Ninguno aparece entre los agentes del README ni de la documentación de Vibe Kanban a 23 de noviembre de 2026. Aquí los dos son ciudadanos de primera, junto a Claude Code, Codex CLI y OpenCode.',
            '<strong>Recuerdas el error pero no qué herramienta lo mostró.</strong> Busca en los mensajes disponibles de Claude Code y Codex desde la misma lista. Comprueba <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">qué campos admite cada agente</a> antes de retomar el hilo.',
            '<strong>Necesitas permisos distintos para programar y revisar.</strong> Comprueba el proveedor y el modo de cada sesión. El editor de reglas de Claude Code es específico de Claude. El modo Turbo de la terminal de Codex omite las aprobaciones y el aislamiento.',
            '<strong>Quieres saber tu cuota antes de que el agente se quede a medias.</strong> El indicador de cuota del proveedor te enseña cuánto te queda.',
            '<strong>Quieres una app de escritorio mantenida en Windows o Linux.</strong> Publicamos builds firmadas para macOS y Windows, paquetes .deb y AppImage para Linux, y las actualizamos con regularidad.',
          ],
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Usar los dos',
      content: [
        {
          type: 'paragraph',
          text: 'Es una combinación razonable. Planificas y priorizas el backlog del equipo en Vibe Kanban, y supervisas la ejecución real en CodeAgentSwarm, donde puedes vigilar varios agentes a la vez y enterarte cuando uno te necesita. Los dos trabajan sobre ramas de git, así que no tienes que cambiar nada de la estructura del repositorio.',
        },
        {
          type: 'paragraph',
          text: '¿Comparas más de dos? La <a href="/es/guias/claude-squad-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa con Claude Squad</a> cubre el enfoque de terminal, y <a href="/es/guias/nimbalyst-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst, antes Crystal</a>, cubre el enfoque de editor visual.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Vibe Kanban es código abierto?',
      answer: 'Sí. Vibe Kanban publica su código con licencia Apache 2.0. CodeAgentSwarm es una aplicación propietaria.',
    },
    {
      question: '¿Vibe Kanban sigue mantenido?',
      answer: 'A 21 de diciembre de 2026, la web y el README siguen indicando que el mantenimiento pasa a la comunidad. El repositorio publicó una versión el 5 de diciembre. Revisa las incidencias y commits que afectan a las funciones que utilizas.',
    },
    {
      question: '¿Puedo seguir usando la nube y las funciones de equipo de Vibe Kanban?',
      answer: 'Su anuncio del 10 de abril de 2026 dice que los servicios remotos seguirían disponibles 30 días y luego se retirarían, y que Vibe Kanban pasaría a una arquitectura totalmente local. Las piezas remotas que se retiran son las issues del kanban, los comentarios, los proyectos y las organizaciones; las suscripciones de pago se cancelaron con reembolso de los últimos 30 días, y los workspaces locales siguen funcionando. La versión de entonces incluía una función de exportación de datos. A 23 de noviembre de 2026 su documentación aún incluye las páginas de Cloud y de autohospedaje, y su página de precios sigue mostrando los planes Free, Pro y Enterprise, así que confírmalo con el proyecto antes de plantear un despliegue de equipo.',
    },
    {
      question: '¿Vibe Kanban soporta Antigravity CLI o Kimi Code?',
      answer: 'Ninguno aparece entre los agentes de programación del README y la documentación de Vibe Kanban a 23 de noviembre de 2026, que mencionan Claude Code, Codex, Gemini CLI, GitHub Copilot, Amp, Cursor, OpenCode, Droid, CCR y Qwen Code. CodeAgentSwarm soporta Antigravity CLI y Kimi Code de forma directa, junto a Claude Code, Codex CLI y OpenCode.',
    },
  ],
}

export default guide
