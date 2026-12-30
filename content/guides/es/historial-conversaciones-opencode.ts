import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-opencode',
    locale: 'es',
    title: 'Cómo listar, encontrar y retomar sesiones de OpenCode',
    metaTitle: 'Historial de OpenCode y cómo retomar sesiones por ID',
    metaDescription: 'Busca una sesión de OpenCode por ID, cambia de proyecto en /sessions y comprueba por qué puede aparecer en la CLI y faltar en CodeAgentSwarm 2.6.0.',
    intro: `Ejecuta <code>opencode session list</code> en el proyecto, copia el identificador de la sesión y usa <code>opencode --session ID</code>. Si ya estás en OpenCode, escribe <code>/sessions</code>. En OpenCode 2, Ctrl+A en esa lista alterna entre la carpeta actual y todos los proyectos.

<a href="#el-problema" class="text-neon-cyan hover:text-neon-purple transition-colors">¿Falta en la lista?</a> · <a href="#historial-buscable-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Compatibilidad con OpenCode 1 y 2</a>`,
    ctaText: 'Si ejecutas dos sesiones de OpenCode en CodeAgentSwarm, mantén los proyectos a la vista y revisa los cambios de cada carpeta. Con la versión 2.6.0 usa el selector de OpenCode para el historial de la versión 2.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'sesiones'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-conversation-history',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'que-es-historial-opencode',
      title: 'Qué comando de OpenCode vuelve a abrir un chat',
      content: [
        {
          type: 'table',
          headers: ['Qué recuerdas', 'Por dónde empezar'],
          rows: [
            ['Última sesión', '<code>opencode --continue</code>'],
            ['Título o fecha aproximada', '<code>opencode session list -n 20</code>'],
            ['ID exacto', '<code>opencode --session ID</code>'],
            ['Otro proyecto', '<code>/sessions</code> y Ctrl+A en <a href="https://opencode.ai/docs/cli/tui/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 2</a>'],
            ['Una sesión en otra aplicación', '<a href="#historial-buscable-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Comprueba qué historial puede consultar tu versión</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Usa <code>--continue</code> cuando busques la última conversación. Si tenías dos terminales trabajando a la vez, el ID te permite elegir la sesión exacta.',
        },
      ],
    },
    {
      id: 'historial-nativo-opencode',
      title: 'Cómo listar sesiones recientes del proyecto',
      content: [
        {
          type: 'paragraph',
          text: 'Las dos versiones principales usan el mismo nombre de comando. Comprueba primero la versión y la lista. El formato JSON ayuda si el ancho de la terminal recorta el ID.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode session list --max-count 20 --format json`,
        },
        {
          type: 'paragraph',
          text: 'Estas opciones aparecen en la ayuda de Windows de las versiones 1.18.23 y 2.7.0. En 2.7.0, <code>opencode session list</code> muestra por defecto las 100 conversaciones principales más recientes del proyecto. Consulta la <a href="https://opencode.ai/docs/cli/commands/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de comandos</a> de tu versión.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'archivada-o-secundaria',
          text: '¿La lista incluye las sesiones archivadas y las de subagentes?',
        },
        {
          type: 'paragraph',
          text: 'Probamos la CLI 2.7.0 en Windows con un servidor privado y datos ficticios en un perfil aislado. Había dos sesiones principales activas, una principal archivada y otra más reciente de un subagente.',
        },
        {
          type: 'table',
          headers: ['Comprobación', 'Qué apareció'],
          rows: [
            ['Listar los cuatro registros', 'Tres resultados. Apareció la archivada y quedó fuera la del subagente.'],
            ['<code>opencode session list -n 1</code>', 'La archivada. Era la principal más reciente.'],
            ['Repetir con 106 sesiones principales', 'Por defecto salieron 100. Con <code>--max-count 125</code> aparecieron las 106. La del subagente siguió sin aparecer.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Para recuperar el informe de un subagente, abre primero la conversación principal. Para encontrar una sesión principal más antigua del mismo proyecto, aumenta el límite de la lista. Revisa los identificadores en privado antes de exportar o retomar un chat.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-resume-session',
          text: 'Cómo retomar una sesión concreta por ID',
        },
        {
          type: 'paragraph',
          text: 'Sustituye <code>ID</code> por el identificador completo de la lista, incluido el prefijo. Ejecuta el comando desde la carpeta original.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'opencode --session ID',
        },
        {
          type: 'paragraph',
          text: 'Si aparece un chat vacío, comprueba los datos antes de enviar un mensaje. La <a href="https://github.com/anomalyco/opencode/blob/dev/packages/cli/src/commands/commands.ts" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">definición del comando en OpenCode 2</a> permite crear una sesión con un ID nuevo. Revisa el identificador y el servidor.',
        },
      ],
    },
    {
      id: 'el-problema',
      title: 'Por qué puede faltar una sesión de OpenCode',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Otra carpeta.</strong> En OpenCode 2, amplía la lista con Ctrl+A dentro de <code>/sessions</code>. Usa <code>git worktree list</code> para localizar las demás copias del mismo repositorio.',
            '<strong>Otro entorno.</strong> <a href="/es/guias/opencode-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a> y <a href="/es/guias/opencode-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux o WSL</a> pueden tener directorios de datos independientes. Vuelve a la consola que inició la sesión.',
            '<strong>Otro servidor.</strong> OpenCode 2 suele conectarse a un servicio en segundo plano. Si elegiste un servidor, comprueba la conexión original. Consulta las opciones de servidor con <code>opencode session --help</code>.',
            '<strong>Ejecución desde un script.</strong> Una sesión creada con <code>opencode run --archived</code> puede faltar en la bandeja de entrada. En nuestra prueba con 2.7.0 la CLI sí mostró una conversación principal marcada como archivada.',
            '<strong>Sesión secundaria.</strong> Busca el hilo principal que encargó el trabajo al <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">subagente</a>.',
          ],
        },
      ],
    },
    {
      id: 'historial-buscable-codeagentswarm',
      title: 'Por qué una sesión aparece en la CLI y falta en CodeAgentSwarm 2.6.0',
      content: [
        {
          type: 'paragraph',
          text: '<strong>Para consultar el historial de OpenCode 2 con esta versión de CodeAgentSwarm, usa la lista del propio OpenCode.</strong> El lector local de CodeAgentSwarm 2.6.0 consulta las tablas antiguas. La CLI puede encontrar una conversación nueva que ese lector no ve.',
        },
        {
          type: 'paragraph',
          text: 'Probamos el lector de la versión 2.6.0 con tres bases SQLite temporales. Guardamos una consulta ficticia sobre impuestos en las tablas de la versión 1 y otra sobre envíos en las de la versión 2. Comprobamos el ID, la carpeta y el primer mensaje de cada resultado.',
        },
        {
          type: 'table',
          headers: ['Datos de prueba', 'Qué devolvió el lector de 2.6.0'],
          rows: [
            ['Solo OpenCode 1', 'Conversación sobre impuestos'],
            ['Solo OpenCode 2', 'Ninguna conversación'],
            ['Ambos grupos de tablas', 'Solo la de impuestos'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Esta prueba mide el lector con datos sintéticos. No reproduce una migración completa. Antes de cambiar de versión, conserva una copia y revisa la <a href="https://opencode.ai/docs/migrate-v1/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de migración de OpenCode</a>. Mantén intacta la base de datos mientras compruebas la lista de sesiones.',
        },
      ],
    },
    {
      id: 'como-abrir-historial',
      title: 'Cómo buscar en un historial local compatible',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'busqueda-por-contenido',
          text: 'Busca el título y abre la transcripción',
        },
        {
          type: 'paragraph',
          text: 'Abre Conversation History en la barra superior. En la versión 2.6.0 se buscan títulos de OpenCode 1. Si el nombre del archivo solo aparece en los mensajes, localiza primero el título y abre la vista previa. El <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo interactivo de búsqueda</a> incluye un chat de OpenCode 1 con <code>shipping.cjs</code> en el título de un tutorial.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'filtra-por-proyecto',
          text: 'Comprueba el proyecto',
        },
        {
          type: 'paragraph',
          text: 'Limita los resultados al proyecto donde está el código. Comprueba si la sesión corresponde al repositorio, a otro árbol de trabajo o a la documentación.',
        },
        {
          type: 'image',
          alt: 'Lista de conversaciones de ejemplo con sus proyectos y agentes',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Comprueba el proyecto y el mensaje que coincide.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'entre-agentes',
          text: 'Quita el filtro de agente para encontrar la prueba',
        },
        {
          type: 'paragraph',
          text: 'Si Codex escribió la prueba y OpenCode documentó el comportamiento, el nombre del archivo puede aparecer en un mensaje de Codex y en un título de OpenCode 1.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'retoma-cualquier-terminal',
          text: 'Revisa el resultado anterior',
        },
        {
          type: 'paragraph',
          text: 'Lee el último comando y su salida. Puede que una propuesta de la conversación aún no se haya aplicado a los archivos.',
        },
      ],
    },
    {
      id: 'retomar-conversacion-opencode',
      title: 'Cómo retomar una sesión sin mezclar carpetas',
      content: [
        {
          type: 'paragraph',
          text: 'Si el historial de escritorio muestra la conversación correcta, elige el modo de apertura disponible. Para una sesión de OpenCode 2 en CodeAgentSwarm 2.6.0, usa <code>opencode --session ID</code> en el terminal correspondiente.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'por-que-importa',
          text: 'Comprueba la rama antes de editar',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git status --short --branch
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'Si el repositorio tiene <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">dos carpetas de trabajo activas</a>, compara las rutas con la sesión guardada. Retomar el hilo no restaura el estado anterior de Git.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'nativo-vs-codeagentswarm',
          text: 'Exporta una conversación para revisarla',
        },
        {
          type: 'paragraph',
          text: 'Para exportar en OpenCode 2, sustituye <code>ID</code> en <code>opencode session export ID --sanitize</code>. En la prueba con una sesión ficticia sin mensajes en 2.7.0 se ocultaron el título y la carpeta. Se conservaron los identificadores de sesión y proyecto. Revisa cada campo y los mensajes reales antes de compartir nada.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo retomo la última sesión de OpenCode?',
      answer: 'Usa opencode --continue u opencode -c. Si has trabajado en varios proyectos, elige antes el ID correcto con opencode session list.',
    },
    {
      question: '¿Dónde busca CodeAgentSwarm la base de datos de OpenCode?',
      answer: 'El lector local de la versión 2.6.0 busca bajo XDG_DATA_HOME o, por defecto, en ~/.local/share/opencode/opencode.db. Un servidor remoto puede guardar sus datos en otro lugar. Consulta las sesiones desde la CLI.',
    },
    {
      question: '¿Usan OpenCode 1 y 2 el mismo comando?',
      answer: 'Sí. Ejecuta opencode --version en el terminal que inició la tarea. El resultado indica qué versión encuentra esa consola.',
    },
  ],
}

export default guide
