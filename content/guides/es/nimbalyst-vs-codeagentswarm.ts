import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'nimbalyst-vs-codeagentswarm',
    locale: 'es',
    title: 'Nimbalyst (Crystal) vs CodeAgentSwarm para varios agentes',
    metaTitle: 'Nimbalyst (Crystal) vs CodeAgentSwarm para varios agentes',
    metaDescription: 'Compara Nimbalyst, antes Crystal, con CodeAgentSwarm para la edición visual, las sesiones en paralelo, las tareas y la revisión de cambios.',
    intro: `Nimbalyst, antes Crystal, te permite editar documentos, diagramas y bocetos junto al código. Con CodeAgentSwarm puedes ver qué agente cambió un archivo, recuperar la conversación y seguir la tarea entre proyectos.

Somos el equipo de CodeAgentSwarm. La comparación parte de lo que necesitas hacer cuando termina un agente.`,
    ctaText: 'Prueba a revisar un cambio en CodeAgentSwarm. Localiza la sesión por proyecto, consulta el diff y abre la conversación que explica el cambio.',
    ctaAgent: 'comparison',
    highlightedWords: ['Nimbalyst', 'CodeAgentSwarm'],
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-21',
    alternateSlug: 'nimbalyst-vs-codeagentswarm',
  },
  sections: [
    {
      id: 'bluf',
      title: 'La diferencia en una frase',
      content: [
        {
          type: 'paragraph',
          text: 'Nimbalyst, antes Crystal, es un espacio de trabajo visual y de código abierto para Claude Code, Codex y otros agentes de programación, que te deja revisar y editar el markdown, los mockups y los diagramas junto al agente, mientras que CodeAgentSwarm es un espacio de supervisión para doce CLI de agentes, montado alrededor de las terminales en marcha.',
        },
        {
          type: 'paragraph',
          text: 'Son las dos mitades honestas de un mismo día de trabajo. Para ver el panorama completo, lee <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">las mejores herramientas para ejecutar varios agentes de IA</a>, y si lo que te interesa es ver aterrizar los cambios, nuestra guía para <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">ver los cambios de Claude Code en tiempo real</a> cubre nuestra parte.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Somos el equipo de CodeAgentSwarm. Revisamos el <a href="https://github.com/nimbalyst/nimbalyst" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio público de Nimbalyst</a> el 21 de diciembre de 2026. Los demás datos del producto conservan su fecha de revisión salvo que indiquemos una fuente posterior.',
        },
      ],
    },
    {
      id: 'what-is-nimbalyst',
      title: 'Qué es Nimbalyst (y su historia como Crystal)',
      content: [
        {
          type: 'paragraph',
          text: '<a href="https://nimbalyst.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Nimbalyst</a> presenta ahora dos productos en su web: Nimbalyst Wiki, un plugin gratuito con el que tus agentes escriben una wiki de notas, preguntas abiertas y decisiones (funciona en Claude Code, Codex, Cowork, Cursor, VS Code o cualquier agente MCP, sin necesidad de la app), y la Nimbalyst App, un espacio de trabajo visual para agentes, tareas, documentos, wiki, diagramas y código. Esta página compara la app. Su README describe editores WYSIWYG integrados para markdown, mockups con anotaciones, Mermaid, Excalidraw, CSV, modelos de datos y código con Monaco, donde apruebas los cambios del agente como diffs en rojo y verde, y luego los editas y anotas.',
        },
        {
          type: 'paragraph',
          text: 'Crystal pasó a llamarse Nimbalyst. El <a href="https://github.com/stravu/crystal" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">repositorio de Crystal</a> remite al proyecto actual. El desarrollo continúa en <a href="https://github.com/nimbalyst/nimbalyst" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">nimbalyst/nimbalyst</a>, que tenía unas 2.200 estrellas el 21 de diciembre de 2026. Cada repositorio tiene su propio contador.',
        },
        {
          type: 'list',
          items: [
            'Código abierto con licencia MIT y builds para macOS 13 o posterior (Apple Silicon e Intel), Windows y Linux (.deb y AppImage) según su README',
            'Una app para iOS en la App Store, para iPhone y iPad, con panel de sesiones, respuestas por voz o texto, revisión de diffs deslizando y notificaciones push cuando los agentes te necesitan. Su página móvil dice que Android está previsto',
            'Notificaciones de escritorio cuando termina una sesión, con aviso del sistema cuando Nimbalyst no es la ventana activa y sonidos opcionales al terminar, según su documentación',
            'Gestión de sesiones: ejecutarlas en paralelo, buscarlas y reanudarlas, enlazarlas con los archivos que tocaron y verlas en vista kanban',
            'Seguimiento de tareas que puede editar tanto el agente como tú',
            'Herramientas para desarrollo: gestión del estado de git, mensajes de commit con IA, worktrees y una terminal Ghostty integrada',
            'Un sistema de extensiones con editores enchufables, más soporte de servidores MCP',
          ],
        },
        {
          type: 'paragraph',
          text: 'Su documentación lista Claude Agent (su propio agente de Claude integrado), OpenAI Codex y un proveedor opcional de Claude Code CLI, más proveedores en alpha para OpenCode, GitHub Copilot, Grok Build, Cursor Agent y Gemini a través de Antigravity. La lista más corta de su README sigue nombrando Codex, Claude Code, Opencode (alpha) y Copilot (alpha). Su página de precios dice que la app y tu wiki personal son gratis, sin límites de funciones, y que pones tu propia suscripción de Claude Code o Codex, una clave de API o modelos locales con LM Studio. El plan de pago es Wiki Teams, una wiki compartida para tu equipo, a 20 dólares por usuario al mes o 200 dólares por usuario al año, gratis mientras esté en beta.',
        },
      ],
    },
    {
      id: 'what-is-codeagentswarm',
      title: 'Qué es CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm es una app de escritorio para ejecutar y supervisar varios agentes de programación con IA en paralelo. Cada terminal es un proceso de agente real, y eliges por terminal entre Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'El diseño empieza por la terminal. Tienes notificaciones de escritorio cuando un agente termina o necesita respuesta, historial de conversaciones buscable de los doce agentes con reanudación cuando el agente la admite, diffs de archivos en vivo por terminal, control de permisos con modo Turbo para las operaciones en las que confías, un tablero kanban que los agentes actualizan por MCP, git worktrees por sesión, cambio entre proyectos, mensajes de commit con IA, indicador de cuota del proveedor y marketplaces de skills y de MCP compartidos entre agentes.',
        },
        {
          type: 'paragraph',
          text: 'Y los límites: código cerrado y sin repositorio público, Mobile Connect aún en alpha (beta web para todas las cuentas, acceso nativo para iOS y Android bajo petición y el escritorio debe seguir abierto), todavía en beta con Pro incluido y sin modelos propios, así que el trabajo lo hacen tus suscripciones actuales.',
        },
      ],
    },
    {
      id: 'table',
      title: 'Cara a cara',
      content: [
        {
          type: 'table',
          headers: ['', 'Nimbalyst (antes Crystal)', 'CodeAgentSwarm'],
          rows: [
            ['Plataformas', 'Escritorio para macOS 13 o posterior (Apple Silicon e Intel), Windows y Linux, más una app para iOS en iPhone y iPad (Android previsto), según su README y su web', 'Escritorio para macOS, Windows y Linux. Mobile Connect en alpha: beta web para todas las cuentas, acceso nativo para iOS y Android bajo petición y el escritorio debe seguir abierto'],
            ['Interfaz', 'App de escritorio construida sobre editores visuales, con kanban de sesiones, terminal integrada y una wiki que escriben tus agentes', 'Espacio de trabajo de escritorio construido sobre terminales de agentes en vivo'],
            ['Agentes soportados', 'Claude Agent, Codex y un Claude Code CLI opcional, más OpenCode, GitHub Copilot, Grok Build, Cursor Agent y Gemini a través de Antigravity en alpha, según su documentación', 'Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline'],
            ['Modelo de aislamiento', 'Sesiones en paralelo, cada una en su propio git worktree, según su README', 'Un proceso separado por terminal, con git worktrees opcionales por sesión'],
            ['Notificaciones', 'Notificaciones de escritorio cuando termina una sesión, sonidos opcionales al terminar y notificaciones push en su app para iOS, según su documentación', 'Notificaciones de escritorio cuando un agente termina o necesita respuesta'],
            ['Historial de conversaciones', 'Búsqueda y reanudación de sesiones, con las sesiones enlazadas a los archivos que tocaron', 'Historial buscable de los doce agentes, con reanudación cuando el agente la admite'],
            ['Gestión de tareas', 'Seguimiento de tareas más una vista kanban de sesiones, editable por ti y por el agente', 'Tablero kanban que los agentes actualizan por MCP'],
            ['Código abierto', 'Sí, MIT, unas 2.200 estrellas en el repositorio actual', 'No, código cerrado y sin repositorio público de la app'],
            ['Precio', 'App y wiki personal gratis. Wiki Teams cuesta 20 dólares por usuario al mes o 200 dólares por usuario al año, gratis durante la beta. Tú pones tu suscripción o clave de API', 'Gratis durante la beta con Pro incluido, y tú pones tus suscripciones de agentes'],
            ['Último commit público (verificado el 21 dic 2026)', '20 de diciembre de 2026 en nimbalyst/nimbalyst (última versión v0.86.4, del 14 de diciembre); 26 de febrero de 2026 en el antiguo stravu/crystal', 'Código cerrado, sin repositorio público'],
          ],
          caption: 'Revisión del producto del 23 de noviembre de 2026. Actividad en GitHub y versiones comprobadas el 21 de diciembre de 2026.',
        },
      ],
    },
    {
      id: 'when-nimbalyst',
      title: 'Cuándo Nimbalyst es mejor opción',
      content: [
        {
          type: 'paragraph',
          text: 'Nimbalyst gana varias de estas de calle, y si alguna es tu caso deberías usarlo a él y no a nosotros.',
        },
        {
          type: 'list',
          items: [
            '<strong>Quieres editar visualmente lo que produce el agente.</strong> Markdown, mockups con anotaciones, Mermaid, Excalidraw, CSV y modelos de datos en editores WYSIWYG, aprobando los cambios como diffs en rojo y verde. Nosotros no tenemos nada equivalente.',
            '<strong>Quieres código abierto.</strong> MIT, repositorio público, y además muy activo: hubo un commit público el 21 de noviembre de 2026, dos días antes de que lo comprobáramos, y nueve versiones en lo que va de noviembre. CodeAgentSwarm es de código cerrado.',
            '<strong>Quieres una app móvil nativa pública hoy.</strong> Su app para iOS, en la App Store para iPhone y iPad, ofrece panel de sesiones, notificaciones push, respuestas por voz o texto y aprobación de diffs deslizando. Mobile Connect de CodeAgentSwarm sigue en alpha: hay beta web, el acceso nativo para iOS y Android es bajo petición y el escritorio debe seguir abierto.',
            '<strong>Hay gente que no programa en el equipo.</strong> Producto y diseño pueden trabajar sobre documentos y mockups en la misma herramienta, y Wiki Teams deja que el equipo lea y edite páginas compartidas en el navegador. Un espacio de terminales no permite eso de verdad.',
            '<strong>Quieres extender la herramienta.</strong> Su sistema de extensiones te deja construir editores a medida para tus propios tipos de archivo.',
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
            '<strong>Usas agentes que Nimbalyst no lista.</strong> Claude Code, Codex CLI, Antigravity CLI, OpenCode, Kimi Code, Grok Build, Cursor Agent, Muse Code, Pi, Devin CLI, GitHub Copilot CLI y Cline son ciudadanos de primera aquí. Kimi Code, Muse Code, Pi y Devin CLI no aparecen entre los proveedores de la documentación de Nimbalyst a 23 de noviembre de 2026, y OpenCode, Copilot, Grok Build, Cursor Agent y Gemini siguen en alpha allí.',
            '<strong>Quieres las terminales, no una capa por encima.</strong> Cada sesión es una CLI real en un panel que puedes leer, desplazar y en el que puedes escribir, algo que importa cuando un agente hace algo inesperado. En Nimbalyst la integración de Claude por defecto es su propio Claude Agent, y el Claude Code CLI tal cual es un proveedor opcional.',
            '<strong>Quieres un solo historial de todos los proveedores.</strong> Buscas una frase y encuentras la sesión, la haya ejecutado el agente que la haya ejecutado, y la reanudas ahí mismo.',
            '<strong>Quieres control de permisos con grano fino.</strong> El modo Turbo aprueba automáticamente lo que tú confías y deja el resto bajo revisión, en vez de aprobarlo todo o nada.',
            '<strong>Te chocas una y otra vez con los límites del plan.</strong> El indicador de cuota del proveedor te dice cuánto te queda antes de que un agente se pare a medias.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Una forma directa de elegir: si tu día es sobre todo editar los artefactos que rodean al código, Nimbalyst está hecho para eso. Si tu día es sobre todo mantener en marcha varias sesiones de agentes, para eso hicimos lo nuestro.',
        },
      ],
    },
    {
      id: 'use-both',
      title: 'Usar los dos',
      content: [
        {
          type: 'paragraph',
          text: 'Los dos son apps de escritorio que trabajan sobre los mismos repositorios y los dos soportan git worktrees, así que tenerlos abiertos a la vez es sencillo. Un reparto práctico: CodeAgentSwarm para las sesiones de agentes en paralelo y la supervisión alrededor, y Nimbalyst cuando quieres sentarte con un documento, un mockup o un diagrama e iterarlo visualmente.',
        },
        {
          type: 'paragraph',
          text: '¿Sigues comparando? La <a href="/es/guias/claude-squad-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa con Claude Squad</a> cubre el enfoque de solo terminal y la <a href="/es/guias/vibe-kanban-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa con Vibe Kanban</a> cubre el de kanban primero.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Nimbalyst es lo mismo que Crystal?',
      answer: 'Sí. El proyecto pasó de stravu/crystal a nimbalyst/nimbalyst. Consulta el repositorio actual para revisar la actividad y las descargas.',
    },
    {
      question: '¿Nimbalyst es código abierto?',
      answer: 'Sí. Nimbalyst publica el código de escritorio con licencia MIT. El servidor de sincronización para equipos es un proyecto aparte. CodeAgentSwarm es una aplicación propietaria.',
    },
    {
      question: '¿Nimbalyst se mantiene activamente?',
      answer: 'La rama principal recibió un commit el 20 de diciembre de 2026. Cuando lo comprobamos, la versión más reciente era la v0.86.4, publicada el 14 de diciembre.',
    },
    {
      question: '¿Nimbalyst soporta Antigravity CLI o Kimi Code?',
      answer: 'Kimi Code no aparece entre los proveedores de la documentación de Nimbalyst a 23 de noviembre de 2026. Para Antigravity ofrecen Gemini a través de Antigravity en alpha, que usa el servidor de lenguaje que incluye la app de escritorio de Antigravity de Google y no el Antigravity CLI. Su documentación también lista Claude Agent, Codex y un Claude Code CLI opcional, más OpenCode, GitHub Copilot, Grok Build y Cursor Agent en alpha. CodeAgentSwarm ejecuta Antigravity CLI y Kimi Code de forma directa, junto a otras ocho CLI de agentes.',
    },
  ],
}

export default guide
