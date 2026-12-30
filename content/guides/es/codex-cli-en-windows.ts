import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'codex-cli-en-windows',
    locale: 'es',
    title: 'Cómo instalar Codex CLI en Windows: PowerShell, npm o WSL',
    metaTitle: 'Instalar Codex CLI en Windows y comprobar PowerShell o WSL',
    metaDescription: 'Instala Codex CLI con PowerShell, npm o WSL 2. Averigua por qué una instalación puede aparecer tres veces y comprueba qué copia ejecuta Windows.',
    intro: `Puedes usar OpenAI Codex CLI de forma nativa en Windows. Abre una ventana nueva de PowerShell, ejecuta el instalador de OpenAI, escribe "codex" en la carpeta de un proyecto e inicia sesión con tu cuenta de ChatGPT. Para eso no necesitas Node.js ni WSL.

En esta guía vemos el instalador de PowerShell, la alternativa con npm y la instalación dentro de WSL 2. Te ayudamos a elegir, te explicamos cómo limita Codex lo que pueden hacer los comandos en Windows y repasamos los errores más habituales.

Cuando Codex esté funcionando, también te enseñamos a pasar de un terminal a varias sesiones de Codex trabajando a la vez en el mismo PC.`,
    ctaText: 'CodeAgentSwarm es una app de escritorio nativa para Windows. Descárgala gratis y ejecuta varios terminales de Codex CLI en paralelo en un espacio de trabajo visual, con notificaciones, historial buscable y diffs en tiempo real.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex CLI', 'Windows'],
    publishedAt: '2026-06-24',
    updatedAt: '2026-12-30',
    alternateSlug: 'codex-cli-on-windows',
    relatedSlug: 'ejecutar-multiples-sesiones-codex',
  },
  sections: [
    {
      id: 'respuesta-rapida',
      title: 'Respuesta rápida: instala Codex CLI en Windows',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: abre una ventana nueva de PowerShell y ejecuta el instalador. Cuando termine, abre otra ventana, escribe <code>codex</code> en la carpeta de un proyecto y elige Sign in with ChatGPT.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Instalador oficial, desde una ventana nueva de PowerShell (sin Node.js)
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

# O con npm, si ya tienes Node.js
npm install -g @openai/codex

# En otra ventana: compruébalo y arráncalo dentro de un proyecto
codex --version
cd C:\\dev\\mi-app
codex`,
        },
        {
          type: 'paragraph',
          text: 'Estos comandos salen de la <a href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página de Codex CLI de OpenAI</a>, comprobados el 29 de diciembre de 2026. Para la primera sesión, los permisos y los comandos del día a día, lee <a href="/es/guias/como-usar-codex-cli" class="' + link + '">Cómo usar Codex CLI</a>. También hay una <a href="/es/guias/claude-code-en-windows" class="' + link + '">guía de Claude Code en Windows</a>.',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Qué necesitas antes de instalar',
      content: [
        {
          type: 'list',
          items: [
            'Windows 11 de 64 bits es la versión que recomienda OpenAI. Un Windows 10 al día puede funcionar desde la versión 1809, pero OpenAI avisa de que es menos fiable.',
            'PowerShell y <code>winget</code>, que OpenAI espera encontrar en el PC. Si falta <code>winget</code>, actualiza antes Windows.',
            'Una cuenta de ChatGPT con acceso a Codex, o una API key de OpenAI. La <a href="/es/guias/planes-y-precios-de-codex" class="' + link + '">guía de precios de Codex</a> compara los planes.',
            'Node.js, solo si eliges instalarlo con npm.',
          ],
        },
      ],
    },
    {
      id: 'instalacion-nativa-paso-a-paso',
      title: 'Instala Codex desde PowerShell, paso a paso',
      content: [
        {
          type: 'list',
          items: [
            'Abre una ventana nueva de PowerShell. No hace falta ejecutarla como administrador.',
            'Pega el comando del instalador y pulsa Intro. Descarga Codex en <code>%LOCALAPPDATA%\\Programs\\OpenAI\\Codex\\bin</code> y añade esa carpeta al PATH de tu usuario.',
            'Si ya tenías Codex de npm o de Bun, el instalador te propone desinstalar esa copia. Acepta, para que Windows no siga abriendo la antigua.',
            'Al final pregunta "Start Codex now?". Responde que no si quieres ir antes a la carpeta de tu proyecto.',
            'Abre otra ventana de PowerShell y ejecuta <code>codex --version</code>.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'instalar-con-winget',
          text: 'Instalar Codex con winget',
        },
        {
          type: 'paragraph',
          text: 'OpenAI también publica cada versión estable de Codex en winget, el gestor de paquetes de Windows. Es el comando más corto y tampoco necesita Node.js. Cuando termine, abre una ventana nueva de PowerShell.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'winget install OpenAI.Codex',
        },
        {
          type: 'heading',
          level: 3,
          id: 'instalar-con-npm',
          text: 'Instalar Codex con npm',
        },
        {
          type: 'paragraph',
          text: 'El paquete de npm instala el mismo CLI y necesita Node.js. Si no tienes Node.js, <code>winget install OpenJS.NodeJS.LTS</code> lo instala. Después abre un terminal nuevo y ejecuta:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'npm install -g @openai/codex',
        },
        {
          type: 'heading',
          level: 3,
          id: 'actualizar-codex',
          text: 'Actualizar Codex en Windows',
        },
        {
          type: 'paragraph',
          text: '<code>codex update</code> funciona si instalaste Codex con el instalador de PowerShell o con npm. No sirve para winget, así que esa copia se actualiza con el propio winget. Si tu versión es tan antigua que no tiene <code>codex update</code>, ejecuta otra vez el instalador o <code>npm install -g @openai/codex@latest</code>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Instalado con el instalador de PowerShell o con npm
codex update

# Instalado con winget
winget upgrade OpenAI.Codex`,
        },
      ],
    },
    {
      id: 'primer-arranque-login',
      title: 'Primer arranque: iniciar sesión',
      content: [
        {
          type: 'list',
          items: [
            'Abre un terminal en la carpeta de tu proyecto y escribe <code>codex</code>.',
            'Elige <strong>Sign in with ChatGPT</strong>. Se abre tu navegador: entra ahí y vuelve al terminal.',
            'Empieza con algo pequeño, como <code>Explícame este proyecto</code>.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Codex recuerda la sesión, así que la próxima vez arranca directamente. Cada terminal que abres es una sesión de Codex aparte.',
        },
      ],
    },
    {
      id: 'instalacion-wsl',
      title: 'Instalar Codex CLI en WSL',
      content: [
        {
          type: 'paragraph',
          text: 'WSL (Subsistema de Windows para Linux) ejecuta un sistema Linux real dentro de Windows. Instala Codex ahí si tu repositorio ya está en WSL, o si sus scripts y herramientas necesitan Linux.',
        },
        {
          type: 'paragraph',
          text: 'Si todavía no tienes WSL, abre PowerShell como administrador y ejecuta <code>wsl --install</code>. Después abre tu terminal de WSL 2 (no PowerShell) y ejecuta el script de instalación de OpenAI, que no necesita Node.js:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Dentro de tu terminal de WSL 2 (Linux)
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# O con npm, si ya tienes Node.js dentro de WSL
npm install -g @openai/codex

# Abre otro terminal de WSL y arranca Codex en tu proyecto
cd ~/code/mi-app
codex`,
        },
        {
          type: 'paragraph',
          text: 'Dos detalles a tener en cuenta en WSL. Si el login por navegador no vuelve al terminal, ejecuta <code>codex login --device-auth</code>, abre el enlace que aparece y escribe el código de un solo uso. Este método está en beta y hay que activarlo antes en los ajustes de seguridad de ChatGPT, o lo activa un administrador si usas un espacio de trabajo. Guarda también el proyecto en tu carpeta personal de Linux, por ejemplo <code>~/code</code>, porque trabajar con archivos de <code>/mnt/c</code> puede ser más lento. La <a href="https://learn.chatgpt.com/docs/windows/wsl" target="_blank" rel="noopener noreferrer" class="' + link + '">página de OpenAI sobre WSL</a> tiene los pasos actualizados. Para las opciones propias de Linux y el login por SSH, mira <a href="/es/guias/codex-cli-en-linux" class="' + link + '">Codex CLI en Linux</a>.',
        },
      ],
    },
    {
      id: 'sandbox-de-windows',
      title: 'El sandbox de Codex en Windows',
      content: [
        {
          type: 'paragraph',
          text: 'Codex ejecuta los comandos dentro de un sandbox. Por defecto pueden cambiar archivos en la carpeta de tu proyecto y no tienen acceso a internet. En Windows nativo el sandbox usa funciones del propio Windows, así que no necesitas WSL para tenerlo. Codex tiene tres versiones:',
        },
        {
          type: 'table',
          headers: ['Sandbox', 'Qué necesita', 'Cuándo usarlo'],
          rows: [
            ['<code>mxc</code>', 'Un Windows 11 compatible (24H2 o 25H2). Sin paso de administrador', 'OpenAI lo recomienda en todos los PC que lo admiten'],
            ['<code>elevated</code>', 'Un administrador aprueba la configuración una vez', 'Cuando <code>mxc</code> no está disponible'],
            ['<code>unelevated</code>', 'Nada', 'Cuando tu empresa bloquea el paso de administrador. Aísla menos la red'],
          ],
          caption: 'Opciones de sandbox de Codex en Windows, según la documentación de OpenAI, comprobada el 29 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Para que el CLI pueda usar <code>mxc</code>, añade estas líneas a <code>%USERPROFILE%\\.codex\\config.toml</code>. En un PC que no lo admite, Codex usa una de las otras dos:',
        },
        {
          type: 'code',
          language: 'toml',
          code: `[features]
prefer_mxc = true`,
        },
        {
          type: 'paragraph',
          text: 'La <a href="https://learn.chatgpt.com/docs/windows/windows-sandbox" target="_blank" rel="noopener noreferrer" class="' + link + '">página de OpenAI sobre el sandbox de Windows</a> explica cómo comprobar si tu PC lo admite. Para decidir cuándo tiene que preguntarte Codex, mira la <a href="/es/guias/modo-yolo-codex" class="' + link + '">guía del modo automático y YOLO de Codex</a>.',
        },
      ],
    },
    {
      id: 'nativo-vs-wsl',
      title: 'Windows nativo o WSL: ¿cuál usar?',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Windows nativo:</strong> para proyectos en tu disco de Windows y para herramientas de Windows como .NET o Unity. Se instala con un comando de PowerShell.',
            '<strong>WSL 2:</strong> para repositorios que ya están en WSL y para herramientas que necesitan Linux. OpenAI también lo propone si el sandbox de Windows no te sirve.',
            '<strong>WSL 1:</strong> Codex no lo admite desde la versión 0.115. Ejecuta <code>wsl -l -v</code> en PowerShell para ver qué versión usa tu distribución y <code>wsl --set-version Ubuntu 2</code> para pasar Ubuntu a WSL 2.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si no lo tienes claro, empieza con Windows nativo. Las dos instalaciones van por separado, así que puedes añadir Codex a WSL más adelante y quedarte con ambas.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Errores comunes en Windows y cómo arreglarlos',
      content: [
        {
          type: 'paragraph',
          text: 'Antes de quitar una copia antigua, mira qué abre PowerShell. Ejecuta las comprobaciones en el mismo proyecto y la misma terminal donde ocurre el problema.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command -Name codex -All | Select-Object Name, CommandType, Source
where.exe codex`,
        },
        {
          type: 'paragraph',
          text: 'En nuestro equipo con Windows, PowerShell encontró <code>codex.ps1</code>, <code>codex.cmd</code> y <code>codex</code>. Los tres estaban en la misma carpeta. El segundo comando solo mostró los dos últimos. Una instalación puede tener tres lanzadores. Compara las carpetas y la primera coincidencia de PowerShell con la ruta que muestran los ajustes de proveedores de CodeAgentSwarm.',
        },
        {
          type: 'list',
          items: [
            '<strong>«codex» no se reconoce:</strong> esa ventana todavía no conoce la carpeta de instalación. Abre una ventana nueva de PowerShell. Si el error sigue, comprueba que <code>%LOCALAPPDATA%\\Programs\\OpenAI\\Codex\\bin</code> está en el PATH de tu usuario. Con npm, la carpeta que hay que mirar es la que devuelve <code>npm config get prefix</code>.',
            '<strong>«npm» no se reconoce:</strong> Node.js no está instalado o no está en tu PATH. Instala Node.js LTS y abre un terminal nuevo, o usa el instalador de PowerShell, que no necesita npm.',
            '<strong>Codex abre una versión antigua.</strong> Revisa la primera coincidencia y ejecuta <code>codex --version</code> en esa terminal. Si usas WSL, comprueba también <code>type -a codex</code> y la versión dentro de WSL. Actualiza con el método que instaló la copia activa.',
            '<strong>Errores de permisos en <code>npm install -g</code>:</strong> tu usuario no puede escribir en la carpeta global de npm. Reinstala Node.js con su instalador oficial de Windows, o usa el instalador de PowerShell.',
            '<strong>La configuración del sandbox falla:</strong> la versión <code>elevated</code> necesita un administrador, y algunos equipos de empresa la bloquean. Pide a tu equipo de informática que la apruebe. Mientras tanto, pon <code>sandbox = "unelevated"</code> dentro de <code>[windows]</code> en <code>config.toml</code>, si tu empresa lo permite.',
            '<strong>Codex tiene problemas con rutas o comandos:</strong> lo más probable es que el proyecto espere un shell de Unix. Ejecuta Codex dentro de WSL para ese proyecto.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para cualquier otra cosa, ejecuta <code>codex doctor</code>, que revisa la instalación, el inicio de sesión y la configuración, o busca entre los problemas conocidos del <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="' + link + '">repositorio de Codex</a>.',
        },
      ],
    },
    {
      id: 'varios-terminales-en-windows',
      title: 'Ejecutar varias sesiones de Codex en Windows',
      content: [
        {
          type: 'paragraph',
          text: 'Con un solo terminal, le das una tarea a Codex y esperas. Casi todo el mundo acaba abriendo más pestañas, y enseguida deja de saber qué sesión ha terminado, cuál espera un permiso y qué ha cambiado cada una.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="' + link + '">CodeAgentSwarm</a> es una app de escritorio nativa para Windows, macOS y Linux que ejecuta tu Codex CLI en un espacio de trabajo visual. Ves varios terminales de Codex en paralelo, recibes una notificación cuando un agente termina o necesita algo, buscas en el historial de todas las sesiones y ves en vivo un diff de lo que ha cambiado cada terminal.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/enjambre-de-agentes-codex" class="' + link + '">montar un enjambre de agentes Codex</a>, <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="' + link + '">ejecutar múltiples sesiones de Codex</a> y la visión general del <a href="/es/guias/enjambre-de-agentes-cli-ia" class="' + link + '">enjambre de agentes CLI de IA</a> para cualquier CLI. Si quieres una ventana en lugar de pestañas de terminal, mira la <a href="/es/guias/interfaz-grafica-codex" class="' + link + '">guía de la interfaz gráfica para Codex</a>. ¿Usas un Mac? Mira <a href="/es/guias/codex-cli-en-mac" class="' + link + '">Codex CLI en Mac</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Codex CLI funciona en Windows?',
      answer: 'Sí. OpenAI Codex CLI funciona de forma nativa en Windows de 64 bits, y OpenAI recomienda Windows 11. También puedes ejecutarlo dentro de WSL 2 si tu proyecto necesita Linux. Las dos instalaciones pueden convivir en el mismo PC.',
    },
    {
      question: '¿Cómo instalo Codex CLI en Windows?',
      answer: 'Abre una ventana nueva de PowerShell y ejecuta: powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex". Después abre otra ventana, ejecuta "codex" en la carpeta de un proyecto y elige Sign in with ChatGPT. También funciona "winget install OpenAI.Codex" y, si tienes Node.js, "npm install -g @openai/codex".',
    },
    {
      question: '¿Necesito Node.js para instalar Codex CLI en Windows?',
      answer: 'No. El instalador de PowerShell y winget no lo necesitan. Node.js solo hace falta si instalas Codex con npm.',
    },
    {
      question: '¿Necesito WSL para ejecutar Codex CLI en Windows?',
      answer: 'No. Codex funciona de forma nativa en Windows y tiene su propio sandbox de Windows. Usa WSL 2 cuando tu repositorio ya esté ahí o cuando sus herramientas necesiten Linux.',
    },
    {
      question: '¿Cómo instalo Codex CLI en WSL?',
      answer: 'Abre tu terminal de WSL 2, no PowerShell, y ejecuta "curl -fsSL https://chatgpt.com/codex/install.sh | sh". No necesita Node.js. Después abre otro terminal de WSL, ejecuta "codex" dentro de la carpeta de tu proyecto e inicia sesión. Si todavía no tienes WSL, ejecuta antes "wsl --install" en PowerShell como administrador. Codex no admite WSL 1 desde la versión 0.115.',
    },
    {
      question: '¿Cómo actualizo Codex CLI en Windows?',
      answer: 'Ejecuta "codex update" si lo instalaste con el instalador de PowerShell o con npm. Si usaste winget, ejecuta "winget upgrade OpenAI.Codex". "codex --version" muestra la versión instalada.',
    },
    {
      question: '¿Puedo ejecutar varias sesiones de Codex a la vez en Windows?',
      answer: 'Sí. Cada sesión de Codex CLI es su propio proceso, así que puedes abrir varios terminales y ejecutar codex en cada uno. CodeAgentSwarm es una app de escritorio nativa para Windows que los muestra en un solo espacio de trabajo, con notificaciones, historial buscable y diffs en vivo.',
    },
    {
      question: '¿CodeAgentSwarm funciona en Windows?',
      answer: 'Sí. CodeAgentSwarm es una app de escritorio nativa para Windows (x64 y ARM64), macOS y Linux. Usa tu instalación de Codex CLI.',
    },
  ],
}

export default guide
