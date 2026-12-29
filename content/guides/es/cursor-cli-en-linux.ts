import type { Guide } from '../types'

const link = 'text-neon-cyan hover:text-neon-purple transition-colors'

export const guide: Guide = {
  meta: {
    slug: 'cursor-cli-en-linux',
    locale: 'es',
    title: 'Cómo instalar Cursor CLI (Cursor Agent) en Linux',
    metaTitle: 'Instalar Cursor CLI en Linux y comprobar cursor-agent',
    metaDescription: 'Instala Cursor Agent en Linux o WSL, comprueba la ruta e inicia sesión por SSH. Qué revisar si agent abre Grok o no aparece el comando acp.',
    intro: 'Si buscas la CLI de Cursor compatible con <code>cursor-agent acp</code>, comprueba primero a qué programa apunta el comando. En Linux tanto Cursor como el instalador unificado de Grok pueden crear <code>~/.local/bin/cursor-agent</code>.',
    ctaText: 'Sigue una tarea de Cursor Agent y otra CLI en Linux con los cambios de cada sesión a la vista.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'cursor-cli-on-linux',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Instala Cursor Agent en Ubuntu, Debian, Fedora o WSL',
      content: [
        {
          type: 'paragraph',
          text: 'Para usar la nueva terminal independiente tras el cambio de Cursor, consulta <a href="/es/guias/grok-build-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build en Linux</a>. Si el proyecto requiere Cursor Agent, revisa primero tu terminal. En un equipo nuevo es normal que falten comandos.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'type -a grok cursor-agent agent',
        },
        {
          type: 'paragraph',
          text: 'Si falta Cursor Agent, revisa el <a href="https://cursor.com/install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador de Cursor</a>. El comando ejecuta un script descargado que sustituye los enlaces de <code>agent</code> y <code>cursor-agent</code> en tu directorio de usuario.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://cursor.com/install | bash',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Comprueba la arquitectura y el PATH',
      content: [
        {
          type: 'paragraph',
          text: 'El instalador elige una versión x64 o ARM64. Necesitas Bash, curl y tar. Abre otra terminal con el mismo usuario y comprueba el equipo y el lanzador.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
command -v cursor-agent
ls -l "$HOME/.local/bin/cursor-agent"`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si el archivo existe pero el comando falla, prueba <code>export PATH="$HOME/.local/bin:$PATH"</code> en esa terminal. Revisa la ruta antes de guardar el cambio.',
        },
      ],
    },
    {
      id: 'agent-o-cursor-agent',
      title: '¿Por qué agent y cursor-agent abren programas distintos?',
      content: [
        {
          type: 'paragraph',
          text: 'El <a href="https://x.ai/cli/unified/install.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">script unificado de Grok</a> puede enlazar <code>cursor-agent</code> a <code>agent-host</code> si el nombre está libre. El de Cursor lo enlaza a una versión en <code>~/.local/share/cursor-agent</code>. Un alias u otro directorio pueden tener prioridad.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `readlink -f "$HOME/.local/bin/cursor-agent"
cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'Si usas el <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Chat de Cursor Agent</a>, busca <code>acp</code> en la ayuda. Comprueba por separado si puedes reanudar una sesión concreta.',
        },
      ],
    },
    {
      id: 'primer-arranque-y-login',
      title: 'Inicia sesión en local o por SSH',
      content: [
        {
          type: 'paragraph',
          text: 'En el escritorio de Linux, inicia sesión con el navegador y comprueba la cuenta activa.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `cursor-agent login
cursor-agent status`,
        },
        {
          type: 'paragraph',
          text: 'Por SSH, pide a Cursor Agent que muestre la URL de acceso. Abre tú el enlace en un dispositivo de confianza.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'NO_OPEN_BROWSER=1 cursor-agent login',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Si una tarea desatendida usa una clave de Cursor, pasa <code>CURSOR_API_KEY</code> desde el gestor de secretos de CI. Evita guardar claves y enlaces de acceso en los registros.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Soluciona los problemas de arranque',
      content: [
        {
          type: 'table',
          headers: ['Síntoma', 'Qué comprobar'],
          rows: [
            ['Falta el comando por SSH', 'Ejecuta <code>command -v cursor-agent</code> desde SSH. El PATH puede cambiar al iniciar sesión.'],
            ['Arquitectura no compatible', 'Revisa <code>uname -m</code>. El script de Cursor elige versiones x86_64 o aarch64.'],
            ['Cuenta incorrecta', 'Ejecuta <code>cursor-agent status</code> con el usuario que ejecuta la tarea.'],
            ['Una actualización cambió el comando', 'Compara la ruta con la última versión que funcionaba y revisa <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">los dos canales de actualización</a> antes de tocar nada más.'],
          ],
        },
      ],
    },
    {
      id: 'varias-sesiones-en-linux',
      title: 'Varias sesiones de Cursor Agent en Linux',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba con una sesión que edite un test que falla y otra que revise el último commit. Da a la que edita su propio directorio de trabajo.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="' + link + '">CodeAgentSwarm</a> es una app de escritorio pensada justo para eso, y ya funciona en Linux como .deb (Ubuntu, Debian y derivadas) o AppImage (Fedora y la mayoría de las demás distros), en x64 y ARM64. Pone varias sesiones de agentes una al lado de otra y añade notificaciones cuando una termina o necesita algo, historial buscable de todas las sesiones y un diff en tiempo real de lo que ha cambiado cada una. Puedes combinar Cursor Agent con Claude Code, Codex y otros agentes en la misma ventana.',
        },
        {
          type: 'paragraph',
          text: 'Siguientes pasos: la <a href="/es/guias/enjambre-de-agentes-cursor-cli" class="' + link + '">guía del enjambre de agentes con Cursor CLI</a> y la <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="' + link + '">guía de Cursor Agent CLI con ACP</a>, que explica cómo funciona el Chat con Cursor.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Antes de automatizar una tarea',
      content: [
        {
          type: 'paragraph',
          text: 'Anota el lanzador y la versión comprobados junto a la configuración de la tarea. Tras una actualización, repite la prueba con la cuenta que la ejecutará.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo Cursor CLI en Ubuntu?',
      answer: 'Para Cursor Agent, revisa cursor.com/install y ejecútalo con Bash como usuario normal. Comprueba el enlace de ~/.local/bin y ejecuta cursor-agent login.',
    },
    {
      question: '¿Y si cursor-agent abre Grok?',
      answer: 'Consulta type -a cursor-agent y resuelve el enlace con readlink -f. El instalador unificado puede enlazar el nombre libre cursor-agent a agent-host.',
    },
    {
      question: '¿Puedo acceder sin navegador en el servidor?',
      answer: 'En Cursor Agent, prueba NO_OPEN_BROWSER=1 cursor-agent login. Abre el enlace de acceso en un dispositivo propio de confianza.',
    },
  ],
}

export default guide
