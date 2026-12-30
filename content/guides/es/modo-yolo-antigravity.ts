import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'modo-yolo-antigravity',
    locale: 'es',
    title: 'Modo YOLO de Antigravity y permisos que agy sigue comprobando',
    metaTitle: 'Modo YOLO en Antigravity CLI y permisos de agy',
    metaDescription: 'Comprueba qué hace agy --dangerously-skip-permissions, cuándo elegir auto o accept-edits y por qué algunas acciones siguen bloqueadas. Incluye ejemplos.',
    intro: `En Antigravity CLI, el llamado modo YOLO se activa con <code>agy --dangerously-skip-permissions</code>. Solicita la aprobación automática de las herramientas. Google denomina <code>always-proceed</code> a este ajuste. Las reglas explícitas siguen importando. Si solo quieres revisar menos ediciones o trabajar en paralelo, prueba las opciones de la tabla.

<a href="#por-que-importa" class="text-neon-cyan hover:text-neon-purple transition-colors">Comparar modos</a> · <a href="#contencion" class="text-neon-cyan hover:text-neon-purple transition-colors">Revisar un comando bloqueado</a>`,
    ctaText: 'Sigue las preguntas pendientes de cada sesión de Antigravity en CodeAgentSwarm. Revisa los permisos de cada terminal antes de repartir el trabajo.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Modo YOLO', 'Antigravity'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-yolo-mode',
    relatedSlug: 'enjambre-de-agentes-antigravity',
  },
  sections: [
    {
      id: 'el-flag',
      title: 'Comprueba qué admite tu versión de agy',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `agy --version
agy --help`,
        },
        {
          type: 'paragraph',
          text: 'La ayuda de agy 1.5.29 en Windows incluía <code>--mode</code>, <code>--sandbox</code> y <code>--dangerously-skip-permissions</code>. Comprobamos la lista sin activar la aprobación automática. La <a href="https://antigravity.google/docs/cli/reference/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia actual de la CLI</a> describe comportamientos adicionales que dependen de la cuenta y el equipo.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'agy-skip-permissions',
          text: 'Qué se omite con --dangerously-skip-permissions',
        },
        {
          type: 'paragraph',
          text: 'Una herramienta puede ejecutar un comando, hacer una petición web o usar un servicio MCP conectado sin esperar tu confirmación. Una regla explícita de tipo ask puede seguir pidiendo permiso y una de tipo deny puede bloquear la operación. Revisa las reglas activas con <code>/permissions</code>.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'El historial de Git no puede deshacer un mensaje enviado a otro servicio ni un cambio en una base de datos compartida. Mantén la aprobación automática desactivada si hay credenciales de producción, datos privados o scripts que no conoces.',
        },
      ],
    },
    {
      id: 'por-que-importa',
      title: 'Cuándo elegir plan, accept-edits, auto o Turbo',
      content: [
        {
          type: 'table',
          headers: ['Qué quieres hacer', 'Opción que revisar', 'Límite importante'],
          rows: [
            ['Investigar antes de editar', '<code>agy --mode=plan</code>', 'Pide análisis y planificación. Mantén los controles de acceso.'],
            ['Revisar las ediciones propuestas', 'Request review en <code>/config</code>', 'Comprueba también las reglas y el perfil activo.'],
            ['Reducir avisos de edición local', '<code>agy --mode=accept-edits</code>', 'Aprueba ediciones en el proyecto. Los comandos siguen las reglas de herramientas.'],
            ['Usar el aislamiento del terminal y comprobaciones automáticas', '<code>agy --mode=auto</code>', 'Requiere aislamiento compatible y una cuenta que lo admita. Puede volver al modo predeterminado.'],
            ['Entender una sesión que ya usa Turbo', '<code>always-proceed</code>', 'Aprobación amplia. Revisa las reglas ask y deny.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Los <a href="https://antigravity.google/docs/cli/modes/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">modos de ejecución de Google</a> distinguen el modo de trabajo del perfil de permisos. Al iniciar <code>agy</code> sin opciones adicionales, puede estar activo el modo automático. Mira el indicador y <code>/config</code> en esa sesión.',
        },
      ],
    },
    {
      id: 'cuando-usarlo',
      title: 'Cómo reducir las interrupciones al editar',
      content: [
        {
          type: 'paragraph',
          text: 'Supón que quieres que el agente actualice una etiqueta y quieres revisar el comando de pruebas. Mira primero en <code>/permissions</code> si ya hay reglas para comandos. En un proyecto de prueba de confianza, prueba este modo de edición.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy --mode=accept-edits',
        },
        {
          type: 'paragraph',
          text: 'Pide únicamente el cambio de la etiqueta. Revisa las diferencias y solicita el comando de pruebas en texto. Lee el script del proyecto antes de autorizar su ejecución. Editar el archivo y ejecutar una prueba son decisiones independientes.',
        },
      ],
    },
    {
      id: 'contencion',
      title: 'Por qué agy sigue preguntando o bloquea un comando',
      content: [
        {
          type: 'list',
          items: [
            'Identifica la regla aplicable. La <a href="https://antigravity.google/docs/permissions/?tab=cli" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de permisos de Antigravity</a> indica que deny tiene prioridad sobre ask, y ask sobre allow.',
            'Comprueba el modo efectivo. Auto depende del aislamiento y del tipo de cuenta. Una cuenta gestionada puede aplicar otras políticas.',
            'Distingue una decisión de permisos de un error de ejecución. La ausencia de un programa, una restricción del sistema o un servicio caído también pueden impedir el comando.',
          ],
        },
        {
          type: 'paragraph',
          text: 'La opción <code>--sandbox</code> necesita un entorno de aislamiento disponible. Un <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">worktree de Git</a> separa archivos y sigue compartiendo el equipo, las credenciales accesibles y la red. Comprueba qué recursos puede usar el proceso.',
        },
      ],
    },
    {
      id: 'flags-de-sesion',
      title: 'Cómo volver a una sesión sin añadir el indicador',
      content: [
        {
          type: 'paragraph',
          text: 'Revisa la carpeta de trabajo y los permisos actuales. Elige la conversación con <code>/resume</code> o sustituye <code>ID</code> por su identificador.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy --conversation ID',
        },
        {
          type: 'paragraph',
          text: 'Vuelve a revisar el modo y las reglas. Quitar una opción de inicio no revierte acciones previas. En la <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial de Antigravity</a> puedes localizar el identificador de un chat.',
        },
      ],
    },
    {
      id: 'varios-a-la-vez',
      title: '¿Hace falta aprobar todo para trabajar en paralelo?',
      content: [
        {
          type: 'paragraph',
          text: 'No. En una tarea coordinada, consulta las peticiones del <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">tablero de /swarm</a>. Para sesiones independientes, usa <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View en versiones compatibles</a> o los terminales originales.',
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0, activar Turbo en un terminal nuevo de Antigravity añade <code>--dangerously-skip-permissions</code>. Déjalo desactivado si quieres mantener la revisión habitual. Usa las <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">notificaciones</a> para volver a la sesión que necesite respuesta.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cuál es la opción de modo YOLO en Antigravity?',
      answer: 'La opción es --dangerously-skip-permissions. Solicita aprobación automática amplia. Comprueba las reglas explícitas de tipo ask y deny antes de confiar en su comportamiento.',
    },
    {
      question: '¿Es lo mismo Auto que Turbo?',
      answer: 'No. Auto utiliza el aislamiento del terminal en equipos y cuentas compatibles. Turbo corresponde a una aprobación automática más amplia mediante always-proceed.',
    },
    {
      question: '¿Puedo reducir los avisos de edición y revisar los comandos?',
      answer: 'Comprueba agy --mode=accept-edits. Aprueba ediciones del proyecto y mantiene las reglas de comandos y herramientas. Revisa la configuración activa.',
    },
    {
      question: '¿Un worktree de Git aísla a un agente desatendido?',
      answer: 'Un worktree separa copias de trabajo. No aísla el sistema, las credenciales ni los servicios activos. Mantén los recursos sensibles fuera del alcance del agente.',
    },
  ],
}

export default guide
