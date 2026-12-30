import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'antigravity-cli-en-windows',
    locale: 'es',
    title: 'Cómo instalar Antigravity CLI en Windows (nativo o WSL)',
    metaTitle: 'Instalar Antigravity CLI (agy) en Windows: PowerShell o WSL',
    metaDescription: 'Instala Antigravity CLI (agy) en Windows con un comando de PowerShell o CMD. Inicia sesión, actualízalo, arregla «agy no se reconoce» y elige nativo o WSL.',
    intro: `Antigravity CLI funciona de forma nativa en Windows. Abre PowerShell, ejecuta "irm https://antigravity.google/cli/install.ps1 | iex", escribe "agy" en la carpeta de tu proyecto e inicia sesión con tu cuenta de Google. Es un solo programa, así que no tienes que instalar antes Node.js, Python ni WSL.

En esta guía vemos los comandos de instalación para PowerShell y el símbolo del sistema, el primer inicio de sesión, las actualizaciones y los errores más habituales en Windows. También te ayudamos a elegir entre Windows nativo y WSL y te decimos dónde guarda sus archivos.

Cuando agy esté funcionando, te enseñamos a tener varias sesiones de Antigravity trabajando a la vez en el mismo PC.`,
    ctaText: 'Abre Antigravity y Codex en la misma ventana en Windows. Sigue el estado de cada tarea, mira qué sesión necesita ayuda y comprueba los archivos que cambió cada agente.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'Windows'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-on-windows',
    relatedSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Respuesta rápida: instala Antigravity CLI en Windows',
      content: [
        {
          type: 'callout',
          variant: 'tip',
          content: 'Respuesta rápida: abre PowerShell, pega el comando de instalación y pulsa Intro. No hace falta abrirlo como administrador. Cuando termine, abre una ventana nueva de PowerShell y ejecuta <code>agy --version</code>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `# Instalador oficial, desde PowerShell
irm https://antigravity.google/cli/install.ps1 | iex

# En una ventana nueva: compruébalo y arráncalo dentro de un proyecto
agy --version
cd C:\\dev\\mi-proyecto
agy`,
        },
        {
          type: 'paragraph',
          text: 'Si usas el símbolo del sistema (CMD), ejecuta este otro comando:',
        },
        {
          type: 'code',
          language: 'cmd',
          code: 'curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd',
        },
        {
          type: 'paragraph',
          text: 'Los dos comandos salen de la <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noopener noreferrer" class="' + link + '">página de primeros pasos de Google</a>, comprobados el 29 de diciembre de 2026. Para los comandos de agy del día a día en cualquier sistema, lee <a href="/es/guias/como-usar-antigravity-cli" class="' + link + '">Cómo usar Antigravity CLI</a>.',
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
            'Windows 10 u 11 de 64 bits, con procesador x64 o ARM64. El instalador detecta el tuyo y descarga la versión que le corresponde.',
            'PowerShell o el símbolo del sistema. Los dos vienen con Windows.',
            'Una cuenta de Google. El plan gratuito y Google AI Plus tienen límites semanales. Pro de pago y Ultra tienen un límite de cinco horas y otro semanal. <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara los planes y precios</a>.',
            'Windows 11 24H2 con la actualización de agosto de 2026 o una posterior, solo si quieres el sandbox del terminal y el modo <code>auto</code>. En versiones anteriores agy funciona, pero no los ofrece.',
          ],
        },
      ],
    },
    {
      id: 'que-hace-el-instalador',
      title: 'Qué hace el instalador',
      content: [
        {
          type: 'paragraph',
          text: 'El script descarga la versión para tu procesador, comprueba su suma SHA-512, copia <code>agy.exe</code> en <code>%LOCALAPPDATA%\\agy\\bin</code> y añade esa carpeta al PATH de tu usuario. Una ventana que ya estaba abierta conserva el PATH antiguo, así que abre una nueva antes de escribir <code>agy</code>.',
        },
        {
          type: 'paragraph',
          text: 'Si vuelves a lanzar el instalador con agy ya instalado, se para con un aviso, porque el CLI se actualiza solo. Para reinstalarlo desde cero, borra antes el programa:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Remove-Item "$env:LOCALAPPDATA\\agy\\bin\\agy.exe" -Force
irm https://antigravity.google/cli/install.ps1 | iex`,
        },
        {
          type: 'paragraph',
          text: 'Tus ajustes y tus conversaciones están en otra carpeta, así que al reinstalar se conservan.',
        },
      ],
    },
    {
      id: 'primer-arranque',
      title: 'Primer arranque e inicio de sesión',
      content: [
        {
          type: 'list',
          items: [
            'Abre un terminal en la carpeta de tu proyecto y ejecuta <code>agy</code>. La primera vez te pregunta los colores, el modo de pantalla y si confías en esa carpeta.',
            'Elige <strong>Continue with Google</strong> y termina en el navegador. Si ya habías entrado en la app de escritorio de Antigravity, agy usa la misma sesión.',
            'Para comprobar la cuenta desde cualquier terminal, ejecuta <code>agy login --status</code>. Para cerrar sesión, <code>agy logout</code>. Windows guarda la sesión en el Administrador de credenciales.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'clave-api-gemini',
          text: 'Usar una API key de Gemini',
        },
        {
          type: 'paragraph',
          text: 'Si usas facturación por API, configura <code>"modelProvider": "gemini"</code> en <code>%USERPROFILE%\\.gemini\\antigravity-cli\\settings.json</code>. Carga <code>GEMINI_API_KEY</code> en la sesión actual de PowerShell desde tu gestor de secretos. Este comando comprueba si la variable tiene un valor sin mostrarlo. No valida la clave.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'if ($env:GEMINI_API_KEY) { "Clave presente" } else { "Falta la clave" }',
        },
      ],
    },
    {
      id: 'actualizar-agy',
      title: 'Actualizar Antigravity CLI en Windows',
      content: [
        {
          type: 'paragraph',
          text: 'El CLI se actualiza solo en segundo plano. Para actualizarlo ahora, o para saber qué versión tienes, usa estos comandos:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `agy update
agy --version
agy changelog`,
        },
        {
          type: 'paragraph',
          text: 'Si prefieres decidir tú cuándo se actualiza, ejecuta <code>setx AGY_CLI_DISABLE_AUTO_UPDATE true</code> y abre un terminal nuevo.',
        },
      ],
    },
    {
      id: 'errores-habituales',
      title: 'Errores habituales en Windows y cómo arreglarlos',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'agy-no-se-reconoce',
          text: '«agy» no se reconoce',
        },
        {
          type: 'paragraph',
          text: 'Si PowerShell indica que «agy no se reconoce» o CMD no encuentra el comando, abre una ventana nueva de PowerShell y ejecuta estas dos comprobaciones. El PATH se queda como estaba.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command -Name agy -All -ErrorAction SilentlyContinue | Select-Object CommandType, Source
Test-Path -LiteralPath "$env:LOCALAPPDATA\\agy\\bin\\agy.exe" -PathType Leaf`,
        },
        {
          type: 'paragraph',
          text: 'Si no hay coincidencias y la comprobación devuelve <code>True</code>, el ejecutable existe. Usa la corrección del PATH de usuario que sigue y abre otra terminal. Si devuelve <code>False</code>, comprueba primero dónde se instaló. Si aparecen varias rutas, puedes <a href="/es/guias/como-usar-antigravity-cli#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">interpretar los dos resultados</a> antes de cambiar nada.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$binDir = "$env:LOCALAPPDATA\\agy\\bin"
$userPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
if (($userPath -split ";") -notcontains $binDir) {
    [System.Environment]::SetEnvironmentVariable("Path", (("$userPath".TrimEnd(";"), $binDir | Where-Object { $_ }) -join ";"), "User")
}`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'acceso-denegado',
          text: '«Acceso denegado» durante la instalación',
        },
        {
          type: 'paragraph',
          text: 'Microsoft Defender puede bloquear el comando de una línea, porque descarga un script y lo ejecuta al momento. Lo vimos en Windows 11 en agosto de 2026, cuando otro programa lanzaba el comando. Deja Defender activado y guarda antes el script en un archivo. Google documenta esa misma forma para instalar con opciones:',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'irm https://antigravity.google/cli/install.ps1 -OutFile install.ps1; powershell -ExecutionPolicy Bypass -File .\\install.ps1; del install.ps1',
        },
        {
          type: 'heading',
          level: 3,
          id: 'otros-errores',
          text: 'Errores de actualización y de API key',
        },
        {
          type: 'list',
          items: [
            '<strong>«Another background updater process is already active» (update.lock).</strong> Comprueba si hay una actualización en curso. Deja que termine y vuelve a intentarlo una vez. Si el aviso continúa, revisa los permisos de escritura y los pasos de Google para un bloqueo antiguo.',
            '<strong>agy no hace caso a tu API key:</strong> falta <code>modelProvider</code> en <code>settings.json</code>, o la clave está en un archivo <code>.env</code>, que agy no lee.',
            '<strong>agy se cierra al arrancar porque falta <code>GEMINI_API_KEY</code>:</strong> define la variable, o quita <code>modelProvider</code> para volver a entrar con tu cuenta de Google.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Google explica más casos en su <a href="https://antigravity.google/docs/cli/troubleshooting" target="_blank" rel="noopener noreferrer" class="' + link + '">página de solución de problemas del CLI</a>.',
        },
      ],
    },
    {
      id: 'nativo-o-wsl',
      title: 'Windows nativo o WSL: cuál elegir',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta agy en el mismo lado que tu código. Si el proyecto está en tu disco de Windows, usa la versión nativa. Si está en el sistema de archivos Linux de WSL, instala agy dentro de WSL.',
        },
        {
          type: 'table',
          headers: ['', 'Windows nativo', 'WSL'],
          rows: [
            ['Tu código está en', '<code>C:\\dev\\mi-proyecto</code>', '<code>~/mi-proyecto</code>'],
            ['Va bien para', '.NET, PowerShell y otras herramientas de Windows', 'Docker, make y scripts escritos para Linux'],
            ['Instalador', '<code>install.ps1</code> o <code>install.cmd</code>', '<code>install.sh</code>'],
            ['Ajustes e historial', '<code>%USERPROFILE%\\.gemini</code>', '<code>~/.gemini</code> dentro de WSL'],
          ],
          caption: 'Antigravity CLI en Windows nativo y dentro de WSL.',
        },
        {
          type: 'paragraph',
          text: 'Trabajar entre los dos lados es lento. Cada archivo que un programa de Windows lee de WSL, o que WSL lee de <code>/mnt/c</code>, pasa por una capa de traducción, y un agente lee muchos archivos. Las herramientas que vigilan archivos también pueden perderse cambios hechos en el otro lado.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Dentro de tu terminal de WSL
curl -fsSL https://antigravity.google/cli/install.sh | bash`,
        },
        {
          type: 'paragraph',
          text: 'Dentro de WSL, sigue la <a href="/es/guias/antigravity-cli-en-linux" class="' + link + '">guía de Antigravity CLI en Linux</a> para el llavero y el inicio de sesión.',
        },
      ],
    },
    {
      id: 'donde-viven-los-ficheros',
      title: 'Dónde guarda Antigravity CLI sus archivos en Windows',
      content: [
        {
          type: 'table',
          headers: ['Qué', 'Dónde'],
          rows: [
            ['Programa', '<code>%LOCALAPPDATA%\\agy\\bin\\agy.exe</code>'],
            ['Ajustes', '<code>%USERPROFILE%\\.gemini\\antigravity-cli\\settings.json</code>'],
            ['Conversaciones', 'La carpeta <code>%USERPROFILE%\\.gemini\\antigravity-cli</code>'],
            ['Instrucciones para todos los proyectos', '<code>%USERPROFILE%\\.gemini\\GEMINI.md</code>'],
            ['Inicio de sesión', 'Administrador de credenciales de Windows'],
          ],
          caption: 'Archivos de Antigravity CLI en Windows nativo.',
        },
        {
          type: 'paragraph',
          text: 'Windows nativo y WSL tienen cada uno su carpeta <code>.gemini</code>. Una conversación que empezaste en WSL no aparece en Windows nativo, y al revés pasa lo mismo. Sigue guardada: abre agy en el lado donde la empezaste. La <a href="/es/guias/historial-conversaciones-antigravity" class="' + link + '">guía del historial de conversaciones</a> explica cómo encontrar y retomar sesiones antiguas.',
        },
      ],
    },
    {
      id: 'trampas-de-rutas',
      title: 'Carpetas que dan problemas',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Carpetas de red.</strong> Las rutas como <code>\\\\wsl$\\Ubuntu\\home\\tu\\proyecto</code> o <code>\\\\servidor\\recurso</code> no tienen letra de unidad. CMD no las acepta como carpeta actual, y otras herramientas fallan con mensajes confusos. Trabaja en una carpeta local, o dale una letra a la carpeta de red con <code>net use</code>.',
            '<strong>Rutas largas.</strong> Muchos programas de Windows se paran en 260 caracteres si no activas las rutas largas. Una carpeta <code>node_modules</code> profunda dentro de <code>C:\\Users\\tu\\Documents</code> llega enseguida. Una carpeta corta como <code>C:\\dev</code> evita el problema.',
          ],
        },
      ],
    },
    {
      id: 'indicador-de-cuota',
      title: '¿Por qué la cuota en Windows aparece vacía o desactualizada?',
      content: [
        {
          type: 'paragraph',
          text: 'Con una cuenta personal de Google, ejecuta <code>agy login --status</code> y <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors"><code>agy usage</code></a> en el mismo entorno de PowerShell o WSL donde trabajas. Compara el grupo de modelos y la hora de renovación con <code>/usage</code> en la sesión activa. Si ves los dos límites, <a href="/es/guias/planes-y-precios-de-antigravity#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">comprueba qué cuota se agotará antes</a>. Para una clave de la API de Gemini, consulta Google AI Studio.',
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0, si ninguno de los servicios locales de Antigravity responde, la aplicación puede solicitar el informe de la CLI. Guarda durante tres minutos el resultado correcto de esa consulta alternativa. Para ver el saldo justo después de una tarea larga, consulta la CLI. Si solo encuentras <code>agy</code> en WSL, revisa por separado la instalación de Windows.',
        },
      ],
    },
    {
      id: 'windows-en-arm',
      title: 'Windows en ARM',
      content: [
        {
          type: 'paragraph',
          text: 'Google publica una versión ARM64 y el instalador la elige por ti. Los errores en estos equipos suelen venir del proyecto: una dependencia con código nativo, como SQLite para Node.js, puede haber instalado su versión x64. El error nombra ese módulo y no menciona el procesador. Instala la versión ARM64 de Node.js, o del lenguaje que uses, y vuelve a instalar las dependencias del proyecto.',
        },
      ],
    },
    {
      id: 'varias-sesiones',
      title: 'Tener varias sesiones de Antigravity en Windows',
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
          text: 'En CodeAgentSwarm para Windows, comprueba que las dos sesiones apuntan a las carpetas adecuadas antes de asignar el trabajo. Busca una tarea anterior por los títulos locales disponibles de Antigravity en CodeAgentSwarm 2.6.0. Si recuerdas una palabra del mensaje, <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">consulta qué agentes permiten buscar por contenido</a>.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="' + link + '">ejecutar varias sesiones de Antigravity CLI</a> o montar <a href="/es/guias/enjambre-de-agentes-antigravity" class="' + link + '">un enjambre de agentes de Antigravity</a> donde cada agente trabaja en su propio worktree de git. Para tus otros equipos hay guías de <a href="/es/guias/antigravity-cli-en-mac" class="' + link + '">Mac</a> y <a href="/es/guias/antigravity-cli-en-linux" class="' + link + '">Linux</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo Antigravity CLI en Windows?',
      answer: 'Abre PowerShell y ejecuta "irm https://antigravity.google/cli/install.ps1 | iex". Después abre una ventana nueva de PowerShell y escribe "agy" en la carpeta de tu proyecto. En el símbolo del sistema, ejecuta "curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd".',
    },
    {
      question: '¿Antigravity CLI funciona en Windows 10?',
      answer: 'Sí, en Windows 10 y 11 de 64 bits. El sandbox del terminal, y el modo auto que depende de él, necesitan Windows 11 24H2 con la actualización de agosto de 2026 o una posterior.',
    },
    {
      question: '¿Necesito WSL o Node.js para usar Antigravity CLI?',
      answer: 'No. El CLI es un solo programa de Windows. WSL es útil cuando tu código y tus herramientas ya están ahí. En ese caso, instala agy dentro de WSL con el comando de Linux.',
    },
    {
      question: '¿Por qué Windows dice que agy no se reconoce?',
      answer: 'Abre otra ventana de PowerShell y usa Get-Command agy -All. Si no encuentra nada, busca agy.exe en la carpeta de instalación. Añade esa carpeta al PATH del usuario solo si el archivo está ahí.',
    },
    {
      question: '¿Cómo actualizo Antigravity CLI en Windows?',
      answer: 'Se actualiza solo en segundo plano. Ejecuta "agy update" para actualizarlo ahora y "agy --version" para ver la versión instalada.',
    },
    {
      question: '¿Dónde guarda Antigravity CLI sus archivos en Windows?',
      answer: 'El programa está en %LOCALAPPDATA%\\agy\\bin. Los ajustes y las conversaciones están en %USERPROFILE%\\.gemini\\antigravity-cli. WSL tiene su propia carpeta .gemini, separada de la de Windows.',
    },
    {
      question: '¿Por qué desaparece mi historial de Antigravity al cambiar entre WSL y Windows?',
      answer: 'Cada lado tiene su propia carpeta .gemini, así que una sesión que empezaste en WSL no aparece en Windows. Sigue guardada. Abre agy en el lado donde la empezaste.',
    },
    {
      question: '¿Puedo tener varias sesiones de Antigravity a la vez en Windows?',
      answer: 'Sí. Abre cada sesión en la carpeta de su proyecto. En Windows, CodeAgentSwarm permite ver varias terminales en paralelo, cada una con su estado y con avisos de escritorio.',
    },
  ],
}

export default guide
