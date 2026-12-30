import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'guia-completa-historial-claude-code',
    locale: 'es',
    title: 'Cómo ver y retomar sesiones del historial de Claude Code',
    metaTitle: 'Historial de Claude Code y cómo desarchivar sesiones',
    metaDescription: 'Encuentra sesiones archivadas de Claude Code en terminal, Desktop y web. Comprueba otras carpetas, busca en los JSONL y revisa la limpieza de los 30 días.',
    intro: `Ejecuta <code>claude --resume</code> o escribe <code>/resume</code> dentro de Claude Code. Si falta una conversación, amplía la búsqueda a todos los proyectos con Ctrl+A. Si el selector muestra los controles de archivo, pulsa Ctrl+S para ver las archivadas y Ctrl+E sobre la fila archivada para recuperarla.

<a href="#sesiones-archivadas" class="text-neon-cyan hover:text-neon-purple transition-colors">Ver sesiones archivadas</a> · <a href="#el-problema" class="text-neon-cyan hover:text-neon-purple transition-colors">Buscar por archivo</a> · <a href="#historial-borrado-30-dias" class="text-neon-cyan hover:text-neon-purple transition-colors">Comprobar el plazo de conservación</a>`,
    ctaText: 'Si recuerdas un error y tienes varios agentes abiertos, compara los mensajes que coinciden en Conversation History de CodeAgentSwarm.',
    ctaAgent: 'claude-code',
    highlightedWords: ['historial', 'Claude Code', 'conversaciones'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-30',
    alternateSlug: 'claude-code-history-complete-guide',
    relatedSlug: 'historial-claude-code',
  },
  sections: [
    {
      id: 'ver-todas-las-sesiones',
      title: 'Cómo ver sesiones de Claude Code de otros proyectos',
      content: [
        {
          type: 'paragraph',
          text: 'Abre el <a href="https://code.claude.com/docs/en/sessions#use-the-session-picker" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">selector de sesiones</a> en la carpeta donde hiciste la primera consulta. Filtra por título o por unas palabras. Si la lista está vacía, puede que estés en otra copia del repositorio.',
        },
        {
          type: 'table',
          headers: ['Qué buscas', 'En el terminal'],
          rows: [
            ['Sesiones guardadas en esta carpeta', '<code>claude --resume</code>'],
            ['Otros árboles de trabajo del repositorio', 'Ctrl+W si aparece'],
            ['Todos los proyectos del equipo', 'Ctrl+A'],
            ['Activar o quitar el filtro de la rama actual', 'Ctrl+B'],
            ['Leer antes de retomar', 'Espacio sobre un resultado'],
            ['Sesiones activas en segundo plano', '<code>claude agents</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Para saltarte el selector, usa <code>claude -c</code> con la última conversación disponible en esta carpeta o <code>claude --resume ID</code> si conoces su identificador. Una ejecución guardada de <code>claude -p</code>, del SDK de agentes o que comenzó con <code>/loop</code> puede abrirse por ID aunque no salga en la lista.',
        },
        {
          type: 'paragraph',
          text: '¿Dudas si el mensaje era de Claude Code o de Codex? <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Busca un archivo entre cinco conversaciones de ejemplo</a> antes de revisar los proyectos uno a uno.',
        },
      ],
    },
    {
      id: 'sesiones-archivadas',
      title: '¿Dónde están los chats archivados de Claude Code?',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza en la interfaz donde archivaste la sesión. Cada una tiene su propia forma de mostrar las conversaciones ocultas.',
        },
        {
          type: 'list',
          items: [
            '<strong>Terminal.</strong> En <code>claude --resume</code>, busca los <a href="https://code.claude.com/docs/en/sessions#archive-a-session" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">controles de archivo</a>. Si aparecen, pulsa Ctrl+S, selecciona la sesión archivada y pulsa Ctrl+E. Comprueba la fila antes. Esa misma tecla archiva una conversación activa.',
            '<strong>Claude Desktop.</strong> En la <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">pestaña Code</a>, selecciona <strong>Group and sort</strong>, <strong>View all</strong> y <strong>Archived</strong>. Abre la sesión y elige <strong>Unarchive</strong>. En otras versiones, busca <strong>Archived</strong> en <strong>Active</strong> o en el filtro de estado.',
            '<strong>Web.</strong> Entra en el espacio de trabajo original, abre las <a href="https://claude.ai/code/sessions?surface=archived" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones archivadas de Code</a> y elige <strong>Unarchive</strong> en el menú de la conversación.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si el terminal no muestra los atajos, omite ese paso. Revisa el perfil original y la transcripción guardada. Al archivar se oculta la conversación y sigue aplicándose el plazo de conservación del terminal.',
        },
      ],
    },
    {
      id: 'donde-se-guarda',
      title: 'Dónde guarda Claude Code el historial local',
      content: [
        {
          type: 'paragraph',
          text: 'La ruta predeterminada es <code>~/.claude/projects/&lt;proyecto&gt;/&lt;id-de-sesión&gt;.jsonl</code>. Claude genera el nombre del proyecto a partir de la ruta de trabajo. En <a href="/es/guias/claude-code-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>, revisa <code>$HOME\\.claude\\projects</code> en PowerShell. El directorio personal de WSL puede contener otro historial.',
        },
        {
          type: 'paragraph',
          text: 'Si usas <a href="/es/guias/varias-cuentas-claude-code-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">perfiles separados</a>, revisa <code>CLAUDE_CONFIG_DIR</code> en la consola original. Su subcarpeta <code>projects</code> sustituye a la predeterminada. El archivo <code>history.jsonl</code> de la raíz del perfil permite recuperar instrucciones con Ctrl+R. No reconstruye las respuestas.',
        },
      ],
    },
    {
      id: 'el-problema',
      title: 'Cómo buscar un archivo sin imprimir los mensajes',
      content: [
        {
          type: 'paragraph',
          text: 'Si recuerdas <code>shipping.cjs</code> pero el título no te ayuda, estas consultas de solo lectura muestran las rutas que coinciden. Cambia el ejemplo por un texto literal de tu conversación. El primer bloque usa ripgrep en macOS, Linux o WSL.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `root="\${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects"
rg --files-with-matches --fixed-strings --max-depth 2 \\
  --glob '*.jsonl' --glob '!*.orphaned-*.jsonl' -- 'shipping.cjs' "$root"`,
        },
        {
          type: 'paragraph',
          text: 'En PowerShell para Windows puedes usar la búsqueda integrada.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$root = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME '.claude' }
Get-ChildItem -Path (Join-Path $root 'projects\\*\\*.jsonl') -File |
  Where-Object { $_.Name -notlike '*.orphaned-*.jsonl' } |
  Select-String -List -SimpleMatch -CaseSensitive -Pattern 'shipping.cjs' |
  Select-Object -ExpandProperty Path`,
        },
        {
          type: 'paragraph',
          text: 'Estos ejemplos se limitan al nivel de las transcripciones principales y omiten los registros anidados de agentes. La coincidencia puede proceder de la salida de una herramienta o de un cambio pegado en el chat. Revisa el resultado en privado. Las rutas también pueden ser confidenciales.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'por-que-importa',
          text: 'Qué hacer si el ID devuelve «No conversation found»',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta <code>claude --resume ID</code> en la carpeta original y sustituye ID por el nombre del archivo sin <code>.jsonl</code>. Dos copias del mismo identificador en otros proyectos pueden provocar una ambigüedad. Si sabes qué archivo usar, pasa la ruta absoluta entre comillas a <code>claude --resume</code> como explica la <a href="https://code.claude.com/docs/en/sessions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Anthropic</a>.',
        },
      ],
    },
    {
      id: 'historial-borrado-30-dias',
      title: '¿Se borra el historial a los 30 días?',
      content: [
        {
          type: 'paragraph',
          text: 'La limpieza del terminal puede eliminar las transcripciones de más de 30 días, incluidas las archivadas. Claude Desktop suele conservar sin límite de edad las sesiones iniciadas o retomadas por última vez en su pestaña Code. La configuración de Desktop y las políticas de la organización pueden cambiarlo. Consulta las <a href="https://code.claude.com/docs/en/claude-directory#application-data" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">reglas de conservación</a> de tu entorno.',
        },
        {
          type: 'paragraph',
          text: 'Si tu política permite 90 días, incorpora este ajuste al <code>settings.json</code> de tu perfil. Conserva las demás claves. El valor cero no es válido. Ampliar el plazo solo afecta a las próximas limpiezas.',
        },
        {
          type: 'code',
          language: 'json',
          code: `{
  "cleanupPeriodDays": 90
}`,
        },
      ],
    },
    {
      id: 'backup-and-restore',
      title: 'Cómo guardar una sesión antes de cambiar de equipo',
      content: [
        {
          type: 'list',
          items: [
            'Si quieres una copia para leer, usa <code>/export</code> dentro de la sesión y guárdala en privado. Para retomar el hilo necesitas los datos de sesión originales.',
            'Cierra las sesiones y guarda la carpeta <code>projects</code> del perfil con sus subdirectorios en un lugar protegido. Puede contener código y resultados de herramientas.',
            'Guarda los archivos actuales antes de restaurar los que falten en sus rutas originales. Evita sobrescribir sesiones más recientes. Comprueba el proyecto y ejecuta <code>claude --resume</code>. Si faltan la transcripción y la copia, cambiar el plazo no recupera un chat borrado.',
          ],
        },
      ],
    },
    {
      id: 'historial-completo-codeagentswarm',
      title: 'Si recuerdas el fallo y dudas de qué agente usaste',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba el <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo interactivo de historial</a>. Tres conversaciones mencionan el mismo archivo. Solo una contiene la prueba que falla.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'buscar-cualquier-conversacion',
          text: 'Empieza por un error concreto',
        },
        {
          type: 'paragraph',
          text: 'Abre Conversation History en CodeAgentSwarm y busca el archivo o el error en los mensajes locales disponibles.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'historial-visual-por-proyecto',
          text: 'Comprueba el proyecto',
        },
        {
          type: 'image',
          alt: 'Historial filtrado por proyecto en una lista de sesiones de ejemplo',
          src: '/images/guides/history-filter-current.webp',
          caption: 'Elige un proyecto para descartar coincidencias ajenas.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'busqueda-cross-proyecto',
          text: 'Busca en otro proyecto o agente',
        },
        {
          type: 'paragraph',
          text: 'Si no aparece nada, quita el filtro de proyecto. Puede que reprodujeras el fallo en otro repositorio. Si falta una sesión, revisa el historial de <a href="/es/guias/historial-conversaciones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a> o <a href="/es/guias/historial-conversaciones-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'retomar-un-clic',
          text: 'Lee el último mensaje antes de abrir la sesión',
        },
        {
          type: 'paragraph',
          text: 'Comprueba si el agente llegó a ejecutar la prueba. Elige la opción CLI o Chat disponible si necesitas seguir trabajando.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'modo-retomar',
          text: 'Revisa la carpeta activa',
        },
        {
          type: 'paragraph',
          text: 'Si ya no existe el árbol de trabajo original, Claude Code puede retomar la sesión en la carpeta actual. Ejecuta <code>git status --short --branch</code> antes de pedir cambios, sobre todo con <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones en paralelo</a>.',
        },
      ],
    },
    {
      id: 'consejos',
      title: 'Cómo dar a la próxima sesión un nombre fácil de buscar',
      content: [
        {
          type: 'paragraph',
          text: 'Dentro de Claude Code, usa <code>/rename shipping-threshold</code>. Vuelve al repositorio y ejecuta <code>claude --resume shipping-threshold</code>. Para explorar otra solución con un identificador distinto añade <code>--fork-session</code>. Ambas sesiones seguirán compartiendo la carpeta de trabajo.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué diferencia hay entre /resume y claude -c?',
      answer: 'Usa /resume dentro de Claude Code para elegir una sesión. Desde el terminal, claude -c continúa la última conversación disponible en la carpeta actual.',
    },
    {
      question: '¿Por qué hay instrucciones en history.jsonl y no aparece la sesión?',
      answer: 'El registro de instrucciones y las transcripciones son independientes. Revisa la carpeta projects del perfil original. Si se desactivó el guardado de transcripciones, la instrucción por sí sola no recupera las respuestas.',
    },
    {
      question: '¿Se puede retomar una sesión de Claude Code por ID desde otra carpeta?',
      answer: 'Sí, si Claude Code puede localizar la transcripción guardada sin ambigüedad. Primero busca en el proyecto actual y sus árboles de trabajo. Si hay copias en otros proyectos, vuelve al original o usa la ruta absoluta de la transcripción.',
    },
    {
      question: '¿Una sesión archivada del terminal se guarda para siempre?',
      answer: 'No. Archivar oculta la sesión en la lista habitual. La limpieza del terminal puede eliminarla. Guarda una copia protegida de las transcripciones que debas conservar.',
    },
  ],
}

export default guide
