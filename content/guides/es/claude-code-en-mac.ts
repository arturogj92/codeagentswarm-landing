import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'claude-code-en-mac',
    locale: 'es',
    title: 'Cómo instalar Claude Code en Mac (Apple Silicon e Intel)',
    metaTitle: 'Cómo instalar Claude Code en Mac: Homebrew o una línea (2026)',
    metaDescription: 'Instala Claude Code en macOS con el instalador oficial de una línea o con Homebrew. Requisitos, el error "command not found" de zsh, login con el Llavero, actualizar, desinstalar y varias sesiones.',
    intro: `Claude Code funciona de forma nativa en macOS, tanto en Mac con Apple Silicon como con Intel. Abre Terminal, ejecuta "curl -fsSL https://claude.ai/install.sh | bash", entra en la carpeta de tu proyecto, escribe "claude" e inicia sesión. Necesitas macOS 13 o posterior. Si gestionas tus herramientas con Homebrew, "brew install --cask claude-code" instala el mismo binario.

En esta guía vemos los dos métodos de instalación y en qué se diferencian al actualizar, el error "command not found: claude" que da zsh cuando la carpeta de instalación no está en tu PATH, dónde se guarda el inicio de sesión y cómo quitar Claude Code sin dejar restos.

Cuando lo tengas funcionando, también te enseñamos a pasar de una pestaña de Terminal a varias sesiones de Claude Code trabajando en paralelo en el mismo Mac.`,
    ctaText: 'CodeAgentSwarm funciona en macOS, en Apple Silicon e Intel. Descárgalo gratis y ejecuta varios terminales de Claude Code en paralelo, con notificaciones, historial buscable y diffs en tiempo real.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code', 'Mac'],
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    alternateSlug: 'claude-code-on-mac',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Respuesta rápida: instala Claude Code en Mac en una línea',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: ejecuta el instalador oficial en Terminal. Sin sudo, sin Node.js y sin Homebrew. Cuando termine, abre una ventana nueva de Terminal, escribe <code>claude</code> en tu proyecto e inicia sesión.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Instalador nativo oficial (recomendado)
curl -fsSL https://claude.ai/install.sh | bash

# Comprueba la instalación
claude --version

