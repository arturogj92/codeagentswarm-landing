import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'codex-cli-en-mac',
    locale: 'es',
    title: 'Cómo instalar y usar Codex CLI en Mac',
    metaTitle: 'Cómo instalar OpenAI Codex CLI en Mac: Homebrew o npm (2026)',
    metaDescription: 'Instala OpenAI Codex CLI en macOS con el script oficial, Homebrew o npm. Inicia sesión con ChatGPT o una API key, arregla el "command not found", actualiza cada instalación y usa varias sesiones.',
    intro: `Codex CLI funciona de forma nativa en macOS. Lo más rápido es el script de instalación de OpenAI: abre Terminal, ejecuta "curl -fsSL https://chatgpt.com/codex/install.sh | sh", escribe "codex" en la carpeta de tu proyecto e inicia sesión con tu cuenta de ChatGPT. Si prefieres un gestor de paquetes, "brew install --cask codex" y "npm install -g @openai/codex" instalan el mismo CLI.

En esta guía vemos los métodos de instalación y cómo se actualiza cada uno, el inicio de sesión con ChatGPT o con una API key, dónde guarda Codex su configuración, el sandbox de macOS y los errores más habituales en un Mac.

Cuando Codex esté funcionando, también te enseñamos a tener varias sesiones de Codex en paralelo en el mismo Mac sin perderles la pista.`,
    ctaText: 'CodeAgentSwarm funciona en macOS, en Apple Silicon e Intel. Descárgalo gratis y ejecuta varios terminales de Codex CLI en paralelo, con notificaciones, historial buscable y diffs en tiempo real.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI', 'Mac'],
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    alternateSlug: 'codex-cli-on-mac',
    relatedSlug: 'interfaz-grafica-codex',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Respuesta rápida: instala Codex CLI en Mac',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: ejecuta el script oficial en Terminal, abre una ventana nueva de Terminal, lanza <code>codex</code> dentro de un proyecto y elige Sign in with ChatGPT.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Script de instalación oficial (sin Node.js)
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# O con Homebrew
brew install --cask codex

# O con npm, si ya tienes Node.js
npm install -g @openai/codex

