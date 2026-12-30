import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-en-linux',
    locale: 'es',
    title: 'Cómo instalar OpenCode en Linux, de Ubuntu a Arch',
    metaTitle: 'Instalar OpenCode en Linux (Ubuntu, Debian, Fedora y Arch)',
    metaDescription: 'Instala OpenCode 2 en Linux con el script oficial, npm o el paquete de AUR en Arch. Elige el binario, revisa el PATH y abre tu primera sesión.',
    intro: `En Ubuntu, Debian y Fedora, el <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">instalador de OpenCode 2</a> elige el binario de Linux para tu equipo. Si ya usas npm, también puedes ejecutar <code>npm install -g @opencode/cli</code>. En Arch, <a href="#gestores-de-paquetes" class="text-neon-cyan hover:text-neon-purple transition-colors">consulta el paquete de AUR</a> si prefieres gestionar las actualizaciones desde allí.

Si buscas un .deb, .rpm o AppImage, los encontrarás entre las <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">descargas de OpenCode Desktop</a>, la aplicación gráfica.`,
    ctaText: 'Con CodeAgentSwarm para Linux puedes ver cómo avanza OpenCode en un proyecto mientras se ejecutan las pruebas de otro. Elige el .deb para Ubuntu o Debian, o la AppImage para Fedora o Arch.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-on-linux',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Instala la CLI en Ubuntu, Debian o Fedora',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza con <code>type -a opencode</code>. Si ya hay una copia, comprueba <code>opencode --version</code>. En un equipo nuevo con Bash y curl, revisa el <a href="https://opencode.ai/v2/install" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">instalador oficial</a> antes de ejecutarlo con tu usuario habitual.',
        },
        { type: 'code', language: 'bash', code: 'curl -fsSL https://opencode.ai/v2/install | bash' },
        {
          type: 'paragraph',
          text: 'Abre otra terminal para que cargue los cambios del PATH. El primer comando muestra qué copia se abrirá. El segundo debería indicar una versión 2.x.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version`,
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Si vienes de la versión 1, el script sustituye el binario antiguo. Si lo instalaste con un gestor de paquetes, quita primero ese paquete. Conserva una copia de la configuración y las conversaciones y revisa la <a href="https://opencode.ai/docs/migrate-v1/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">migración de los complementos</a>.',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Comprueba el procesador y la biblioteca de C',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
ldd --version`,
        },
        {
          type: 'paragraph',
          text: 'Si descargas el binario a mano, elige x64 para <code>x86_64</code> y ARM64 para <code>aarch64</code>. Las <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">descargas de la CLI para Linux</a> separan glibc y musl. Ubuntu, Debian, Fedora y Arch suelen usar glibc. En Alpine suele corresponder musl. Confírmalo con la salida de los comandos.',
        },
        {
          type: 'paragraph',
          text: 'Si tu procesador x64 carece de AVX2, busca la variante baseline. OpenCode sigue necesitando SSE4.2 y POPCNT. El instalador y npm comprueban estos requisitos.',
        },
      ],
    },
    {
      id: 'gestores-de-paquetes',
      title: 'Instala con npm o desde AUR en Arch Linux',
      content: [
        {
          type: 'paragraph',
          text: 'Si ya gestionas herramientas con npm, instala <code>@opencode/cli</code>. En la posinstalación elige el binario. En el paquete 2.7.0 que revisamos, las opciones de Linux distinguen entre x64 y ARM64, glibc y musl, e incluyen una variante básica para procesadores x64 antiguos. Si aún ves 1.x, <a href="#que-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">comprueba qué ejecutable se inicia</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `npm install -g @opencode/cli
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'En Arch Linux, la <a href="https://opencode.ai/docs/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">página de instalación de OpenCode</a> indica el paquete <code>opencode-beta</code> de AUR para la versión 2. Si usas paru, revisa las instrucciones de compilación del paquete antes de instalarlo.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `paru -S opencode-beta
opencode --version`,
        },
        {
          type: 'paragraph',
          text: 'Si usas Ubuntu o Debian dentro de Windows, la <a href="/es/guias/opencode-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de WSL</a> te ayuda a identificar qué ejecutable ha encontrado tu terminal.',
        },
      ],
    },
    {
      id: 'que-opencode',
      title: '¿Por qué la terminal sigue mostrando 1.x después de instalar con npm?',
      content: [
        {
          type: 'paragraph',
          text: 'Haz estas comprobaciones en la sesión de Bash que usas para el proyecto. Verás el orden de búsqueda, los paquetes globales de npm y la política de instalación. Omite las líneas de npm si usas un binario independiente.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a opencode
opencode --version
npm prefix -g
npm ls -g --depth=0 @opencode/cli opencode-ai
npm config get ignore-scripts`,
        },
        {
          type: 'list',
          items: [
            '<strong>Dos rutas.</strong> Imagina que <code>~/.opencode/bin/opencode</code> aparece antes que <code>/usr/local/bin/opencode</code> y npm indica <code>/usr/local</code>. La primera copia puede seguir mostrando 1.x aunque npm haya instalado 2.x en la segunda carpeta. Comprueba cada ejecutable de confianza por su ruta completa.',
            '<strong>Solo el paquete anterior.</strong> <code>opencode-ai</code> pertenece a la rama 1.x. Revisa la migración antes de sustituir la versión que usas. Repite la comprobación en una terminal nueva.',
            '<strong>Scripts desactivados.</strong> Si npm indica <code>true</code>, puede haberse omitido la selección del binario. Elige un método permitido entre las <a href="https://opencode.ai/docs/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">opciones de instalación de OpenCode</a>. Revisa la distribución y la CPU antes de elegir un binario independiente.',
          ],
        },
        {
          type: 'paragraph',
          text: 'En WSL, una ruta bajo <code>/mnt/c/</code> puede señalar la instalación de Windows. Si buscas un chat, comprueba el usuario de Linux y la carpeta original del proyecto y consulta <a href="/es/guias/historial-conversaciones-opencode#historial-buscable-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">el historial de OpenCode 1 y 2 en CodeAgentSwarm</a>.',
        },
      ],
    },
    {
      id: 'primer-arranque-y-login',
      title: 'Conecta un proveedor desde el proyecto',
      content: [
        {
          type: 'paragraph',
          text: 'Abre una terminal en el repositorio. Confirma la carpeta con <code>pwd</code> y arranca <code>opencode</code>. Escribe <code>/connect</code> en la interfaz para configurar un proveedor. Con <code>/models</code> podrás elegir un modelo disponible en esa cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Prueba con «¿Qué comando ejecuta una sola prueba unitaria en este proyecto? Indícame el archivo que lo define». Si puedes verificar la ruta, sabes que el modelo ve el proyecto. Consulta los <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">precios de OpenCode</a> antes de lanzar tareas largas.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Qué revisar si falta el comando o se abre otra versión',
      content: [
        {
          type: 'table',
          headers: ['Síntoma', 'Primera comprobación'],
          rows: [
            [
              '<code>opencode: command not found</code>',
              'Abre otra terminal. Compara <code>echo "$PATH"</code> con la carpeta que indicó el instalador. Con npm en Linux, busca el subdirectorio bin dentro de la ruta que devuelve <code>npm prefix -g</code>.',
            ],
            [
              'Sigue apareciendo la versión 1.x',
              'Con <code>type -a opencode</code> localiza los ejecutables y comprueba qué paquete instaló el primero.',
            ],
            [
              'El archivo existe, pero aparece «No such file or directory»',
              'Compara <code>uname -m</code> y <code>ldd --version</code> con el binario elegido. Puede faltar el cargador que necesita el ejecutable.',
            ],
            [
              'Arranca la CLI, pero falla un modelo',
              'Comprueba el proveedor y el modelo con <code>/models</code>. Confirma que tu cuenta tenga acceso.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si la CLI sigue sin arrancar, consulta la <a href="https://opencode.ai/docs/troubleshooting/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">guía de problemas de OpenCode</a> antes de tocar los archivos de configuración.',
        },
      ],
    },
    {
      id: 'varias-sesiones-en-linux',
      title: 'Abre dos sesiones en Linux sin mezclar los cambios',
      content: [
        {
          type: 'paragraph',
          text: 'Si vas a hacer dos cambios en el mismo repositorio, <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">crea un worktree por sesión</a>. Deja una terminal en cada directorio. En <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, abre las dos carpetas y comprueba el nombre del proyecto antes de aprobar un cambio.',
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
      title: 'Vuelve a la sesión',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta <code>opencode session list</code> desde el repositorio para <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">retomar una sesión anterior</a>. Si en la otra terminal usas <a href="/es/guias/claude-code-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> o <a href="/es/guias/codex-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, comprueba esa CLI por separado en el directorio donde vayas a trabajar.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo OpenCode en Ubuntu sin Node.js?',
      answer: 'Usa el script oficial de Linux con Bash y curl o descarga el binario para tu procesador y biblioteca de C. Abre otra terminal y ejecuta opencode --version.',
    },
    {
      question: '¿Qué elijo entre .deb, RPM y AppImage?',
      answer: 'Esos formatos instalan OpenCode Desktop. La CLI tiene su propio instalador y binarios. Para descargar la aplicación CodeAgentSwarm, elige .deb en Ubuntu o Debian y AppImage en Fedora o Arch.',
    },
    {
      question: '¿Qué paquete de OpenCode busco en Arch?',
      answer: 'Las instrucciones de OpenCode 2 indican opencode-beta en AUR. Comprueba la versión instalada y usa type -a opencode para detectar si hay un ejecutable anterior en el PATH.',
    },
  ],
}

export default guide
