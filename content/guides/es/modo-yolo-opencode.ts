import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'modo-yolo-opencode',
    locale: 'es',
    title: 'Modo YOLO en OpenCode y diferencias entre --auto y las reglas de permisos',
    metaTitle: 'Modo YOLO de OpenCode, --auto y permisos en OpenCode 2',
    metaDescription: 'Comprueba qué puede aprobar --auto en OpenCode. Sigue un ejemplo de reglas en OpenCode 2 y distingue qué comandos requieren confirmación.',
    intro: 'La opción de aprobación automática de OpenCode es <code>--auto</code>. Puede autorizar solicitudes que normalmente esperarían una confirmación. Las denegaciones explícitas se mantienen. Si solo quieres menos interrupciones por consultas habituales, deja desactivada la aprobación automática y permite esas consultas concretas.',
    ctaText: 'Si usas OpenCode en paralelo, revisa las solicitudes pendientes y los cambios de cada proyecto en CodeAgentSwarm. Configura los permisos en OpenCode.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'modo YOLO'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-yolo-mode',
    relatedSlug: 'historial-conversaciones-opencode',
  },
  sections: [
    {
      id: 'que-es-modo-yolo-opencode',
      title: 'Cómo comprobar la versión y los permisos de OpenCode',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode --help
opencode run --help`,
        },
        {
          type: 'paragraph',
          text: 'Comprobamos <code>--auto</code> en la ayuda de OpenCode 1.18.23 y 2.7.0 en Windows. En 2.7.0 tanto la ayuda general como <code>opencode run --help</code> indican que se respetan las denegaciones explícitas. Revisa las <a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">reglas de permisos</a> de tu versión.',
        },
        {
          type: 'paragraph',
          text: 'Después de guardar el ejemplo en una carpeta de prueba, revisa <code>opencode --standalone debug agents</code> en local. En Windows con la versión 2.7.0, el agente Build mostró las tres reglas de terminal en el orden del archivo. Al añadir el <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de revisor</a>, este recibió además una denegación general de comandos al final. Verificamos la configuración efectiva sin ejecutar ningún envío al repositorio remoto.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-bypass-permissions',
          text: 'Qué cambia con --auto',
        },
        {
          type: 'table',
          headers: ['Resultado de la regla', 'Sesión normal', 'Con --auto'],
          rows: [
            ['<code>allow</code>', 'Permitido', 'Permitido'],
            ['<code>ask</code>', 'Espera tu decisión', 'Puede ejecutarse sin preguntar'],
            ['<code>deny</code>', 'Bloqueado', 'Bloqueado'],
          ],
        },
        {
          type: 'paragraph',
          text: 'La tabla describe la decisión de permisos. Un comando puede fallar por el sistema operativo, una herramienta u otra política. La aprobación automática no crea un entorno aislado.',
        },
      ],
    },
    {
      id: 'como-funcionan-los-permisos',
      title: 'Permisos de OpenCode 2 en opencode.jsonc',
      content: [
        {
          type: 'paragraph',
          text: 'Quieres que el agente compruebe la rama sin interrumpirte y que pida permiso antes de ejecutar las pruebas. En este ejemplo de OpenCode 2, la regla general de consola va primero y la excepción nombra un comando exacto.',
        },
        {
          type: 'code',
          language: 'json',
          code: `{
  "permissions": [
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "git status --short --branch", "effect": "allow" },
    { "action": "shell", "resource": "git push *", "effect": "deny" }
  ]
}`,
        },
        {
          type: 'paragraph',
          text: 'Compara el ejemplo con la configuración de un proyecto de prueba antes de incorporar reglas. Conserva las restricciones más estrictas. Para cada recurso se aplica la última regla que coincida. Si una operación comprueba varios recursos, basta una denegación para bloquearla. Consulta la <a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de permisos de OpenCode 2</a> sobre coincidencias y rutas externas.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'en-que-se-diferencia',
          text: 'Por qué cambia una configuración anterior',
        },
        {
          type: 'paragraph',
          text: 'Los ejemplos de OpenCode 1 pueden usar <code>permission</code>, <code>bash</code> y <code>task</code>. La versión 2 usa una lista ordenada <code>permissions</code> y las acciones <code>shell</code> y <code>subagent</code>. Revisa la <a href="https://opencode.ai/docs/migrate-v1/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de migración</a> antes de cambiar archivos compartidos entre proyectos.',
        },
      ],
    },
    {
      id: 'riesgos-reales',
      title: 'Qué solicitudes detendría el ejemplo',
      content: [
        {
          type: 'paragraph',
          text: 'Son ejemplos de comprobaciones con aprobación automática desactivada. No hace falta ejecutar la operación bloqueada.',
        },
        {
          type: 'table',
          headers: ['Comando solicitado', 'Decisión esperada con estas reglas'],
          rows: [
            ['<code>git status --short --branch</code>', 'Permitir por la excepción exacta'],
            ['<code>git status</code>', 'Preguntar porque cambian los argumentos'],
            ['<code>npm test</code>', 'Preguntar antes de ejecutar código del proyecto'],
            ['<code>git push</code>', 'Denegar. En la consola, el patrón terminado en espacio y * también cubre el comando sin argumentos.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'La regla de envío solo cubre solicitudes de consola coincidentes. Otras herramientas y scripts también pueden escribir en un remoto. Si la tarea no requiere ese acceso, usa un entorno sin credenciales que lo concedan.',
        },
      ],
    },
    {
      id: 'ejecutar-con-seguridad',
      title: 'Cómo revisar una tarea antes de dejarla en marcha',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'metodo-permitir-todo',
          text: 'Identifica los recursos al alcance del agente',
        },
        {
          type: 'paragraph',
          text: 'Comprueba la carpeta de trabajo, las credenciales, el acceso a la red y la base de datos de pruebas. Una rama de Git separa el historial de commits. La base de datos, las credenciales o un puerto pueden seguir compartidos.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'metodo-config-selectiva',
          text: 'Prueba una excepción concreta',
        },
        {
          type: 'paragraph',
          text: 'En un proyecto de prueba de confianza, pide al agente que ejecute únicamente <code>git status --short --branch</code>. Después solicita un comando que deba pedir permiso y recházalo. Si el resultado difiere de la tabla, revisa la versión, el modo de aprobación y el orden de las reglas antes de continuar.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'metodo-codeagentswarm',
          text: 'Qué muestra CodeAgentSwarm',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 no muestra la opción Turbo para OpenCode. Configura sus permisos en OpenCode. En el espacio de trabajo puedes seguir <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones paralelas</a>, leer notificaciones y revisar los cambios de cada carpeta.',
        },
        {
          type: 'image',
          alt: 'Vista de lista con agente, tarea y estado por sesión',
          src: '/images/guides/workspace-list.webp',
          caption: 'Usa el estado para localizar la sesión en espera y lee la solicitud en su terminal.',
        },
      ],
    },
    {
      id: 'buenas-practicas',
      title: 'Cómo comprobar el resultado en el árbol de trabajo',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git diff --stat
git diff --cached --stat`,
        },
        {
          type: 'paragraph',
          text: 'Comprueba también los archivos sin seguimiento en la salida de estado. Si necesitas la conversación anterior, consulta cómo <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">retomar sesiones de OpenCode</a> en tu versión. Para contrastar dos cambios independientes, prueba el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio de Git con tres pruebas</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Respeta --auto una regla de denegación explícita?',
      answer: 'Sí, cuando la acción y el recurso solicitados se resuelven como deny. Una solicitud que se resuelve como ask puede aprobarse automáticamente. Revisa el orden efectivo.',
    },
    {
      question: '¿Por qué ha dejado de funcionar mi regla en OpenCode 2?',
      answer: 'Comprueba si utiliza el formato de la versión 1. En la versión 2 una regla posterior puede sustituir a otra anterior para el mismo recurso. Revisa el comando exacto y los recursos adicionales solicitados.',
    },
    {
      question: '¿Sirve un árbol de trabajo como entorno aislado?',
      answer: 'Un árbol de trabajo proporciona otra copia de los archivos. El agente mantiene el acceso de su proceso. Para código que no sea de confianza, usa un entorno separado.',
    },
  ],
}

export default guide
