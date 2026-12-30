import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-en-mac',
    locale: 'es',
    title: 'Cómo instalar Antigravity CLI (agy) en Mac',
    metaTitle: 'Instalar Antigravity CLI (agy) en Mac: script o Homebrew',
    metaDescription: 'Instala Antigravity CLI (agy) en un Mac con el script de Google o con Homebrew. Inicia sesión, arregla "zsh: command not found: agy" y aprende a actualizarlo.',
    intro: `Antigravity CLI funciona de forma nativa en macOS, con Apple Silicon y con Intel. Abre Terminal, ejecuta "curl -fsSL https://antigravity.google/cli/install.sh | bash", escribe "agy" dentro de la carpeta de un proyecto e inicia sesión con tu cuenta de Google. Con Homebrew, "brew install --cask antigravity-cli" instala el mismo programa.

Esta guía te ayuda a elegir entre los dos. También explica el primer inicio de sesión, las actualizaciones, cómo desinstalar agy y los errores que aparecen en un Mac, como "zsh: command not found: agy".

Cuando agy esté funcionando, también te enseñamos a tener varias sesiones de Antigravity trabajando a la vez en un mismo Mac.`,
    ctaText: 'Abre Antigravity y Codex en la misma ventana en macOS. Sigue el estado de cada tarea, mira qué sesión necesita ayuda y comprueba los archivos que cambió cada agente.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Mac'],
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-on-mac',
    relatedSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Respuesta rápida: instala Antigravity CLI en Mac',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: ejecuta el script de Google en Terminal, abre una ventana nueva de Terminal y escribe <code>agy</code> en la carpeta de tu proyecto. No necesitas sudo, Node.js ni Python.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Script de instalación de Google
curl -fsSL https://antigravity.google/cli/install.sh | bash

# O Homebrew. Elige uno de los dos
brew install --cask antigravity-cli

# En una ventana nueva de Terminal: compruébalo y ábrelo en un proyecto
agy --version
cd ~/mi-proyecto
agy`,
        },
        {
          type: 'paragraph',
          text: 'El script está en la <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página de primeros pasos de Google</a> y el paquete de Homebrew, en su <a href="https://formulae.brew.sh/cask/antigravity-cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página del cask</a>. Comprobamos los dos el 29 de diciembre de 2026. Para los comandos de agy del día a día en cualquier sistema, lee <a href="/es/guias/como-usar-antigravity-cli" class="' + link + '">Cómo usar Antigravity CLI</a>.',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Requisitos',
      content: [
        {
          type: 'list',
          items: [
            'Un Mac con Apple Silicon o con Intel. Google publica una versión para cada uno, y los dos métodos eligen la correcta.',
            'macOS 12 o posterior si instalas con Homebrew. Google no da una versión mínima para el CLI. Su app de escritorio pide macOS 13.',
            'Una cuenta de Google. El plan gratuito y Google AI Plus tienen límites semanales. Pro de pago y Ultra tienen un límite de cinco horas y otro semanal. <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara los planes y precios</a>.',
            'Git es opcional, pero ten el proyecto en un repositorio. Así puedes revisar y deshacer cada cambio que haga el agente.',
          ],
        },
      ],
    },
    {
      id: 'metodos-de-instalacion',
      title: 'Script o Homebrew: cuál elegir',
      content: [
        {
          type: 'table',
          headers: ['', 'Script de instalación', 'Homebrew'],
          rows: [
            ['Instalar', '<code>curl -fsSL https://antigravity.google/cli/install.sh | bash</code>', '<code>brew install --cask antigravity-cli</code>'],
            ['Programa', '<code>~/.local/bin/agy</code>', '<code>/opt/homebrew/bin/agy</code> en Apple Silicon, <code>/usr/local/bin/agy</code> en Intel'],
            ['Actualizaciones', 'Automáticas, en segundo plano', 'Cuando ejecutas <code>brew upgrade --cask antigravity-cli</code>'],
            ['Desinstalar', 'Borras el programa', '<code>brew uninstall --cask antigravity-cli</code>'],
          ],
          caption: 'Las dos formas de instalar Antigravity CLI en macOS.',
        },
        {
          type: 'paragraph',
          text: 'Usa el script si quieres que agy se mantenga al día solo. Usa Homebrew si ya gestionas tus herramientas con él y quieres decidir cuándo llega cada actualización. El paquete de Homebrew desactiva las actualizaciones automáticas y te pide que uses <code>brew upgrade</code> en lugar de <code>agy update</code>.',
        },
        {
          type: 'paragraph',
          text: 'Comprueba el nombre del paquete antes de pulsar Intro. <code>brew install agy</code> falla, porque el paquete se llama <code>antigravity-cli</code>. Hay otros dos con nombres parecidos: <code>antigravity</code> es la app de escritorio y <code>antigravity-ide</code> es el editor de código.',
        },
      ],
    },
    {
      id: 'que-hace-el-instalador',
      title: 'Qué hace el script de instalación en tu Mac',
      content: [
        {
          type: 'paragraph',
          text: 'El script detecta tu procesador, descarga la versión que le corresponde, comprueba su suma SHA-512 y copia el programa en <code>~/.local/bin/agy</code>. También quita la marca de cuarentena con la que macOS bloquea los programas de desarrolladores no identificados. Por último, añade <code>~/.local/bin</code> a tu PATH. En nuestro Mac escribió esa línea en <code>~/.zshrc</code>, <code>~/.zprofile</code> y <code>~/.profile</code>, bajo el comentario "Added by Antigravity CLI installer".',
        },
        {
          type: 'paragraph',
          text: 'Si agy ya está instalado, el script se detiene con un aviso, porque el CLI se actualiza solo. Para reinstalarlo desde cero, borra antes el programa. Tus ajustes y tus conversaciones están en otra carpeta, así que los conservas.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `rm ~/.local/bin/agy
