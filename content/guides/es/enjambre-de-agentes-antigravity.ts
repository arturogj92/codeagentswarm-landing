import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'enjambre-de-agentes-antigravity',
    locale: 'es',
    title: 'Cómo coordinar agentes de Antigravity con /swarm',
    metaTitle: 'Antigravity /swarm, tablero y archivos compartidos',
    metaDescription: 'Reparte tareas con /swarm, revisa el tablero, gestiona aprobaciones y comprueba el cambio conjunto. Cuándo usar Agent View o varios agentes de terminal.',
    intro: 'En una conversación de Antigravity CLI, selecciona <code>/swarm</code> y describe una tarea que puedas dividir. Tu conversación coordinará a los agentes. Abre <code>/swarm board</code> para ver el reparto y <code>/agents</code> para entrar en un hilo. Por defecto comparten el proyecto. Comprueba quién va a editar cada archivo antes de empezar.',
    ctaText: 'Si parte del trabajo corresponde a Codex o Claude Code, compara las rutas, respuestas y cambios de cada sesión en CodeAgentSwarm.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', '/swarm'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-agent-swarm',
    relatedSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
  },
  sections: [
    {
      id: 'por-que-en-paralelo',
      title: 'Cuándo usar /swarm, Agent View o sesiones separadas',
      content: [
        {
          type: 'table',
          headers: ['Objetivo', 'Por dónde empezar', 'Qué verificar'],
          rows: [
            ['Repartir una misma tarea', '<code>/swarm</code>', 'Reparto, archivos asignados y resultado de la verificación'],
            ['Supervisar hilos independientes de agy', '<code>agy agentview</code>', '<a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Versión de la CLI y conexión al servidor</a>'],
            ['Combinar Antigravity con otra CLI', 'Terminales separados o un <a href="/es/guias/coordinador-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinador de CodeAgentSwarm</a>', 'Agente, repositorio y worktree de cada tarea'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Comprueba el menú de comandos dentro de la conversación. Los pasos se basan en la <a href="https://antigravity.google/docs/swarm/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de Swarm de Google</a>. Si el comando no aparece, revisa la versión y usa sesiones independientes mientras tanto. <code>agy --help</code> muestra opciones de terminal y <code>/swarm</code> se utiliza dentro del chat.',
        },
      ],
    },
    {
      id: 'aislamiento',
      title: 'Ejemplo con dos archivos y una verificación',
      content: [
        {
          type: 'paragraph',
          text: 'Parte de una copia de prueba con el archivo inicial <code>shipping.cjs</code> del <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio de envíos</a>. El código inicial cobra el envío justo cuando el pedido llega a 5000 céntimos. Envía esta petición al coordinador desde Antigravity.',
        },
        {
          type: 'code',
          language: 'text',
          code: '/swarm El envío cuesta 490 céntimos por debajo de 5000 y es gratis desde 5000 inclusive. Asigna shipping.test.cjs a un agente y shipping.cjs a otro. Primero muestra el fallo con el código inicial. Después aplica la corrección. Pide a un verificador que pruebe ambos cambios juntos e indique qué archivos han cambiado. No hagas commits ni publiques nada.',
        },
        {
          type: 'paragraph',
          text: 'El orden importa. Si ambos editan la misma carpeta a la vez, la corrección puede llegar antes de que la prueba reproduzca el fallo. Pide al coordinador que espere al resultado o que asigne carpetas distintas. Comprueba las rutas con la <a href="/es/guias/git-worktrees-para-agentes-de-ia#local-isolation-check" class="text-neon-cyan hover:text-neon-purple transition-colors">prueba de aislamiento con Git</a>.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Si un agente tiene su propia copia de trabajo, conserva los cambios revisados antes de retirarlo. Google indica que al retirar al agente se elimina esa copia.',
        },
      ],
    },
    {
      id: 'autonomia',
      title: 'Cómo interpretar /swarm board y revisar permisos',
      content: [
        {
          type: 'paragraph',
          text: 'Escribe este comando en la conversación que coordina el trabajo.',
        },
        {
          type: 'code',
          language: 'text',
          code: '/swarm board',
        },
        {
          type: 'list',
          items: [
            'Lee la tarea de cada agente. Comprueba que solo el responsable de las pruebas tiene asignadas las aserciones.',
            'Revisa el último mensaje. Un agente en espera puede necesitar que otro lo mencione. Mira si hay solicitudes de herramientas pendientes al pie del tablero antes de asumir que está bloqueado.',
            'Vuelve al chat y abre el hilo desde <code>/agents</code>. Revisa el comando y la carpeta de trabajo antes de aprobar. Consulta los <a href="/es/guias/modo-yolo-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">modos de permisos</a>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Deja fuera del tablero las claves, los datos de clientes y los registros privados. Los agentes participantes pueden leer sus mensajes.',
        },
      ],
    },
    {
      id: 'cuota',
      title: 'Qué hacer si un agente agota la cuota',
      content: [
        {
          type: 'paragraph',
          text: 'Consulta <code>/usage</code> antes de empezar. Según Google, un agente en pausa por falta de cuota necesita un nuevo mensaje u otra acción para reanudarse tras el reinicio del límite. Pregunta al coordinador qué tarea se detuvo y revisa su último cambio antes de repetirla.',
        },
        {
          type: 'paragraph',
          text: 'Cada agente tiene una carga distinta. Consultar dos archivos e investigar una batería completa de pruebas pueden consumir cantidades muy diferentes. Revisa los <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">límites de tu cuenta</a> y separa solo las tareas que puedan avanzar de forma independiente.',
        },
      ],
    },
    {
      id: 'visibilidad',
      title: 'Comprueba los dos cambios en una misma carpeta',
      content: [
        {
          type: 'paragraph',
          text: 'Revisa los archivos propuestos en el ejemplo de confianza, incluidas las pruebas nuevas que aún no estén en Git. En la carpeta que contiene los dos archivos, ejecuta lo siguiente.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short
git diff -- shipping.cjs
node --test shipping.test.cjs`,
        },
        {
          type: 'table',
          headers: ['Pedido en céntimos', 'Antes', 'Resultado esperado'],
          rows: [
            ['4999', '490', '490'],
            ['5000', '490', '0'],
            ['5001', '0', '0'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Estos valores son los criterios de aceptación del ejemplo. Si combinas varias CLI, conserva el resultado de cada agente y verifica la carpeta final. En CodeAgentSwarm 2.6.0 puedes localizar una <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">conversación de Antigravity por el título</a> y comprobar el mensaje correspondiente de Codex.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Tiene Antigravity un comando de enjambre propio?',
      answer: 'Sí. En las conversaciones compatibles, /swarm inicia una tarea coordinada. Usa /swarm board para seguirla y /agents para abrir el hilo de un agente.',
    },
    {
      question: '¿Tiene cada agente su propia carpeta?',
      answer: 'Por defecto comparten el espacio de trabajo. Pide copias separadas cuando los cambios puedan entrar en conflicto y comprueba las rutas antes de empezar.',
    },
    {
      question: '¿Tengo que saltarme los permisos para usar un enjambre?',
      answer: 'No. Mantén la revisión adecuada y comprueba las solicitudes pendientes desde el chat. También puede haber un agente esperando el resultado de otro.',
    },
    {
      question: '¿Son lo mismo Agent View y /swarm?',
      answer: 'Agent View permite supervisar conversaciones. Un enjambre coordina tareas entre agentes mediante un tablero compartido. Usa sesiones de terminal separadas para combinar distintas CLI.',
    },
  ],
}

export default guide
