import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'como-usar-codex-cli',
    locale: 'es',
    title: 'Cómo instalar y usar Codex CLI en Windows, Mac y Linux',
    metaTitle: 'Cómo instalar Codex CLI en Windows, Mac y Linux (2026)',
    metaDescription: 'Instala Codex CLI con el comando de tu sistema, inicia sesión con ChatGPT y haz tu primera tarea. Comandos del día a día, actualizaciones y errores comunes.',
    intro: `Codex CLI es el agente de programación de OpenAI para el terminal. Lee tu proyecto, edita ficheros y ejecuta comandos en tu propio ordenador. En macOS y Linux se instala con "curl -fsSL https://chatgpt.com/codex/install.sh | sh". Windows tiene su propio comando de PowerShell. Después escribes "codex" dentro de la carpeta de un proyecto e inicias sesión con ChatGPT.

Esta guía tiene el comando de instalación de cada sistema, la primera sesión paso a paso y una forma de escribir peticiones que Codex pueda terminar. También explica los permisos, los comandos que usarás a diario, las actualizaciones y los problemas que aparecen después de instalar.

Windows, Mac y Linux tienen además su propia guía, con los detalles de cada sistema. Los enlaces están junto a los comandos.`,
    ctaText: 'CodeAgentSwarm ejecuta tu Codex CLI en Windows, macOS y Linux. Descárgalo gratis y ve todas tus sesiones de Codex en una sola ventana, con su estado, notificaciones e historial buscable.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI'],
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'how-to-use-codex-cli',
    relatedSlug: 'interfaz-grafica-codex',
  },
  sections: [
    {
      id: 'instalar',
      title: 'Respuesta rápida: instala Codex CLI',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: ejecuta el comando de tu sistema, abre una ventana nueva del terminal y escribe <code>codex</code> dentro de la carpeta de un proyecto. No necesitas Node.js.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# macOS, Linux y WSL
curl -fsSL https://chatgpt.com/codex/install.sh | sh`,
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Windows, desde una ventana nueva de PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"`,
        },
        {
          type: 'paragraph',
          text: 'También puedes usar un gestor de paquetes. Todos instalan el mismo programa, así que elige un método y quédate con él.',
        },
        {
          type: 'table',
          headers: ['Sistema', 'Gestor de paquetes', 'Guía de ese sistema'],
          rows: [
            ['Windows', '<code>winget install OpenAI.Codex</code>', '<a href="/es/guias/codex-cli-en-windows" class="' + link + '">Codex CLI en Windows y WSL</a>'],
            ['macOS', '<code>brew install --cask codex</code>', '<a href="/es/guias/codex-cli-en-mac" class="' + link + '">Codex CLI en Mac</a>'],
            ['Linux', '<code>npm install -g @openai/codex</code>', '<a href="/es/guias/codex-cli-en-linux" class="' + link + '">Codex CLI en Linux</a>'],
          ],
          caption: 'El comando de npm funciona en los tres sistemas si ya tienes Node.js.',
        },
        {
          type: 'paragraph',
          text: 'Los dos scripts, npm y Homebrew salen de la <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página de Codex CLI de OpenAI</a>, comprobada el 29 de diciembre de 2026. Esa página no menciona winget, pero el paquete <code>OpenAI.Codex</code> sale del propio proceso de publicación de OpenAI y ese día tenía la última versión (0.180.0).',
        },
      ],
    },
    {
      id: 'iniciar-sesion',
      title: 'Inicia sesión con ChatGPT o con una API key',
      content: [
        {
          type: 'paragraph',
          text: 'La primera vez que ejecutas <code>codex</code>, elige <strong>Sign in with ChatGPT</strong> y termina en el navegador. Lo que uses cuenta para tu plan de ChatGPT. La <a href="/es/guias/planes-y-precios-de-codex" class="' + link + '">guía de precios de Codex</a> compara los planes y sus límites.',
        },
        {
          type: 'table',
          headers: ['Comando', 'Qué hace'],
          rows: [
            ['<code>codex login</code>', 'Abre el navegador para iniciar sesión'],
            ['<code>codex login --device-auth</code>', 'Te da un enlace y un código, para servidores y SSH. Está en beta y antes tienes que activarlo en los ajustes de seguridad de ChatGPT'],
            ['<code>codex login status</code>', 'Te dice si has iniciado sesión'],
            ['<code>codex logout</code>', 'Cierra la sesión'],
          ],
          caption: 'Comandos de inicio de sesión en Codex CLI.',
        },
        {
          type: 'paragraph',
          text: 'Con una API key de OpenAI pagas por lo que usas. Guarda la clave en la variable <code>OPENAI_API_KEY</code> y pásasela a Codex así en macOS o Linux. La clave no aparece en el comando:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printenv OPENAI_API_KEY | codex login --with-api-key',
        },
        {
          type: 'paragraph',
          text: 'La <a href="https://learn.chatgpt.com/docs/auth" target="_blank" rel="noopener noreferrer" class="' + link + '">página de autenticación de OpenAI</a> explica los workspaces de empresa y los tokens de acceso.',
        },
      ],
    },
    {
      id: 'primera-sesion',
      title: 'Tu primera sesión, paso a paso',
      content: [
        {
          type: 'paragraph',
          text: 'Abre Codex en un proyecto que use Git. En una carpeta con Git, Codex propone permisos para editar los ficheros que hay en ella. En una carpeta sin Git, propone solo leer. Haz un commit de tu trabajo antes de empezar, para poder ver y deshacer cada cambio.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `cd mi-proyecto
git status
codex`,
        },
        {
          type: 'list',
          items: [
            'Empieza con una pregunta que no cambie nada, como <code>Explícame este proyecto</code>. Verás qué ficheros abre Codex y qué comandos ejecuta.',
            'Escribe <code>/init</code>. Codex prepara un borrador de <code>AGENTS.md</code>, el fichero con las instrucciones de este proyecto: cómo se compila, cómo se prueba y qué hay que evitar. Corrige el borrador, porque Codex lee ese fichero en todas las sesiones.',
            'Pide un cambio pequeño. Después escribe <code>/diff</code> para ver exactamente qué ha editado.',
            'Escribe <code>/exit</code> para salir. El chat queda guardado, y <code>codex resume</code> vuelve a abrirlo.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'escribir-una-peticion',
          text: 'Escribe una petición que Codex pueda terminar',
        },
        {
          type: 'paragraph',
          text: 'OpenAI <a href="https://learn.chatgpt.com/guides/best-practices" target="_blank" rel="noopener noreferrer" class="' + link + '">recomienda cuatro partes</a>: el objetivo, el contexto, las restricciones y qué tiene que cumplirse cuando el trabajo esté hecho. Por ejemplo:',
        },
        {
          type: 'code',
          language: 'text',
          code: `Añade un enlace "He olvidado mi contraseña" a la página de login.
Contexto: la página es @src/pages/login.tsx y los correos están en @src/lib/mail.ts
Restricciones: sin dependencias nuevas
Terminado cuando: npm test pasa y hay un test del enlace nuevo`,
        },
        {
          type: 'paragraph',
          text: 'Escribe <code>@</code> para buscar un fichero y añadir su ruta. Si la tarea es grande o cuesta describirla, empieza con <code>/plan</code>. Codex estudia el código, te hace preguntas y propone los pasos antes de editar nada.',
        },
      ],
    },
    {
      id: 'permisos',
      title: 'Qué puede hacer Codex sin preguntarte',
      content: [
        {
          type: 'paragraph',
          text: 'Con los permisos habituales, Codex puede leer ficheros, editar la carpeta de tu proyecto y ejecutar comandos en ella. Necesita aprobación para editar algo fuera de esa carpeta o para usar internet.',
        },
        {
          type: 'paragraph',
          text: 'Quién da esa aprobación cambió el 23 de diciembre de 2026. Desde la versión 0.180.0, un revisor con IA contesta esas peticiones por defecto cuando usas estos permisos con el servicio de OpenAI. Para contestarlas tú, añade esta línea al principio de <code>~/.codex/config.toml</code>:',
        },
        {
          type: 'code',
          language: 'toml',
          code: 'approvals_reviewer = "user"',
        },
        {
          type: 'paragraph',
          text: 'Escribe <code>/permissions</code> para cambiar lo que Codex puede hacer durante una sesión. Read Only es buena opción mientras solo quieras hacer preguntas. La <a href="/es/guias/modo-yolo-codex" class="' + link + '">guía del modo automático de Codex</a> explica todos los modos y los riesgos de <code>--yolo</code>.',
        },
      ],
    },
    {
      id: 'comandos',
      title: 'Comandos de Codex CLI que conviene conocer',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'comandos-de-terminal',
          text: 'Comandos para tu terminal',
        },
        {
          type: 'table',
          headers: ['Comando', 'Qué hace'],
          rows: [
            ['<code>codex "explica este error"</code>', 'Abre una sesión con un primer mensaje'],
            ['<code>codex resume</code>', 'Lista tus chats guardados. Añade <code>--last</code> para continuar el más reciente de esta carpeta'],
            ['<code>codex fork</code>', 'Copia un chat guardado en uno nuevo, para probar otra cosa'],
            ['<code>codex exec "pasa los tests"</code>', 'Hace una sola tarea sin abrir la interfaz, para scripts y CI'],
            ['<code>codex review --uncommitted</code>', 'Revisa los cambios que todavía no tienen commit'],
            ['<code>codex mcp</code>', 'Gestiona las herramientas externas que conectas por MCP'],
            ['<code>codex doctor</code>', 'Comprueba la instalación, la configuración, el inicio de sesión y Git'],
          ],
          caption: 'Comandos que ejecutas antes o después de una sesión.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'comandos-de-sesion',
          text: 'Comandos dentro de una sesión',
        },
        {
          type: 'table',
          headers: ['Comando', 'Qué hace'],
          rows: [
            ['<code>/model</code>', 'Cambia el modelo y cuánto razona'],
            ['<code>/permissions</code>', 'Cambia lo que Codex puede hacer sin aprobación'],
            ['<code>/plan</code>', 'Prepara un plan antes de editar'],
            ['<code>/diff</code>', 'Enseña los cambios de tus ficheros, también los ficheros nuevos'],
            ['<code>/review</code>', 'Busca problemas en tus cambios'],
            ['<code>/status</code>', 'Enseña el modelo, los permisos y el contexto que te queda'],
            ['<code>/usage</code>', 'Enseña cuántos tokens ha usado tu cuenta de ChatGPT'],
            ['<code>/compact</code>', 'Resume un chat largo para liberar contexto'],
            ['<code>/new</code>', 'Empieza un chat nuevo sin salir de Codex'],
          ],
          caption: 'Comandos con barra, de la referencia de OpenAI. Comprobados el 29 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'También puedes escribir mientras Codex trabaja. Intro manda una corrección a la tarea en curso, y Tab guarda el mensaje para la siguiente. Con la caja vacía, pulsa Esc dos veces para editar tu mensaje anterior. Una línea que empieza por <code>!</code> ejecuta un comando tuyo. La <a href="https://learn.chatgpt.com/docs/developer-commands?surface=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">referencia completa de comandos</a> tiene el resto.',
        },
      ],
    },
    {
      id: 'actualizar',
      title: 'Actualizar Codex CLI',
      content: [
        {
          type: 'table',
          headers: ['Cómo lo instalaste', 'Cómo actualizarlo'],
          rows: [
            ['Script en macOS, Linux o WSL', '<code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code>'],
            ['Script en Windows', '<code>powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"</code>'],
            ['winget', '<code>winget upgrade OpenAI.Codex</code>'],
            ['Homebrew', '<code>brew upgrade --cask codex</code>'],
            ['npm', '<code>npm install -g @openai/codex@latest</code>'],
          ],
          caption: 'Actualiza Codex con el mismo método con el que lo instalaste.',
        },
        {
          type: 'paragraph',
          text: 'También existe <code>codex update</code>, que elige el método por ti si instalaste Codex con el script, con npm o con Homebrew. No sirve para winget. Para ver la versión que tienes, ejecuta <code>codex --version</code>.',
        },
      ],
    },
    {
      id: 'problemas-comunes',
      title: 'Problemas habituales después de instalar',
      content: [
        {
          type: 'list',
          items: [
            '<strong>"command not found" o "codex no se reconoce":</strong> abre una ventana nueva del terminal. Si el mensaje sigue, la carpeta de instalación no está en tu PATH. Las guías de <a href="/es/guias/codex-cli-en-windows" class="' + link + '">Windows</a>, <a href="/es/guias/codex-cli-en-mac" class="' + link + '">Mac</a> y <a href="/es/guias/codex-cli-en-linux" class="' + link + '">Linux</a> explican cómo arreglarlo.',
            '<strong>Se abre siempre una versión antigua:</strong> puede que tengas dos copias, por ejemplo una de npm y otra del script. <code>which -a codex</code> las lista en macOS y Linux, y <code>where.exe codex</code> lo hace en Windows. Quita una.',
            '<strong>El navegador no vuelve al terminal:</strong> pasa por SSH y a veces en WSL. Usa <code>codex login --device-auth</code>.',
            '<strong>Codex no se abre después de una actualización:</strong> busca <code>approval_policy = "untrusted"</code> en <code>~/.codex/config.toml</code> y borra esa línea. OpenAI retiró ese ajuste, y puede impedir que Codex arranque.',
            '<strong>Cualquier otra cosa:</strong> ejecuta <code>codex doctor</code>. Su informe te dice qué parte está fallando.',
          ],
        },
      ],
    },
    {
      id: 'varias-sesiones',
      title: 'Usa varias sesiones de Codex a la vez',
      content: [
        {
          type: 'paragraph',
          text: 'Cada terminal en el que abres <code>codex</code> es una sesión propia, así que una puede arreglar un error mientras otra escribe tests. Si dos trabajan en el mismo proyecto, abre cada una con <code>codex --worktree</code>. Codex le da entonces una copia aparte de los ficheros.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="' + link + '">CodeAgentSwarm</a> es una app de escritorio para Windows, macOS y Linux que abre tu Codex CLI en todas las sesiones que necesites, en una sola ventana. Ves cuál está trabajando, cuál ha terminado y cuál necesita una respuesta. Claude Code y otros agentes pueden trabajar junto a Codex en la misma ventana.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="' + link + '">ejecutar varias sesiones de Codex</a>, <a href="/es/guias/historial-conversaciones-codex" class="' + link + '">encontrar y retomar chats antiguos</a> o <a href="/es/guias/tareas-programadas-codex" class="' + link + '">programar tareas de Codex</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo Codex CLI?',
      answer: 'En macOS y Linux, ejecuta "curl -fsSL https://chatgpt.com/codex/install.sh | sh". En Windows, abre PowerShell y ejecuta "winget install OpenAI.Codex" o el script de PowerShell de OpenAI. Después abre un terminal nuevo, escribe "codex" en la carpeta de tu proyecto e inicia sesión con ChatGPT.',
    },
    {
      question: '¿Cómo abro Codex en la terminal?',
      answer: 'Ve a la carpeta de tu proyecto con cd y escribe "codex". Puedes añadir el primer mensaje en la misma línea, como en codex "explícame este proyecto". Para hacer una sola tarea sin abrir la interfaz, usa "codex exec".',
    },
    {
      question: '¿Necesito Node.js para instalar Codex CLI?',
      answer: 'No. Node.js solo hace falta para instalarlo con npm. Los scripts de OpenAI, winget y Homebrew instalan un programa que funciona sin él.',
    },
    {
      question: '¿Puedo instalar Codex con winget, apt o snap?',
      answer: 'Con winget, sí: ejecuta "winget install OpenAI.Codex". OpenAI no ofrece un paquete de apt ni de snap en su página. El snap codex que puede sugerirte Ubuntu lo publica otra cuenta, y su versión estable era de marzo de 2026 cuando lo comprobamos. En Linux, usa el script de OpenAI.',
    },
    {
      question: '¿Puedo usar Codex CLI con una API key?',
      answer: 'Sí. Guarda la clave en la variable OPENAI_API_KEY y ejecuta "printenv OPENAI_API_KEY | codex login --with-api-key" en macOS o Linux. Entonces pagas a OpenAI por lo que usas, aparte de un plan de ChatGPT.',
    },
    {
      question: '¿Cómo actualizo Codex CLI?',
      answer: 'Ejecuta "codex update" si lo instalaste con el script de OpenAI, con npm o con Homebrew. Con winget, ejecuta "winget upgrade OpenAI.Codex". "codex --version" muestra la versión que tienes.',
    },
    {
      question: '¿Cómo continúo una sesión anterior de Codex?',
      answer: 'Ejecuta "codex resume" y elige un chat, o "codex resume --last" para el más reciente de esa carpeta. Añade --all para buscar chats en todas las carpetas.',
    },
    {
      question: '¿Puedo tener varias sesiones de Codex a la vez?',
      answer: 'Sí. Cada terminal con Codex es una sesión aparte. CodeAgentSwarm las muestra en una sola ventana en Windows, macOS y Linux, con el estado de cada sesión, notificaciones e historial buscable.',
    },
  ],
}

export default guide
