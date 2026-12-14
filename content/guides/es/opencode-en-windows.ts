import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-en-windows',
    locale: 'es',
    title: 'Cómo instalar OpenCode en Windows con PowerShell o WSL',
    metaTitle: 'Instalar OpenCode en Windows con PowerShell o WSL',
    metaDescription: 'Instala la CLI de OpenCode 2 con npm en Windows o dentro de WSL. Comprueba qué ejecutable se abre, corrige el PATH y conecta tu primer modelo.',
    intro: `Si compilas y pruebas tu proyecto en Windows, abre PowerShell y ejecuta <code>npm install -g @opencode/cli</code> para instalar OpenCode 2. Si pasas las pruebas en Ubuntu, <a href="#instalacion-wsl" class="text-neon-cyan hover:text-neon-purple transition-colors">instala la CLI de Linux dentro de WSL</a>.

Si ya tienes OpenCode, comprueba primero <code>opencode --version</code>. Las versiones 1 y 2 usan el mismo comando.`,
    ctaText: 'Cuando OpenCode funcione en PowerShell, abre dos proyectos a la vez en CodeAgentSwarm para Windows. Verás qué sesión te pide permiso mientras la otra sigue trabajando.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Windows'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-14',
    alternateSlug: 'opencode-on-windows',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'respuesta-rapida',
      title: 'Qué versión de OpenCode necesitas',
      content: [
        {
          type: 'table',
          headers: ['Dónde trabajas', 'Qué instalar'],
          rows: [
            ['PowerShell con npm', 'El paquete <code>@opencode/cli</code> en Windows.'],
            [
              'PowerShell sin Node.js',
              'El binario de Windows x64 o ARM64 del apartado CLI en las <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">descargas de OpenCode</a>.',
            ],
            ['Ubuntu en WSL', 'La CLI de Linux en tu distribución. Guarda el repositorio en tu carpeta personal de Linux.'],
            ['Una interfaz gráfica sin terminal', 'OpenCode Desktop en el apartado Desktop de esa misma página.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Los botones de esta web descargan CodeAgentSwarm, una aplicación para gestionar varios agentes. Los comandos de esta guía instalan OpenCode.',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Comprueba tu entorno en PowerShell',
      content: [
        {
          type: 'paragraph',
          text: 'Abre PowerShell y comprueba si tienes npm y alguna copia de OpenCode en el PATH. Si nunca lo has instalado, la última línea no mostrará nada.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `node --version
npm --version
Get-Command opencode -All -ErrorAction SilentlyContinue`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Si <code>opencode --version</code> devuelve 1.x, guarda una copia de la configuración y las sesiones. Si usaste un gestor de paquetes, quita la versión 1 con ese mismo gestor antes de instalar la 2. Revisa los complementos con la <a href="https://opencode.ai/docs/migrate-v1/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guía de migración</a>.',
        },
      ],
    },
    {
      id: 'instalacion-nativa-paso-a-paso',
      title: 'Instala la CLI de OpenCode en PowerShell',
      content: [
        {
          type: 'paragraph',
          text: 'Con <a href="https://nodejs.org/es/download" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">Node.js y npm</a> instalados, ejecuta estos comandos. npm elige el binario para tu procesador. La última línea debe mostrar una versión 2.x.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `npm install -g @opencode/cli
where.exe opencode
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'Si elegiste el binario, deja el ejecutable en una carpeta del PATH de tu usuario. Abre otra ventana de PowerShell y ejecuta las dos últimas comprobaciones. Puedes prescindir de npm.',
        },
      ],
    },
    {
      id: 'primer-arranque',
      title: 'Conecta un modelo y comprueba el proyecto',
      content: [
        {
          type: 'paragraph',
          text: 'Abre PowerShell en el repositorio. Comprueba la carpeta con <code>Get-Location</code> y ejecuta <code>opencode</code>. Dentro de OpenCode, escribe <code>/connect</code> para elegir el proveedor y <code>/models</code> para seleccionar el modelo.',
        },
        {
          type: 'paragraph',
          text: 'Prueba con «¿Qué archivo define el comando de pruebas de este repositorio? Dame la ruta y el comando sin ejecutarlo». Contrasta la respuesta con el archivo. Si te habla de otro proyecto, comprueba desde qué carpeta abriste OpenCode.',
        },
      ],
    },
    {
      id: 'instalacion-wsl',
      title: 'Instala OpenCode en WSL 2 con Ubuntu',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta <code>wsl --list --verbose</code> en PowerShell. Si falta Ubuntu, sigue la <a href="https://learn.microsoft.com/es-es/windows/wsl/install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guía de WSL de Microsoft</a> y abre Ubuntu. Ejecuta este bloque dentro de Linux. La primera línea indica si WSL ya ve una copia de Windows en <code>/mnt/c/</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
uname -m`,
        },
        {
          type: 'paragraph',
          text: 'Para una instalación nueva, usa el <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">instalador oficial de Linux</a> en Ubuntu. Después abre otra terminal de Ubuntu para que cargue los cambios del PATH.',
        },
        { type: 'code', language: 'bash', code: 'curl -fsSL https://opencode.ai/v2/install | bash' },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version
pwd`,
        },
        {
          type: 'paragraph',
          text: 'El primer resultado debe apuntar al ejecutable de Linux. Entra en el proyecto, por ejemplo con <code>cd $HOME/src/tienda</code>, y ejecuta <code>opencode</code>. Si necesitas el binario, consulta <a href="/es/guias/opencode-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode en Linux</a>.',
        },
      ],
    },
    {
      id: 'nativo-vs-wsl',
      title: 'PowerShell o WSL para un mismo repositorio',
      content: [
        {
          type: 'paragraph',
          text: 'Usa el entorno en el que ya compilas el proyecto. Microsoft recomienda <a href="https://learn.microsoft.com/es-es/windows/wsl/filesystems" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guardar los archivos en el mismo sistema que las herramientas</a>. Un proyecto de Windows puede estar en <code>C:\\src\\tienda</code> y uno de Linux en <code>/home/alex/src/tienda</code>. Acceder a la carpeta de Windows desde WSL puede ralentizar las herramientas que recorren miles de archivos.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Si Windows no reconoce opencode o abre otra versión',
      content: [
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command opencode -All
where.exe opencode
npm prefix -g`,
        },
        {
          type: 'list',
          items: [
            '<strong>No encuentra el comando.</strong> Si usaste npm, comprueba que su prefijo global esté en el PATH de usuario de Windows. Vuelve a abrir la terminal tras cambiarlo.',
            '<strong>PowerShell bloquea npm.ps1.</strong> Si tu organización permite npm, prueba <code>npm.cmd --version</code> para comprobar el lanzador de Windows. Conserva la política de ejecución.',
            '<strong>Aparecen dos versiones.</strong> Mira el primer resultado de <code>Get-Command</code>. Es normal que haya varios lanzadores en una carpeta de npm. Revisa las rutas si aparecen carpetas de instalación distintas.',
            '<strong>Solo funciona en WSL.</strong> Cada entorno busca sus propios comandos. Comprueba <code>type -a opencode</code> en Ubuntu y <code>where.exe opencode</code> en Windows.',
          ],
        },
      ],
    },
    {
      id: 'varios-terminales-en-windows',
      title: 'Abre otra sesión en Windows',
      content: [
        {
          type: 'paragraph',
          text: 'Abre otra pestaña de PowerShell y ejecuta <code>opencode</code> en el segundo proyecto. Si ambas sesiones van a editar el mismo repositorio, dale a cada una <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">su propio worktree de Git</a>. En <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, abre las dos carpetas como proyectos y consulta el estado de cada sesión en la vista de lista.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'La vista de lista muestra el proyecto, el agente y el estado de cada sesión. Las tareas son de ejemplo.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Retoma el trabajo',
      content: [
        {
          type: 'paragraph',
          text: 'Desde el mismo proyecto, ejecuta <code>opencode session list</code> para <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">localizar una conversación anterior</a>. Si también usas <a href="/es/guias/claude-code-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> o <a href="/es/guias/codex-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> en Windows, comprueba que cada CLI funcione en la terminal elegida.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Necesito WSL para usar OpenCode en Windows?',
      answer: 'No. La CLI funciona directamente en Windows x64 y ARM64. WSL resulta útil si ya tienes los compiladores, las dependencias y las pruebas en Linux.',
    },
    {
      question: '¿Puedo instalar OpenCode en Windows sin npm?',
      answer: 'Sí. Elige el binario de la CLI de Windows para tu procesador en las descargas oficiales de OpenCode. El instalador de Desktop corresponde a la aplicación gráfica.',
    },
    {
      question: '¿Por qué mi antiguo comando de npm instala otra versión?',
      answer: 'OpenCode 2 usa @opencode/cli. Las guías antiguas pueden mencionar opencode-ai. Comprueba el ejecutable y la versión antes de cambiar de paquete, porque ambas generaciones usan el comando opencode.',
    },
  ],
}

export default guide
