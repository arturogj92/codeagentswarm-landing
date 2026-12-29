import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'interfaz-grafica-codex',
    locale: 'es',
    title: 'Interfaz gráfica para Codex: una app de escritorio visual para OpenAI Codex CLI',
    metaTitle: 'Interfaz gráfica para Codex CLI: app de escritorio (2026)',
    metaDescription: 'Una interfaz gráfica para Codex es una app de escritorio sobre OpenAI Codex CLI. CodeAgentSwarm le da a Codex un workspace visual, tablero, diffs y avisos.',
    intro: 'Con una interfaz gráfica de Codex puedes revisar cambios y seguir conversaciones. CodeAgentSwarm es una app independiente para Mac, Windows y Linux. Abre Codex en Chat o en una terminal y Claude Code en otra sesión. El acceso a los modelos depende de tu cuenta de Codex.',
    ctaText: 'Abre una revisión de Codex junto a la sesión que escribió el código. Comprueba ambas con el mismo commit.',
    ctaAgent: 'codex',
    highlightedWords: [
      'interfaz gráfica para Codex',
      'app de escritorio',
    ],
    publishedAt: '2026-07-13',
    updatedAt: '2026-12-29',
    alternateSlug: 'codex-gui',
    relatedSlug: 'enjambre-de-agentes-cli-ia',
  },
  sections: [
    {
      id: 'what-is-a-codex-gui',
      title: 'Cuándo usar una interfaz gráfica para Codex',
      content: [
        {
          type: 'paragraph',
          text: 'OpenAI documenta la <a href="https://learn.chatgpt.com/docs/cli" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">CLI de Codex</a> y los <a href="https://learn.chatgpt.com/docs/developer-commands" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">comandos de su aplicación de escritorio</a>. En CodeAgentSwarm puedes abrir la revisión de Codex junto a la sesión de Claude Code que hizo el cambio.',
        },
        {
          type: 'table',
          headers: [
            'Tu objetivo',
            'Por dónde empezar',
          ],
          rows: [
            [
              'Ejecutar una tarea en el terminal',
              '<a href="/es/guias/como-usar-codex-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Instala la CLI de Codex y comprueba el primer acceso</a>',
            ],
            [
              'Supervisar varias sesiones',
              '<a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Configura varias sesiones de Codex</a>',
            ],
            [
              'Encontrar y continuar una conversación',
              '<a href="/es/guias/historial-conversaciones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Consulta la guía de historial</a>',
            ],
            ['Empezar en macOS', '<a href="/es/guias/codex-cli-en-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Configura Codex CLI en macOS</a>'],
            ['Empezar en Windows', '<a href="/es/guias/codex-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Configura Codex CLI en Windows</a>'],
            ['Empezar en Linux', '<a href="/es/guias/codex-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Configura Codex CLI en Linux</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Para probar la app, descarga CodeAgentSwarm con el botón de esta página, abre tu proyecto y elige Codex al crear una sesión. Usa Chat para una conversación integrada o el terminal si prefieres la interfaz de la CLI.',
        },
      ],
    },
    {
      id: 'review-a-commit',
      title: 'Revisa un commit concreto con Codex',
      content: [
        {
          type: 'paragraph',
          text: 'Elige un repositorio de confianza con al menos un commit. En la carpeta que quieres revisar, anota el commit actual y comprueba si hay cambios locales. Estos comandos solo leen el repositorio.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git status --short --branch
git rev-parse HEAD
git show --stat --oneline HEAD`,
        },
        {
          type: 'paragraph',
          text: 'Inicia Codex con permisos de solo lectura. Sustituye COMMIT_ID por el identificador que acabas de copiar. Así la revisión se refiere al mismo cambio aunque otro agente haga un commit mientras tanto.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Revisa solo el commit COMMIT_ID. Busca un cambio de comportamiento sin test. Cita el archivo y la línea de ese commit, una entrada concreta y el resultado esperado. Si no lo encuentras, dilo. No edites archivos.',
        },
        {
          type: 'paragraph',
          text: 'Contrasta cada hallazgo con <code>git show COMMIT_ID</code>. La vista de cambios locales puede incluir otras ediciones o estar vacía después de un commit. Para probar con un caso conocido, usa los <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">tres tests de gastos de envío</a>.',
        },
      ],
    },
    {
      id: 'what-you-get-in-the-gui',
      title: 'Qué puedes hacer en CodeAgentSwarm',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'visual-workspace',
          text: 'Ver sesiones independientes',
        },
        {
          type: 'paragraph',
          text: 'Cada sesión puede trabajar en una tarea o proyecto. Puedes consultar sus títulos y estados desde la cuadrícula o la lista, y abrir la conversación que necesita tu atención. Si dos tareas modifican los mismos archivos, prepara worktrees separados.',
        },
        {
          type: 'image',
          src: '/images/guides/workspace-list.webp',
          alt: 'CodeAgentSwarm en modo lista con diez agentes y accesos a proyectos',
          caption: 'Vista de lista de CodeAgentSwarm con Codex y otros agentes. Tareas de ejemplo.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'task-board',
          text: 'Organizar tareas',
        },
        {
          type: 'paragraph',
          text: 'El tablero permite organizar el trabajo. Con el MCP de CodeAgentSwarm configurado, puedes pedir al agente que consulte y actualice las tareas correspondientes. Comprueba el resultado antes de dar una tarea por cerrada.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'searchable-history',
          text: 'Buscar conversaciones',
        },
        {
          type: 'paragraph',
          text: 'Busca texto en las conversaciones guardadas y filtra por proyecto o agente. Abre el resultado para recuperar el contexto. Codex también tiene comandos propios de reanudación; la app añade una vista compartida entre agentes.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'live-diffs',
          text: 'Revisar cambios',
        },
        {
          type: 'paragraph',
          text: 'Revisa los archivos modificados y el diff del proyecto antes de hacer commit. Las sesiones que comparten una carpeta también comparten sus archivos: abrir dos chats no separa sus cambios automáticamente.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'notifications',
          text: 'Atender avisos',
        },
        {
          type: 'paragraph',
          text: 'Usa las notificaciones y los estados de las sesiones para volver a una conversación cuando necesita respuesta. Revisa los permisos de notificación del sistema si no recibes avisos.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'permission-controls',
          text: 'Elegir los permisos',
        },
        {
          type: 'paragraph',
          text: 'Comprueba el modo de permisos de cada sesión. Turbo Mode en el terminal de Codex omite aprobaciones y sandbox; no añade un bloqueo automático de comandos peligrosos. La guía de <a href="/es/guias/modo-yolo-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex YOLO y sandbox</a> explica las opciones.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'shortcuts-marketplace',
          text: 'Configurar proyectos y herramientas',
        },
        {
          type: 'paragraph',
          text: 'Guarda los proyectos que usas y añade las skills o conexiones MCP que necesites. Las herramientas externas pueden requerir su propia configuración y cuenta.',
        },
      ],
    },
    {
      id: 'codex-cli-vs-codex-gui',
      title: 'Codex CLI o interfaz gráfica',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'cli-strengths',
          text: 'Una tarea desde el terminal',
        },
        {
          type: 'paragraph',
          text: 'La CLI ofrece conversación, ejecución de comandos y reanudación de sesiones. Si ese flujo ya te funciona, puedes seguir utilizándolo. No necesitas una app adicional para activar las opciones de Codex.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cli-pain',
          text: 'Varios proyectos y agentes',
        },
        {
          type: 'paragraph',
          text: 'Cuando alternas entre tareas, una vista compartida te ayuda a encontrar la conversación correcta y comprobar qué está pendiente. Ese es el motivo para probar CodeAgentSwarm con trabajo real.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'gui-adds',
          text: 'Probarlo con una tarea conocida',
        },
        {
          type: 'paragraph',
          text: 'Repite la pregunta en una segunda sesión con el mismo commit. Compara los archivos y líneas que cita cada revisión. Investiga las diferencias antes de pedir a una sesión que edite el código.',
        },
        {
          type: 'paragraph',
          text: '¿También quieres seguir Codex desde el móvil? En <a href="/es/guias/app-movil-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">app móvil de Codex</a> tienes la opción de la app de ChatGPT frente a la app de CodeAgentSwarm para Codex CLI.',
        },
      ],
    },
    {
      id: 'codex-gui-download',
      title: 'Descargar y configurar CodeAgentSwarm para Codex',
      content: [
        {
          type: 'list',
          items: [
            'Descarga el instalador de CodeAgentSwarm para tu sistema con el botón de esta página. En el móvil puedes enviarte el enlace por email.',
            'Instala la app y abre o añade la carpeta de tu proyecto.',
            'Crea una sesión, selecciona Codex y elige Chat o terminal.',
            'Completa la configuración y el inicio de sesión de Codex si todavía faltan. Usa tu cuenta del proveedor.',
            'Comprueba los permisos, envía una tarea pequeña y revisa los cambios antes de continuar.',
          ],
        },
        {
          type: 'paragraph',
          text: 'La app pública está disponible para macOS, Windows y Linux. El acceso a modelos y sus límites dependen de tu cuenta de Codex. CodeAgentSwarm no incluye una suscripción de OpenAI.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es una interfaz gráfica de Codex?',
      answer: 'Es una interfaz visual para trabajar con Codex. CodeAgentSwarm ofrece Chat, terminales, historial y revisión de cambios del proyecto en una app independiente para macOS, Windows y Linux.',
    },
    {
      question: '¿CodeAgentSwarm es la app oficial de OpenAI?',
      answer: 'No. Es una aplicación independiente que integra Codex junto con otros agentes. Usa tu cuenta del proveedor y no incluye acceso adicional a modelos.',
    },
    {
      question: '¿Puedo usar CodeAgentSwarm con Codex en Windows?',
      answer: 'Sí. Descarga el instalador de Windows, abre tu proyecto, selecciona Codex y completa su configuración e inicio de sesión.',
    },
    {
      question: '¿Hay una versión de CodeAgentSwarm para Linux?',
      answer: 'Sí. Desde la versión 2.4.1, CodeAgentSwarm funciona en Linux con paquetes .deb y AppImage para x64 y ARM64, probados en Ubuntu y Fedora. Usas Codex con tu propia cuenta, igual que en macOS y Windows.',
    },
    {
      question: '¿Tengo que usar Turbo Mode?',
      answer: 'No. Puedes trabajar con los permisos normales. Turbo Mode del terminal de Codex omite aprobaciones y sandbox, y no es necesario para abrir varias sesiones.',
    },
    {
      question: '¿Puedo usar mi cuenta de Codex?',
      answer: 'Sí. Usa tu cuenta de Codex y los límites que te correspondan. CodeAgentSwarm no sustituye el acceso ni la facturación del proveedor.',
    },
  ],
}

export default guide