curl -fsSL https://antigravity.google/cli/install.sh | bash`,
        },
      ],
    },
    {
      id: 'primer-arranque-y-login',
      title: 'Primer arranque e inicio de sesión',
      content: [
        {
          type: 'list',
          items: [
            'Abre Terminal en la carpeta de tu proyecto y ejecuta <code>agy</code>. La primera vez te pide un esquema de colores, un modo de pantalla y si confías en esa carpeta.',
            'Elige <strong>Continue with Google</strong> y termina en el navegador. Si ya habías iniciado sesión en la app de escritorio de Antigravity, agy usa esa misma sesión.',
            'Para comprobar la cuenta, ejecuta <code>agy login --status</code>. Para cerrar sesión, <code>agy logout</code>. La documentación de Google dice que la sesión se guarda en el llavero de macOS.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Con tu cuenta personal de Google, ejecuta <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> en la misma ventana de Terminal después de iniciar sesión. Revisa la hora de renovación del grupo de tu modelo. Si ves dos porcentajes, <a href="/es/guias/planes-y-precios-de-antigravity#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">comprueba qué cuota se agotará antes</a> antes de empezar otra tarea.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'modo-de-pantalla',
          text: 'Qué modo de pantalla elegir',
        },
        {
          type: 'paragraph',
          text: 'Alt-Screen ocupa toda la ventana y tiene su propio desplazamiento. Google lo recomienda para terminales como iTerm2, Ghostty y WezTerm. Inline escribe la conversación como texto normal del terminal, así que puedes subir a leerla después, y va bien por SSH y con tmux. Puedes cambiarlo cuando quieras en <code>/config</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'api-key-de-gemini',
          text: 'Usar una API key de Gemini',
        },
        {
          type: 'paragraph',
          text: 'Para usar facturación por API, configura <code>"modelProvider": "gemini"</code> en <code>~/.gemini/antigravity-cli/settings.json</code>. Carga <code>GEMINI_API_KEY</code> desde tu gestor de secretos en esta terminal. El comando comprueba si tiene un valor sin mostrarlo. Para ver el consumo de la clave, consulta Google AI Studio.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'if [ -n "${GEMINI_API_KEY:-}" ]; then echo "Clave presente"; else echo "Falta la clave"; fi',
        },
      ],
    },
    {
      id: 'detalles-de-mac',
      title: 'Sandbox, atajos y ficheros en macOS',
      content: [
        {
          type: 'list',
          items: [
            'Consulta los <a href="/es/guias/modo-yolo-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">modos de permiso</a> antes de ejecutar comandos. El modo automático depende de la disponibilidad del aislamiento y del tipo de cuenta. Abre <code>/permissions</code> para comprobar las reglas.',
            '<strong>Atajos:</strong> donde la documentación de Google dice Alt, pulsa Option. Funciona sin cambiar los ajustes del terminal.',
            '<strong>Ficheros:</strong> los ajustes y las conversaciones están en <code>~/.gemini/antigravity-cli</code>, los servidores MCP en <code>~/.gemini/config/mcp_config.json</code> y tus instrucciones para todos los proyectos en <code>~/.gemini/GEMINI.md</code>.',
          ],
        },
      ],
    },
    {
      id: 'errores-comunes',
      title: 'Errores habituales en Mac y cómo arreglarlos',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'command-not-found',
          text: '"zsh: command not found: agy"',
        },
        {
          type: 'paragraph',
          text: 'Abre otra terminal y comprueba la ruta del comando y la ubicación habitual del script. Si has usado Homebrew, el programa puede aparecer en la primera línea aunque la segunda diga <code>Missing</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a agy || echo "No match"
test -x "$HOME/.local/bin/agy" && echo "Found" || echo "Missing"`,
        },
        {
          type: 'paragraph',
          text: 'Aplica el cambio de zsh que sigue solo si el script instaló el archivo (<code>Found</code>), zsh no encuentra el comando y aún no tienes esa línea en el perfil. Si aparece otra copia, puedes <a href="/es/guias/como-usar-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpretar los dos resultados</a> primero.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc`,
        },
        {
          type: 'paragraph',
          text: 'Deja <code>$HOME</code> en esa línea. La página de errores de Google escribe la ruta como <code>"~/.local/bin:$PATH"</code>, pero zsh no interpreta el símbolo <code>~</code> entre comillas. Lo probamos en macOS 27 y zsh seguía sin encontrar el programa. Si instalaste agy con Homebrew en Apple Silicon, la carpeta que tienes que comprobar es <code>/opt/homebrew/bin</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'llavero-bloqueado',
          text: '"secret keyring is locked"',
        },
        {
          type: 'paragraph',
          text: 'agy no puede leer tu sesión del llavero. Abre Acceso a Llaveros, busca Antigravity CLI, elige Obtener información y comprueba en Control de acceso que <code>agy</code> está en la lista de aplicaciones permitidas. Por SSH, desbloquea el llavero antes de abrir agy:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'security unlock-keychain ~/Library/Keychains/login.keychain-db',
        },
        {
          type: 'paragraph',
          text: 'Para iniciar sesión por SSH, ejecuta <code>agy login --no-browser</code>. Te da un enlace que abres en otro dispositivo y te pide que pegues el código.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'errores-de-instalacion',
          text: 'Errores al instalar o actualizar',
        },
        {
          type: 'list',
          items: [
            '<strong>«Another background updater process is already active» (update.lock).</strong> Comprueba si hay una actualización en curso. Deja que termine y vuelve a intentarlo una vez. Si el aviso continúa, revisa los permisos de escritura y los pasos de Google para un bloqueo antiguo.',
            '<strong>"Security Halt: The downloaded payload checksum does not match the manifest":</strong> el fichero que ha llegado es distinto del que publicó Google, así que no se ha instalado nada. Ejecuta el script otra vez. Si vuelve a pasar, prueba con otra red.',
            '<strong>"Write Error: Permission denied":</strong> tu usuario no puede escribir en <code>~/.local/bin</code>. Elige otra carpeta con <code>curl -fsSL https://antigravity.google/cli/install.sh | bash -s -- --dir ~/bin</code>.',
            '<strong>Sigue arrancando una versión antigua:</strong> puede que tengas una copia del script y otra de Homebrew. <code>which -a agy</code> las enseña. Desinstala una.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Google explica más casos en su <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">página de solución de errores del CLI</a>.',
        },
      ],
    },
    {
      id: 'actualizar-y-desinstalar',
      title: 'Actualizar o desinstalar Antigravity CLI',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'actualizar-agy',
          text: 'Actualizar agy',
        },
        {
          type: 'paragraph',
          text: 'Si usaste el script, el CLI se actualiza solo en segundo plano. Estos comandos lo actualizan ahora, enseñan la versión instalada y listan los cambios:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy update
agy --version
agy changelog`,
        },
        {
          type: 'paragraph',
          text: 'Con Homebrew, ejecuta <code>brew upgrade --cask antigravity-cli</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'desinstalar-agy',
          text: 'Desinstalar agy',
        },
        {
          type: 'paragraph',
          text: 'Google no documenta un comando para desinstalarlo. Cierra sesión y después quita el programa de la misma forma en que lo instalaste:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy logout

# Si usaste el script
rm ~/.local/bin/agy

# Si usaste Homebrew
brew uninstall --cask antigravity-cli`,
        },
        {
          type: 'paragraph',
          text: 'Tus ajustes y tus conversaciones se quedan en <code>~/.gemini/antigravity-cli</code>. Borra esa carpeta solo si ya no los necesitas, y deja el resto de <code>~/.gemini</code>, porque la app de escritorio y Gemini CLI también guardan ficheros ahí.',
        },
      ],
    },
    {
      id: 'app-de-escritorio',
      title: 'El CLI y la app de escritorio de Antigravity',
      content: [
        {
          type: 'paragraph',
          text: 'Google también tiene una app de escritorio para Mac, con una descarga para Apple Silicon y otra para Intel. Pide macOS 13 o posterior, y Homebrew la instala con <code>brew install --cask antigravity</code>. La app y el CLI comparten tu sesión, así que puedes usar los dos.',
        },
        {
          type: 'paragraph',
          text: 'Elige la app si prefieres llevar tus agentes en una ventana hecha por Google. El CLI funciona en cualquier terminal, por SSH y en scripts. Desde la versión 1.6.0 también puede mostrar un espacio de trabajo visual en el navegador: ejecuta <code>agy --hub</code> y abre la dirección que te da.',
        },
      ],
    },
    {
      id: 'varias-sesiones',
      title: 'Usar varias sesiones de Antigravity en un Mac',
      content: [
        {
          type: 'paragraph',
          text: 'Para un objetivo compartido, usa <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">/swarm</a> si lo admite tu versión. Para tareas independientes, abre una sesión por proyecto. Si dos agentes editan el mismo repositorio, dale a cada uno su propio worktree de Git.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm utiliza la CLI de tu Mac. Abre una tarea de Antigravity junto a una revisión de Codex y sigue el estado de cada sesión. Busca una tarea anterior por los títulos locales disponibles de Antigravity en CodeAgentSwarm 2.6.0. Si recuerdas una palabra del mensaje, <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">consulta qué agentes permiten buscar por contenido</a>.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="' + link + '">ejecutar varias sesiones de Antigravity CLI</a> o montar <a href="/es/guias/enjambre-de-agentes-antigravity" class="' + link + '">un enjambre de agentes Antigravity</a> en el que cada agente trabaja en su propio git worktree. Para tus otros equipos hay guías de <a href="/es/guias/antigravity-cli-en-windows" class="' + link + '">Windows</a> y <a href="/es/guias/antigravity-cli-en-linux" class="' + link + '">Linux</a>. Si también usas otros agentes, mira <a href="/es/guias/claude-code-en-mac" class="' + link + '">Claude Code en Mac</a> y <a href="/es/guias/codex-cli-en-mac" class="' + link + '">Codex CLI en Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo agy en un Mac?',
      answer: 'Abre Terminal y ejecuta "curl -fsSL https://antigravity.google/cli/install.sh | bash". Después abre una ventana nueva de Terminal y escribe "agy" en la carpeta de tu proyecto. agy es el comando que abre Antigravity CLI.',
    },
    {
      question: '¿Puedo instalar Antigravity CLI con Homebrew?',
      answer: 'Sí. Ejecuta "brew install --cask antigravity-cli". No hay ningún paquete de Homebrew que se llame agy. Para actualizarlo, ejecuta "brew upgrade --cask antigravity-cli", porque la versión de Homebrew no se actualiza sola.',
    },
    {
      question: '¿Por qué mi Mac dice "zsh: command not found: agy"?',
      answer: 'Prueba type -a agy en otra terminal. Si el script de Google instaló el ejecutable en ~/.local/bin, añade esa carpeta una sola vez al PATH. Para Homebrew, comprueba el prefijo activo de brew.',
    },
    {
      question: '¿Antigravity CLI funciona en un Mac con Intel?',
      answer: 'Sí. Google publica una versión para Apple Silicon y otra para Intel, y el instalador descarga la que le corresponde a tu Mac.',
    },
    {
      question: '¿Necesito Node.js o Python para usar Antigravity CLI?',
      answer: 'No. El CLI es un único programa, así que no tienes que instalar nada antes.',
    },
    {
      question: '¿Cómo actualizo agy en macOS?',
      answer: 'Si usaste el script de Google, agy se actualiza solo en segundo plano, y "agy update" lo hace ahora. Con Homebrew, ejecuta "brew upgrade --cask antigravity-cli".',
    },
    {
      question: '¿Cómo desinstalo Antigravity CLI de un Mac?',
      answer: 'Ejecuta "agy logout". Después borra ~/.local/bin/agy, o ejecuta "brew uninstall --cask antigravity-cli" si lo instalaste con Homebrew. Tus conversaciones se quedan en ~/.gemini/antigravity-cli hasta que borres esa carpeta.',
    },
    {
      question: '¿Puedo tener varias sesiones de Antigravity a la vez en un Mac?',
      answer: 'Sí. Abre cada sesión en la carpeta de su proyecto. En macOS, CodeAgentSwarm permite ver varias terminales en paralelo, cada una con su estado y con avisos de escritorio.',
    },
  ],
}

export default guide
