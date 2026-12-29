import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'modo-yolo-codex',
    locale: 'es',
    title: 'Modo automático y YOLO de Codex CLI: comandos, permisos y sandbox',
    metaTitle: 'Codex Auto Mode y YOLO: modo automático y permisos (2026)',
    metaDescription: 'Configura el modo automático de Codex CLI con permisos del proyecto. Compara la aprobación automática, --yolo y el antiguo --full-auto con comandos y límites.',
    intro: 'El modo automático de Codex (Auto Mode) permite al CLI leer archivos, editar código y ejecutar comandos dentro de los permisos configurados para el proyecto. Inícialo con --sandbox workspace-write --ask-for-approval on-request para conservar el sandbox y permitir solicitudes de permisos adicionales. Desde la versión 0.180.0, del 23 de diciembre de 2026, Codex puede enviar esas solicitudes por defecto a un agente revisor aparte, en vez de preguntarte a ti.\n\nEl modo YOLO usa --yolo, un alias de --dangerously-bypass-approvals-and-sandbox, que desactiva ambas protecciones. Esta guía explica la diferencia, cómo ejecutar sin preguntas conservando el sandbox, cómo funciona la revisión automática y cómo desactivarla, y qué pasó con el antiguo --full-auto. Una interfaz de escritorio no convierte un comando peligroso en uno seguro.',
    ctaText: 'Supervisa tus sesiones de Codex en CodeAgentSwarm: consulta qué necesita respuesta, busca conversaciones y revisa los cambios del proyecto. Descarga la app para macOS, Windows o Linux y usa tu cuenta de Codex.',
    ctaAgent: 'codex',
    highlightedWords: [
      'Codex CLI',
      'modo YOLO',
    ],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    alternateSlug: 'codex-yolo-mode',
    relatedSlug: 'ejecutar-multiples-sesiones-codex',
  },
  sections: [
    {
      id: 'que-es-modo-yolo-codex',
      title: 'Cómo activar el modo automático de Codex CLI (Auto Mode)',
      content: [
        {
          type: 'paragraph',
          text: 'La <a href="https://learn.chatgpt.com/docs/agent-approvals-security" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de aprobaciones de OpenAI</a> llama Auto a esta combinación: sandbox <code>workspace-write</code> y aprobaciones <code>on-request</code>. Codex puede realizar tareas dentro de sus permisos y solicitar aprobación cuando necesita ampliarlos. Para activar esta configuración de modo automático de forma explícita, ejecuta:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --sandbox workspace-write --ask-for-approval on-request "Revisa el proyecto y ejecuta los tests"',
        },
        {
          type: 'paragraph',
          text: 'Si necesitas una ejecución sin preguntas, puedes conservar el sandbox con <code>--ask-for-approval never</code>. Las operaciones bloqueadas no se convierten en peticiones de permiso: fallan.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --sandbox workspace-write --ask-for-approval never "Ejecuta los tests existentes"',
        },
        {
          type: 'heading',
          level: 3,
          id: 'auto-review',
          text: 'Revisión automática (--approve-for-me): por defecto desde la 0.180.0',
        },
        {
          type: 'paragraph',
          text: 'Con la revisión automática (auto review), un agente revisor aparte responde a las peticiones de aprobación en tu lugar. La <a href="https://learn.chatgpt.com/docs/sandboxing/auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de auto review</a> explica que comprueba qué haría la acción, si encaja con lo que has pedido y si la permite la política de tu espacio de trabajo. El sandbox es el mismo. El revisor puede aprobar una acción concreta fuera de él, igual que tú, y también puede equivocarse.',
        },
        {
          type: 'paragraph',
          text: 'Las <a href="https://github.com/openai/codex/releases/tag/rust-v0.180.0" class="text-neon-cyan hover:text-neon-purple transition-colors">notas de la versión 0.180.0</a>, del 23 de diciembre de 2026, la activan por defecto en las sesiones <code>workspace-write</code> que cumplen los requisitos: usar el servicio de OpenAI, mantener las aprobaciones <code>on-request</code> y no tener otro revisor elegido en tu configuración ni por tu empresa. Cuando lo comprobamos el 29 de diciembre de 2026, la página de documentación todavía describía el comportamiento anterior, en el que el CLI te pregunta a ti.',
        },
        {
          type: 'paragraph',
          text: 'En versiones anteriores, o para pedirla de forma explícita, arranca Codex con <code>--approve-for-me</code>. En la configuración es <code>approvals_reviewer = "auto_review"</code>, y en la app de escritorio se llama Approve for me.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --approve-for-me "Ejecuta los tests y arregla los fallos"',
        },
        {
          type: 'heading',
          level: 3,
          id: 'desactivar-auto-review',
          text: 'Desactivar la revisión automática o permitir algo que ha denegado',
        },
        {
          type: 'paragraph',
          text: 'Para responder tú a las peticiones, añade esta línea al principio de <code>~/.codex/config.toml</code>, antes de cualquier <code>[sección]</code>:',
        },
        {
          type: 'code',
          language: 'toml',
          code: 'approvals_reviewer = "user"',
        },
        {
          type: 'paragraph',
          text: 'Para cambiarlo solo en la sesión abierta, escribe <code>/permissions :workspace --approval-policy=on-request --reviewer=user</code>. Si el revisor deniega algo que sí quieres, ejecuta <code>/approve</code> y elígelo entre las últimas 10 denegaciones. Eso permite un solo reintento, y el revisor puede volver a rechazarlo si tu política lo exige.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'El comando <code>codex --yolo</code> también omite el sandbox. Resérvalo para un entorno aislado externamente, sin acceso a credenciales ni datos de producción. Una rama de Git no proporciona ese aislamiento.',
        },
        {
          type: 'paragraph',
          text: 'Si lo que necesitas es ver qué está haciendo Codex, la <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">interfaz gráfica de Codex</a> permite trabajar con varias conversaciones en una ventana. Para repartir tareas, sigue la guía de <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Codex</a>.',
        },
      ],
    },
    {
      id: 'que-hacen-los-modos',
      title: 'Qué hacen las aprobaciones, el sandbox y --full-auto',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'espectro-aprobaciones',
          text: 'Cuándo pregunta Codex',
        },
        {
          type: 'table',
          headers: [
            'Configuración',
            'Comportamiento',
          ],
          rows: [
            [
              '--sandbox workspace-write -a on-request',
              'Trabaja dentro de los límites configurados y puede pedir permiso para ampliarlos. Desde la 0.180.0, un agente revisor responde por defecto en las sesiones que cumplen los requisitos.',
            ],
            [
              '--sandbox workspace-write -a never',
              'Conserva los límites y no pide ampliaciones; las operaciones bloqueadas fallan.',
            ],
            [
              '--approve-for-me',
              'Pide la revisión automática de forma explícita: aprobaciones on-request en el sandbox workspace-write, respondidas por un agente revisor en tu lugar.',
            ],
            [
              '--yolo',
              'Alias de --dangerously-bypass-approvals-and-sandbox. Omite ambas protecciones.',
            ],
            [
              '--full-auto',
              'Retirado. El Codex CLI actual lo rechaza en codex y en codex exec.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'En Codex CLI 0.177.4, comprobado el 29 de diciembre de 2026, tanto <code>codex --full-auto</code> como <code>codex exec --full-auto</code> fallan con "unexpected argument", mientras que <code>--yolo</code> y <code>--approve-for-me</code> se aceptan. La referencia oficial de comandos ya no incluye <code>--full-auto</code>. Usa opciones explícitas y comprueba la ayuda del comando que vas a ejecutar.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex --version\ncodex --help\ncodex exec --help',
        },
        {
          type: 'heading',
          level: 3,
          id: 'dial-sandbox',
          text: 'Qué limita el sandbox',
        },
        {
          type: 'paragraph',
          text: 'El sandbox limita los recursos a los que puede acceder el proceso. Las aprobaciones controlan las peticiones para actuar fuera de sus límites. Desactivar preguntas no implica por sí solo acceso completo. <code>workspace-write</code> permite modificar el área de trabajo; también puede permitir borrar archivos de esa área. Conserva una copia del trabajo importante.',
        },
        {
          type: 'paragraph',
          text: 'Fuentes verificadas el 29 de diciembre de 2026: <a href="https://learn.chatgpt.com/docs/developer-commands?surface=cli" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de comandos de OpenAI</a>; <a href="https://learn.chatgpt.com/docs/sandboxing" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación del sandbox</a>; <a href="https://learn.chatgpt.com/docs/sandboxing/auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">auto review</a>; <a href="https://github.com/openai/codex/releases/tag/rust-v0.180.0" class="text-neon-cyan hover:text-neon-purple transition-colors">notas de Codex 0.180.0</a>.',
        },
      ],
    },
    {
      id: 'riesgos-reales',
      title: 'Riesgos que siguen existiendo',
      content: [
        {
          type: 'list',
          items: [
            'Los archivos editables pueden sobrescribirse o borrarse aunque haya sandbox.',
            'Las credenciales, servicios y rutas accesibles determinan qué operaciones puede alcanzar un comando.',
            'Una rama separa el historial de Git, pero no aísla procesos, secretos ni servicios externos.',
            'Las instrucciones de AGENTS.md orientan al agente; no sustituyen restricciones de acceso.',
          ],
        },
      ],
    },
    {
      id: 'ejecutar-con-seguridad',
      title: 'Cómo supervisar Codex desde CodeAgentSwarm',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'metodo-flag-crudo',
          text: '1. Empieza con permisos acotados',
        },
        {
          type: 'paragraph',
          text: 'Abre el proyecto y selecciona Codex. Puedes usar Chat o el terminal. Comprueba el modo de permisos de esa sesión antes de enviar la tarea. En el terminal, usa las opciones de Codex que se explican al principio de esta guía.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'metodo-sandbox',
          text: '2. Revisa el trabajo de cada sesión',
        },
        {
          type: 'paragraph',
          text: 'Abre otra sesión para una tarea independiente, revisa los cambios del proyecto y consulta las conversaciones guardadas. Si ambas tareas van a editar los mismos archivos, utiliza <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">worktrees</a> para separar las copias de trabajo.',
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
          id: 'metodo-turbo-mode',
          text: '3. Comprueba qué implica Turbo Mode',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Turbo Mode en el terminal de Codex usa <code>--dangerously-bypass-approvals-and-sandbox</code>. No lo actives esperando que CodeAgentSwarm bloquee automáticamente un push o un borrado. La supervisión visual no restaura el sandbox que has desactivado.',
        },
        {
          type: 'paragraph',
          text: 'La <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">interfaz gráfica de Codex</a> explica cómo abrir la app, iniciar sesión y revisar el trabajo. CodeAgentSwarm se descarga por separado de Codex y usa tu cuenta del proveedor.',
        },
      ],
    },
    {
      id: 'buenas-practicas',
      title: 'Antes de dejar una tarea ejecutándose',
      content: [
        {
          type: 'list',
          items: [
            'Guarda el trabajo pendiente y revisa git status antes de empezar.',
            'Elige un proyecto y una tarea concretos. Evita credenciales de producción en el entorno de trabajo.',
            'Mantén el sandbox y comprueba los permisos efectivos de la sesión.',
            'Revisa el diff y ejecuta los tests antes de integrar o publicar los cambios.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es Codex Auto Mode y cómo activo el modo automático?',
      answer: 'El modo automático de Codex combina el sandbox workspace-write con aprobaciones on-request. Ejecuta codex --sandbox workspace-write --ask-for-approval on-request. Codex puede trabajar dentro de los permisos configurados y solicitar acceso adicional cuando lo necesita. Desde la versión 0.180.0, un agente revisor responde por defecto a esas peticiones en las sesiones que cumplen los requisitos. En versiones anteriores, pídelo con --approve-for-me. La aprobación automática no tiene por qué implicar YOLO: --yolo omite tanto las aprobaciones como el sandbox.',
    },
    {
      question: '¿Existe el flag codex --yolo?',
      answer: 'Sí. --yolo es un alias de --dangerously-bypass-approvals-and-sandbox. Omite las aprobaciones y el sandbox. Está pensado para entornos aislados externamente.',
    },
    {
      question: '¿Qué hace --full-auto en Codex?',
      answer: 'Ya nada. Codex CLI 0.177.4 rechaza --full-auto tanto en codex como en codex exec, y la referencia de comandos actual no lo incluye. Usa --sandbox workspace-write con una política de aprobación explícita, o --approve-for-me para la revisión automática.',
    },
    {
      question: '¿Qué hace codex --approve-for-me?',
      answer: 'Activa la revisión automática. Codex trabaja en el sandbox workspace-write con aprobaciones on-request, y un agente revisor aparte responde a las peticiones de aprobación en tu lugar. El sandbox es el mismo. Desde la versión 0.180.0 ya es lo normal en las sesiones que cumplen los requisitos. En la app de escritorio la misma opción se llama Approve for me.',
    },
    {
      question: '¿Cómo desactivo la revisión automática de Codex?',
      answer: 'Añade approvals_reviewer = "user" al principio de ~/.codex/config.toml. Codex vuelve a preguntarte a ti cuando necesita salir de sus permisos. El sandbox no cambia.',
    },
    {
      question: '¿Cómo ejecuto Codex sin preguntas y con sandbox?',
      answer: 'Usa codex --sandbox workspace-write --ask-for-approval never. Codex no pedirá ampliar permisos; una operación bloqueada fallará. Los archivos que sí sean editables siguen expuestos a cambios y borrados.',
    },
    {
      question: '¿Cuál es la diferencia entre sandbox y aprobaciones?',
      answer: 'El sandbox limita los recursos accesibles. La política de aprobación controla cuándo se pide permiso para ampliar ese acceso. Puedes conservar el sandbox aunque no quieras preguntas.',
    },
    {
      question: '¿Turbo Mode de CodeAgentSwarm bloquea comandos peligrosos de Codex?',
      answer: 'No debes asumirlo. El modo Turbo del terminal de Codex usa el flag que omite aprobaciones y sandbox. Usa los permisos normales si necesitas esas restricciones.',
    },
    {
      question: '¿Cómo superviso varias sesiones de Codex?',
      answer: 'CodeAgentSwarm ofrece sesiones independientes, historial de conversaciones y revisión de cambios del proyecto en una app para macOS, Windows y Linux. Configura los permisos de cada sesión y usa worktrees cuando debas separar archivos.',
    },
  ],
}

export default guide