# Arráncalo dentro de un proyecto
cd ~/mi-proyecto
codex`,
        },
        {
          type: 'paragraph',
          text: 'Estos comandos salen del <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="' + link + '">repositorio de Codex</a> y de la <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">documentación oficial de Codex CLI</a>, comprobados el 9 de diciembre de 2026. Las opciones de instalación cambian de vez en cuando, así que mira ahí si un comando deja de funcionar. Para la primera sesión, los permisos y los comandos del día a día, lee <a href="/es/guias/como-usar-codex-cli" class="' + link + '">Cómo usar Codex CLI</a>.',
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
            'Un Mac con Apple Silicon o con Intel. OpenAI publica una versión para cada uno.',
            'Node.js solo si instalas con npm. El script, el cask de Homebrew y los binarios no lo necesitan.',
            'Un plan de ChatGPT que incluya Codex (el repositorio cita Plus, Pro, Business, Edu y Enterprise) o una API key de OpenAI.',
            'Git es muy recomendable: trabaja dentro de un repositorio para poder revisar y deshacer cada cambio de Codex.',
          ],
        },
      ],
    },
    {
      id: 'metodos-de-instalacion',
      title: 'Script, Homebrew, npm o un binario',
      content: [
        {
          type: 'table',
          headers: ['Método', 'Instalar', 'Actualizar'],
          rows: [
            ['Script de instalación', '<code>curl -fsSL https://chatgpt.com/codex/install.sh | sh</code>', 'Ejecuta el mismo script otra vez'],
            ['Homebrew', '<code>brew install --cask codex</code>', '<code>brew upgrade --cask codex</code>'],
            ['npm', '<code>npm install -g @openai/codex</code>', '<code>npm install -g @openai/codex@latest</code>'],
            ['Binario', 'Descárgalo de la última release de GitHub', 'Descarga la release nueva'],
          ],
          caption: 'Formas de instalar Codex CLI en macOS. El script y los nombres de paquete salen del repositorio de Codex, comprobados el 9 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Si vas por el binario, elige <code>codex-aarch64-apple-darwin.tar.gz</code> para Apple Silicon o <code>codex-x86_64-apple-darwin.tar.gz</code> para un Mac con Intel. ¿No sabes cuál es el tuyo? <code>uname -m</code> devuelve <code>arm64</code> en Apple Silicon y <code>x86_64</code> en Intel. Cada .tar.gz trae un único fichero con la plataforma en el nombre, así que renómbralo a <code>codex</code> y muévelo a una carpeta de tu PATH.',
        },
        {
          type: 'paragraph',
          text: 'Elige un método y quédate con él. Si <code>codex</code> sigue arrancando una versión antigua después de actualizar, ejecuta <code>which -a codex</code> para ver si hay dos instalaciones compitiendo.',
        },
      ],
    },
    {
      id: 'iniciar-sesion',
      title: 'Iniciar sesión: ChatGPT o una API key',
      content: [
        {
          type: 'paragraph',
          text: 'La primera vez que ejecutas <code>codex</code> te pregunta cómo entrar. Elige <strong>Sign in with ChatGPT</strong> para usar Codex dentro de tu plan: se abre el navegador, entras y el terminal sigue solo.',
        },
        {
          type: 'paragraph',
          text: 'Para pagar por token con una API key, pásale la clave por stdin para que no se quede en el historial de tu shell:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printenv OPENAI_API_KEY | codex login --with-api-key',
        },
        {
          type: 'paragraph',
          text: 'Cuando entras a tu Mac por SSH y no puede abrirse un navegador, <code>codex login --device-auth</code> saca un enlace y un código de un solo uso para terminar en otro dispositivo. El login por código está en beta y hay que activarlo en los ajustes de seguridad de ChatGPT, o lo activa un administrador en un workspace. La <a href="https://learn.chatgpt.com/docs/auth" target="_blank" rel="noopener noreferrer" class="' + link + '">documentación de autenticación</a> recoge las alternativas.',
        },
      ],
    },
    {
      id: 'configuracion-y-sandbox',
      title: 'Dónde guarda Codex sus ficheros y el sandbox de macOS',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Configuración:</strong> <code>~/.codex/config.toml</code> para tu usuario. Un proyecto puede añadir su propio <code>.codex/config.toml</code>, que solo se carga cuando confías en ese proyecto.',
            '<strong>Inicio de sesión:</strong> se guarda en <code>~/.codex/auth.json</code> o en el almacén de credenciales del sistema. El ajuste <code>cli_auth_credentials_store</code> elige entre <code>file</code>, <code>keyring</code>, <code>auto</code> y <code>ephemeral</code>.',
            '<strong>Sandbox:</strong> en macOS Codex usa Seatbelt, que viene con el sistema, así que funciona sin instalar nada más. <code>codex sandbox macos</code> te deja probar un comando dentro.',
          ],
        },
        {
          type: 'paragraph',
          text: 'El sandbox tiene tres modos, <code>read-only</code>, <code>workspace-write</code> y <code>danger-full-access</code>, y trabaja junto a la política de aprobación, que decide cuándo Codex te pregunta antes. Nuestra <a href="/es/guias/modo-yolo-codex" class="' + link + '">guía del modo auto y YOLO de Codex</a> explica cada combinación y cuáles son seguras.',
        },
      ],
    },
    {
      id: 'app-de-escritorio-de-codex-en-mac',
      title: '¿Y la app de escritorio de Codex para Mac?',
      content: [
        {
          type: 'paragraph',
          text: 'OpenAI también ofrece una <a href="https://learn.chatgpt.com/codex/app" target="_blank" rel="noopener noreferrer" class="' + link + '">app de escritorio</a> para macOS, y la descarga es para Apple Silicon. Si quieres la app propia de OpenAI para coordinar proyectos y tareas largas, merece la pena probarla.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm resuelve otro problema. Usa el CLI de Codex que acabas de instalar: varios terminales de Codex a la vez, junto a Claude Code y otros agentes si los usas, con un solo sitio donde ver qué agente ha terminado y qué ha cambiado cada uno. La <a href="/es/guias/interfaz-grafica-codex" class="' + link + '">guía de interfaz gráfica para Codex</a> enseña cómo se ve al lado del terminal a secas.',
        },
      ],
    },
    {
      id: 'errores-comunes',
      title: 'Errores habituales en Mac y cómo arreglarlos',
      content: [
        {
          type: 'list',
          items: [
            '<strong>"zsh: command not found: codex":</strong> la carpeta de instalación todavía no está en tu PATH. Primero abre una ventana nueva de Terminal. Con npm, ejecuta <code>npm prefix -g</code> y comprueba que su carpeta <code>bin</code> está en tu PATH. Con Homebrew en Apple Silicon, comprueba que <code>/opt/homebrew/bin</code> está en tu PATH.',
            '<strong>Errores EACCES con <code>npm install -g</code>:</strong> no uses sudo. Instala Node.js con nvm, o deja npm y usa el script o Homebrew.',
            '<strong>El login se queda colgado por SSH:</strong> el navegador no puede devolver la respuesta al Mac remoto. Usa <code>codex login --device-auth</code>. Está en beta y hay que activarlo antes.',
            '<strong>Cuenta equivocada o sesión caducada:</strong> ejecuta <code>codex logout</code> y después <code>codex login</code> otra vez.',
            '<strong>Sigue arrancando una versión antigua:</strong> tienes dos instalaciones. <code>which -a codex</code> enseña las dos; quita la que no uses.',
          ],
        },
      ],
    },
    {
      id: 'varias-sesiones-en-mac',
      title: 'Usar varias sesiones de Codex en un Mac',
      content: [
        {
          type: 'paragraph',
          text: 'Cuando Codex ya funciona, un solo terminal se queda corto enseguida: le das una tarea y esperas. Más pestañas en Terminal o iTerm2 ayudan, hasta que olvidas qué sesión ha terminado, cuál espera una aprobación y qué ha tocado cada una.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="' + link + '">CodeAgentSwarm</a> es una app de escritorio para llevar varios terminales de agentes a la vez, y funciona en macOS con Apple Silicon e Intel. Eliges Codex en cada terminal y recibes notificaciones nativas de macOS cuando un agente termina o necesita algo, con historial buscable de las sesiones y un diff en tiempo real por terminal.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/enjambre-de-agentes-codex" class="' + link + '">montar un enjambre de agentes Codex</a> y <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="' + link + '">ejecutar múltiples sesiones de Codex</a>. ¿Quieres Claude Code en el mismo Mac? Mira <a href="/es/guias/claude-code-en-mac" class="' + link + '">Claude Code en Mac</a>. Para otros equipos también hay guías de <a href="/es/guias/codex-cli-en-windows" class="' + link + '">Windows</a> y <a href="/es/guias/codex-cli-en-linux" class="' + link + '">Linux</a>.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Conclusión',
      content: [
        {
          type: 'paragraph',
          text: 'Codex CLI en un Mac se instala con un script, un cask de Homebrew o un npm install. Inicia sesión con ChatGPT, trabaja dentro de un repositorio git y, cuando un terminal no te baste, lleva varios en paralelo con CodeAgentSwarm.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Codex CLI funciona en Mac?',
      answer: 'Sí. OpenAI Codex CLI funciona de forma nativa en macOS, en Mac con Apple Silicon y con Intel. Puedes instalarlo con el script oficial, con Homebrew, con npm o desde binarios.',
    },
    {
      question: '¿Cómo instalo Codex CLI en un Mac?',
      answer: 'Abre Terminal y ejecuta "curl -fsSL https://chatgpt.com/codex/install.sh | sh". Abre una ventana nueva de Terminal y ejecuta "codex" dentro de la carpeta de un proyecto. "brew install --cask codex" y "npm install -g @openai/codex" también funcionan.',
    },
    {
      question: '¿Puedo instalar Codex con Homebrew?',
      answer: 'Sí. Ejecuta "brew install --cask codex". Codex es un cask, no una fórmula. Para actualizarlo más adelante, ejecuta "brew upgrade --cask codex".',
    },
    {
      question: '¿Necesito Node.js para usar Codex CLI en macOS?',
      answer: 'No. Node.js solo hace falta si instalas con npm. El script de instalación, el cask de Homebrew y los binarios no lo necesitan.',
    },
    {
      question: '¿Hay una app de escritorio de Codex para Mac?',
      answer: 'Sí. OpenAI ofrece una app de escritorio para macOS, y la descarga es para Apple Silicon. CodeAgentSwarm es una app de escritorio distinta que ejecuta tu Codex CLI en varios terminales a la vez, junto a otros agentes.',
    },
    {
      question: '¿CodeAgentSwarm funciona en macOS?',
      answer: 'Sí. CodeAgentSwarm funciona en macOS con Apple Silicon e Intel, y también en Windows y Linux. Usa tu instalación de Codex CLI.',
    },
  ],
}

export default guide