# Arráncalo dentro de un proyecto
cd ~/mi-proyecto
claude`,
        },
        {
          type: 'paragraph',
          text: 'El instalador deja el lanzador en <code>~/.local/bin/claude</code>, guarda las versiones descargadas en <code>~/.local/share/claude</code> y se actualiza solo en segundo plano. Todos los comandos de esta guía salen de la <a href="https://code.claude.com/docs/en/setup" target="_blank" rel="noopener noreferrer" class="' + link + '">documentación oficial de instalación de Claude Code</a>, comprobada el 9 de diciembre de 2026.',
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
            'macOS 13.0 (Ventura) o posterior. En versiones anteriores el binario no arranca.',
            'Un Mac con Apple Silicon o con Intel. Anthropic publica una versión para cada uno y el instalador elige la correcta.',
            'Al menos 4 GB de RAM y conexión a internet.',
            'Zsh o Bash. Zsh es el shell por defecto de macOS.',
            'Una cuenta Claude Pro, Max, Ultra, Team, Enterprise o Console. El plan gratuito de claude.ai no incluye Claude Code.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'No necesitas Node.js. Solo importa si eliges el paquete de npm, que exige Node.js 22 o posterior y aun así instala un binario que no usa Node al ejecutarse.',
        },
      ],
    },
    {
      id: 'homebrew',
      title: 'Instalar con Homebrew',
      content: [
        {
          type: 'paragraph',
          text: 'Si Homebrew ya gestiona el resto de tus herramientas, Claude Code está disponible como cask. A cambio, las actualizaciones son cosa tuya: una instalación con Homebrew no se actualiza sola, la actualizas como cualquier otro paquete.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Canal estable, suele ir una semana por detrás
brew install --cask claude-code

# O el canal más reciente
brew install --cask claude-code@latest

# Más adelante, para actualizar
brew upgrade claude-code   # o claude-code@latest`,
        },
        {
          type: 'heading',
          level: 3,
          text: '¿Instalador nativo, Homebrew o npm?',
          id: 'que-metodo-elegir',
        },
        {
          type: 'table',
          headers: ['Método', 'Comando', 'Actualizaciones', 'Para quién'],
          rows: [
            ['Instalador nativo', '<code>curl -fsSL https://claude.ai/install.sh | bash</code>', 'Automáticas, en segundo plano', 'La mayoría'],
            ['Homebrew', '<code>brew install --cask claude-code</code>', 'Manuales: <code>brew upgrade claude-code</code>', 'Macs donde Homebrew lo gestiona todo'],
            ['npm', '<code>npm install -g @anthropic-ai/claude-code@latest</code>', 'Manuales: repite el mismo comando', 'Entornos que ya fijan sus herramientas con Node.js 22+'],
          ],
          caption: 'Métodos de instalación para macOS que recoge la documentación oficial, comprobados el 9 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Elige uno y quédate con él. Tener dos instalaciones en el mismo Mac es el motivo habitual de que <code>claude --version</code> enseñe un número antiguo después de actualizar. <code>which -a claude</code> lista todas las copias que hay en tu PATH.',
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
            'Abre Terminal (o iTerm2, Ghostty, Warp o el terminal de tu editor) en la carpeta de un proyecto y escribe <code>claude</code>.',
            'Se abre el navegador con el login de Anthropic. Entra con tu cuenta de Claude.',
            'Si el navegador no se abre, pulsa <code>c</code> para copiar la URL de login y pégala en cualquier navegador.',
            'Si tienes definida la variable de entorno <code>ANTHROPIC_API_KEY</code>, Claude Code te pide una vez que apruebes la clave y no abre el navegador.',
          ],
        },
        {
          type: 'paragraph',
          text: 'En macOS el inicio de sesión se guarda en el Llavero cifrado, no en un fichero de texto. Dentro de una sesión, <code>/login</code> cambia de cuenta y <code>/logout</code> la cierra. Si después algo no cuadra, <code>claude doctor</code> saca un informe de solo lectura de tu instalación y tu configuración.',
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
          text: 'zsh: command not found: claude',
          id: 'command-not-found',
        },
        {
          type: 'paragraph',
          text: 'Es el error con el que más gente tropieza. zsh solo encuentra el lanzador si <code>~/.local/bin</code> está en tu PATH, y el instalador no lo añade por ti. Primero abre una ventana nueva de Terminal para que zsh recargue su configuración. Si sigue fallando, añade la carpeta tú mismo:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
claude --version`,
        },
        {
          type: 'paragraph',
          text: 'Si cambiaste tu Mac a Bash, pon la misma línea en <code>~/.bash_profile</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Otros errores',
          id: 'otros-errores',
        },
        {
          type: 'list',
          items: [
            '<strong>"dyld: Symbol not found" o "Abort trap: 6":</strong> tu macOS es anterior a la 13.0. Actualiza macOS. Instalar con Homebrew no lo arregla, porque descarga el mismo binario.',
            '<strong><code>claude doctor</code> avisa de que no puede escribir en el Llavero de macOS:</strong> pasa cuando el llavero de inicio de sesión está bloqueado, por ejemplo por SSH. Ejecuta <code>security unlock-keychain ~/Library/Keychains/login.keychain-db</code> y después <code>/logout</code> y <code>/login</code> otra vez.',
            '<strong>Falla la búsqueda o las menciones <code>@fichero</code>:</strong> Claude Code depende de ripgrep. Ejecuta <code>brew install ripgrep</code> y pon <code>USE_BUILTIN_RIPGREP</code> a <code>0</code> en el bloque <code>env</code> de tu configuración.',
            '<strong>Errores de permisos con npm:</strong> nunca uses <code>sudo npm install -g</code>. Pásate al instalador nativo, que no necesita root.',
            '<strong>La versión no cambia después de actualizar:</strong> tienes dos instalaciones. Ejecuta <code>which -a claude</code> y quita la que no uses.',
          ],
        },
        {
          type: 'paragraph',
          text: 'El binario está firmado por Anthropic PBC y notarizado por Apple, así que macOS no debería bloquearlo. Para cualquier otra cosa, la <a href="https://code.claude.com/docs/en/troubleshoot-install" target="_blank" rel="noopener noreferrer" class="' + link + '">página oficial de problemas de instalación</a> recoge todos los errores conocidos con su solución.',
        },
      ],
    },
    {
      id: 'actualizar-y-desinstalar',
      title: 'Actualizar y desinstalar',
      content: [
        {
          type: 'paragraph',
          text: 'La instalación nativa se actualiza sola. Para forzar la comprobación, ejecuta <code>claude update</code>. Las instalaciones con Homebrew y npm solo cambian cuando las actualizas tú.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Desinstalar la instalación nativa
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude

# Desinstalar el cask de Homebrew
brew uninstall --cask claude-code   # o claude-code@latest

# Desinstalar el paquete de npm
npm uninstall -g @anthropic-ai/claude-code`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Esos comandos dejan intactos tu configuración y tu historial de sesiones. Borrar <code>~/.claude</code> y <code>~/.claude.json</code> los elimina para siempre, incluidas las herramientas permitidas y la configuración de servidores MCP. Hazlo solo si quieres empezar de cero.',
        },
      ],
    },
    {
      id: 'claude-desktop-en-mac',
      title: '¿Y la app de escritorio de Claude para Mac?',
      content: [
        {
          type: 'paragraph',
          text: 'Anthropic también ofrece una <a href="https://code.claude.com/docs/en/desktop" target="_blank" rel="noopener noreferrer" class="' + link + '">app de escritorio de Claude</a> que incluye Claude Code con interfaz gráfica. Si quieres la app propia de Anthropic, empieza por ahí. Puede convivir con el CLI en el mismo Mac.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm resuelve otro problema: ejecutar varios agentes de terminal a la vez y no perderles la pista. Funciona con el CLI de Claude Code que acabas de instalar y lo combina con Codex y otros agentes en la misma ventana. La <a href="/es/guias/interfaz-grafica-claude-code" class="' + link + '">guía de interfaz gráfica para Claude Code</a> enseña cómo se ve al lado del terminal a secas.',
        },
      ],
    },
    {
      id: 'varias-sesiones-en-mac',
      title: 'Usar varias sesiones de Claude Code en un Mac',
      content: [
        {
          type: 'paragraph',
          text: 'Con Claude Code funcionando, el siguiente límite aparece pronto: un terminal es una tarea a la vez. Le das un trabajo a Claude y esperas. Abrir más pestañas en Terminal o iTerm2 ayuda, hasta que pierdes la cuenta de qué sesión ha terminado, cuál espera un permiso y qué ha cambiado cada una.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="' + link + '">CodeAgentSwarm</a> es una app de escritorio para eso, y funciona en macOS con Apple Silicon e Intel. Pone varios terminales de Claude Code uno al lado del otro y añade notificaciones nativas de macOS cuando un agente termina o necesita algo, historial buscable de todas las sesiones y un diff en tiempo real de lo que ha cambiado cada terminal.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/como-usar-varios-terminales-claude-code" class="' + link + '">cómo usar varios terminales de Claude Code</a> y <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="' + link + '">ejecutar múltiples sesiones de Claude Code</a>. ¿Vas a instalar Codex en el mismo Mac? Mira <a href="/es/guias/codex-cli-en-mac" class="' + link + '">Codex CLI en Mac</a>. Para otros equipos también hay guías de <a href="/es/guias/claude-code-en-windows" class="' + link + '">Windows</a> y <a href="/es/guias/claude-code-en-linux" class="' + link + '">Linux</a>.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusión',
      content: [
        {
          type: 'paragraph',
          text: 'En un Mac, Claude Code está a un comando curl, o a un cask de Homebrew si prefieres llevar tú las actualizaciones. Si zsh no lo encuentra, añade <code>~/.local/bin</code> a tu PATH. Cuando un solo terminal se te quede corto, CodeAgentSwarm está para llevar varios a la vez.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Claude Code funciona en Mac?',
      answer: 'Sí. Claude Code funciona de forma nativa en macOS 13.0 o posterior, tanto en Mac con Apple Silicon como con Intel. Necesita al menos 4 GB de RAM y una cuenta Claude Pro, Max, Ultra, Team, Enterprise o Console.',
    },
    {
      question: '¿Cómo instalo Claude Code en un Mac?',
      answer: 'Abre Terminal y ejecuta "curl -fsSL https://claude.ai/install.sh | bash". Abre una ventana nueva de Terminal, entra en la carpeta de tu proyecto y escribe "claude". El instalador no necesita sudo ni Node.js y mantiene Claude Code actualizado en segundo plano.',
    },
    {
      question: '¿Puedo instalar Claude Code con Homebrew?',
      answer: 'Sí. Ejecuta "brew install --cask claude-code" para el canal estable o "brew install --cask claude-code@latest" para el más reciente. Las instalaciones con Homebrew no se actualizan solas, así que ejecuta "brew upgrade claude-code" cuando quieras una versión nueva.',
    },
    {
      question: '¿Por qué mi Mac dice "command not found: claude"?',
      answer: 'El lanzador está en ~/.local/bin, y zsh solo lo encuentra si esa carpeta está en tu PATH. Abre una ventana nueva de Terminal. Si sigue fallando, añade la línea export PATH="$HOME/.local/bin:$PATH" a tu ~/.zshrc y ejecuta "source ~/.zshrc".',
    },
    {
      question: '¿Necesito Node.js para usar Claude Code en macOS?',
      answer: 'No. El instalador nativo y el cask de Homebrew instalan un binario independiente. Node.js 22 o posterior solo hace falta si eliges el paquete de npm, y aun así el binario no usa Node al ejecutarse.',
    },
    {
      question: '¿CodeAgentSwarm funciona en macOS?',
      answer: 'Sí. CodeAgentSwarm funciona en macOS con Apple Silicon e Intel, y también en Windows y Linux. Usa tu instalación de Claude Code y te deja llevar varias sesiones en paralelo.',
    },
  ],
}

export default guide
