import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-en-linux',
    locale: 'es',
    title: 'Cómo instalar Antigravity CLI en Linux (Ubuntu, Debian, Fedora)',
    metaTitle: 'Instalar Antigravity CLI (agy) en Ubuntu, Debian y Fedora',
    metaDescription: 'Instala Antigravity CLI en Ubuntu, Debian o Fedora. Comprueba si Bash o zsh encuentran agy y resuelve errores del PATH, GNOME Keyring y acceso SSH.',
    intro: `Antigravity CLI funciona de forma nativa en Linux. Abre un terminal, ejecuta "curl -fsSL https://antigravity.google/cli/install.sh | bash", entra en la carpeta de tu proyecto, escribe "agy" e inicia sesión con tu cuenta de Google. Es un único binario, así que no tienes que instalar Node.js ni Python antes.

En esta guía vemos los requisitos (el que importa es tu versión de glibc), qué hace el instalador, cómo iniciar sesión en un escritorio, por SSH o con una API key, y los errores de Linux más habituales.

Cuando lo tengas funcionando, también te enseñamos a pasar de un terminal a varias sesiones de Antigravity trabajando en paralelo en la misma máquina Linux.`,
    ctaText: 'Abre Antigravity y Codex en la misma ventana en Linux. Sigue el estado de cada tarea, mira qué sesión necesita ayuda y comprueba los archivos que cambió cada agente.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-on-linux',
    relatedSlug: 'enjambre-de-agentes-antigravity',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Respuesta rápida: instala Antigravity CLI en Linux en una línea',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: ejecuta el instalador oficial en cualquier terminal. Sin sudo y sin Node.js. Cuando termine, abre un terminal nuevo, escribe <code>agy</code> en tu proyecto e inicia sesión.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Instalador oficial para macOS y Linux
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Arráncalo dentro de un proyecto
cd ~/mi-proyecto
agy`,
        },
        {
          type: 'paragraph',
          text: 'Es el mismo comando que usa CodeAgentSwarm cuando instala Antigravity por ti en Linux. Todos los comandos de esta guía salen de la <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página oficial de primeros pasos de Antigravity CLI</a> y de su <a href="https://antigravity.google/docs/install?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">guía de instalación y autenticación</a>.',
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
            'Un Linux de 64 bits en x64 o ARM64.',
            'glibc 2.28 o superior y glibcxx 3.4.25 o superior. Google pone como ejemplo Ubuntu 20, Debian 10, Fedora 36 y RHEL 8.',
            'Bash o Zsh, y <code>curl</code> para lanzar el instalador.',
            'Una cuenta de Google. El plan gratuito y Google AI Plus tienen límites semanales. Pro de pago y Ultra tienen un límite de cinco horas y otro semanal. <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara los planes y precios</a>.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Comprueba tu glibc con <code>ldd --version</code>. El requisito es glibc, así que las distros basadas en musl, como Alpine, no están en la lista de soporte.',
        },
      ],
    },
    {
      id: 'instalacion',
      title: 'Qué hace el instalador',
      content: [
        {
          type: 'paragraph',
          text: 'El script descarga el binario <code>agy</code> en <code>~/.local/bin/agy</code> y añade esa carpeta al PATH en el perfil de tu shell. No toca directorios del sistema, así que no necesita root. Por eso también conviene abrir un terminal nuevo al acabar: el que tienes abierto aún no ha leído el perfil actualizado.',
        },
        {
          type: 'paragraph',
          text: 'agy se actualiza solo en segundo plano, así que no hay paquete apt ni dnf que actualizar. Si prefieres controlar tú las versiones, define <code>AGY_CLI_DISABLE_AUTO_UPDATE=true</code> en tu entorno para desactivar el actualizador.',
        },
        {
          type: 'paragraph',
          text: 'Antigravity guarda sus ajustes y conversaciones en <code>~/.gemini</code>, la misma carpeta que usaba Gemini CLI. Si tenías Gemini CLI, el primer arranque te ofrece importar tu configuración antigua. La <a href="/es/guias/como-usar-antigravity-cli" class="' + link + '">guía para usar Antigravity CLI</a> explica esa importación y los comandos del día a día.',
        },
      ],
    },
    {
      id: 'primer-arranque-y-login',
      title: 'Primer arranque e inicio de sesión (también por SSH)',
      content: [
        {
          type: 'list',
          items: [
            'Abre un terminal en la carpeta de un proyecto y escribe <code>agy</code>. El primer arranque te pregunta el esquema de colores, el modo de renderizado y si confías en el espacio de trabajo.',
            'En un escritorio Linux, agy guarda tus credenciales en el keyring del sistema mediante Secret Service (GNOME Keyring o KWallet). Según el caso, inicia sesión sin preguntarte o abre el navegador con el login de Google.',
            'Si usas SSH y el servidor no tiene navegador, ejecuta <code>agy login --no-browser</code>. Abre el enlace de acceso en tu dispositivo e introduce el código de autorización solo en la terminal que lo solicitó.',
            'En integración continua, carga <code>GEMINI_API_KEY</code> desde el gestor de secretos y configura <code>"modelProvider": "gemini"</code> en <code>~/.gemini/antigravity-cli/settings.json</code>. Consulta el consumo de esa clave en Google AI Studio.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Después de iniciar sesión con Google, ejecuta <code>agy login --status</code> con el mismo usuario de Linux en esa sesión SSH. Consulta <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> para esa cuenta. Si aparecen límites de cinco horas y semanales, <a href="/es/guias/planes-y-precios-de-antigravity#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">comprueba qué cuota se agotará antes</a>. Usa <code>agy logout</code> cuando quieras eliminar el acceso guardado.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Errores comunes en Linux y cómo arreglarlos',
      content: [
        {
          type: 'paragraph',
          text: 'En Bash o zsh, haz la prueba con el usuario que ejecutará el agente. Si trabajas en otra máquina, ejecuta las comprobaciones dentro de la sesión SSH.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a agy || echo "No match"
test -x "$HOME/.local/bin/agy" && echo "Found" || echo "Missing"`,
        },
        {
          type: 'paragraph',
          text: 'Puedes <a href="/es/guias/como-usar-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpretar los dos resultados</a> sin pegar tus rutas. Si ves <code>Missing</code> y el intérprete no encuentra el comando, revisa la ubicación y los permisos antes de modificar el perfil.',
        },
        {
          type: 'list',
          items: [
            '<strong>«agy: command not found» con Found.</strong> En esta terminal prueba <code>export PATH="$HOME/.local/bin:$PATH"</code> y repite <code>type -a agy</code>. Si así funciona, guarda la línea una sola vez en el perfil que carga tu intérprete.',
            '<strong>"secret keyring is locked":</strong> GNOME Keyring o KWallet está bloqueado o no responde. Desbloquéalo y, en una sesión sin interfaz o por SSH, arranca antes una sesión de D-Bus con <code>export $(dbus-launch)</code>. En servidores, la opción de la API key evita el keyring por completo.',
            '<strong>"local pasteboard is empty or unreachable over SSH connection":</strong> SSH no reenvía el portapapeles por sí solo. Usa un terminal que lo soporte, como Ghostty o iTerm2, y si trabajas dentro de tmux añade <code>set -s set-clipboard on</code> a su configuración.',
            '<strong>«Another background updater process is already active» (update.lock).</strong> Comprueba si hay una actualización en curso. Deja que termine y vuelve a intentarlo una vez. Si el aviso continúa, revisa los permisos de escritura y los pasos de Google para un bloqueo antiguo.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para todo lo demás, consulta la <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">página oficial de solución de problemas de Antigravity CLI</a>.',
        },
      ],
    },
    {
      id: 'varias-sesiones-en-linux',
      title: 'Varias sesiones de Antigravity en Linux',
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
          text: 'En un escritorio Linux, CodeAgentSwarm está disponible en formato .deb o AppImage para x64 y ARM64. Puedes seguir Antigravity y Codex en una ventana y revisar los archivos modificados. Busca una tarea anterior por los títulos locales disponibles de Antigravity en CodeAgentSwarm 2.6.0. Si recuerdas una palabra del mensaje, <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">consulta qué agentes permiten buscar por contenido</a>.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="' + link + '">ejecutar múltiples sesiones de Antigravity CLI</a> y, si también usas otro ordenador, <a href="/es/guias/antigravity-cli-en-windows" class="' + link + '">Antigravity CLI en Windows</a> o <a href="/es/guias/antigravity-cli-en-mac" class="' + link + '">en Mac</a>.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusión',
      content: [
        {
          type: 'paragraph',
          text: 'En Linux, Antigravity CLI está a un comando curl. Comprueba tu versión de glibc, abre un terminal nuevo después de instalar e inicia sesión con el navegador, con el código por SSH o con una API key. Cuando un solo terminal se te quede corto, CodeAgentSwarm te deja usar varias sesiones de agy a la vez.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Antigravity CLI funciona en Linux?',
      answer: 'Sí. Antigravity CLI funciona de forma nativa en Linux, en x64 y ARM64. Necesita glibc 2.28 o superior, lo que cubre Ubuntu 20, Debian 10, Fedora 36, RHEL 8 y versiones posteriores.',
    },
    {
      question: '¿Cómo instalo Antigravity CLI en Ubuntu?',
      answer: 'Ejecuta "curl -fsSL https://antigravity.google/cli/install.sh | bash" en un terminal, abre otro terminal y escribe "agy". El binario se instala en ~/.local/bin/agy y se actualiza solo, así que no necesitas sudo ni un repositorio de paquetes.',
    },
    {
      question: '¿Necesito Node.js o Python para usar Antigravity CLI en Linux?',
      answer: 'No. Antigravity CLI es un único binario compilado. A diferencia de Gemini CLI, que se instalaba con npm, no hay ningún entorno que preparar antes.',
    },
    {
      question: '¿Puedo usar Antigravity CLI en un servidor Linux por SSH?',
      answer: 'Sí. Si usas SSH de forma interactiva, ejecuta agy login --no-browser y termina el acceso desde tu dispositivo. Para integración continua sin intervención, configura el proveedor gemini y carga GEMINI_API_KEY desde el gestor de secretos.',
    },
    {
      question: '¿CodeAgentSwarm funciona en Linux?',
      answer: 'Sí. CodeAgentSwarm funciona en Linux como .deb para Ubuntu, Debian y derivadas o como AppImage para Fedora y la mayoría de las demás distros, en x64 y ARM64. Usa el Antigravity que ya tienes instalado y te deja trabajar con varias sesiones de agy en paralelo.',
    },
  ],
}

export default guide
