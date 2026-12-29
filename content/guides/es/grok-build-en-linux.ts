import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-en-linux',
    locale: 'es',
    title: 'Cómo instalar Grok Build en Linux e iniciar sesión por SSH',
    metaTitle: 'Instalar Grok Build en Linux y acceder por SSH',
    metaDescription: 'Comprueba CPU y glibc, instala la CLI unificada de Grok Build en Linux e inicia sesión por SSH con un código de dispositivo. Resuelve conflictos de rutas.',
    intro: 'La CLI unificada de Grok Build admite Linux x86_64 y ARM64 con glibc 2.28 o posterior. Comprueba el entorno donde vas a ejecutar el agente, sobre todo si es un contenedor. Por SSH puedes acceder con un código de dispositivo.',
    ctaText: 'Revisa la actividad de tus agentes desde el escritorio de Linux y recibe avisos si esperan una respuesta.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Grok Build', 'Linux'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-on-linux',
    relatedSlug: 'como-usar-grok-build',
  },
  sections: [
    {
      id: 'instalacion-rapida',
      title: 'Instala la CLI de Linux',
      content: [
        {
          type: 'paragraph',
          text: 'Para una instalación nueva, revisa el <a href="https://x.ai/cli/unified/install.sh" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador unificado</a> antes de ejecutarlo con Bash. Si el equipo ya usa Cursor Agent o Grok, lee primero las <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">instrucciones de migración</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://x.ai/cli/unified/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'Abre otra terminal con el mismo usuario y comprueba la versión.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'grok --version',
        },
      ],
    },
    {
      id: 'requisitos',
      title: 'Comprueba la distribución y el contenedor',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `uname -m
getconf GNU_LIBC_VERSION`,
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, <code>x86_64</code> y <code>glibc 2.35</code> cumplen los requisitos de la <a href="https://docs.grok.com/build/overview#install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de instalación oficial</a>. Alpine y otros sistemas con musl quedan fuera. Si falta <code>getconf</code>, revisa la distribución o la imagen base para identificar la biblioteca de C.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Un equipo con Ubuntu compatible puede ejecutar un contenedor Alpine. Haz ambas comprobaciones dentro del entorno donde arrancará la CLI.',
        },
      ],
    },
    {
      id: 'que-hace-el-instalador',
      title: 'Averigua qué programa ejecuta grok',
      content: [
        {
          type: 'paragraph',
          text: 'El instalador usa el directorio bin de <code>GROK_HOME</code>, normalmente <code>~/.grok/bin</code>. También puede crear enlaces en <code>~/.local/bin</code>. Revisa los alias, los enlaces y las versiones anteriores en el orden que ve la terminal.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a grok agent cursor-agent
command -v grok
grok --help`,
        },
        {
          type: 'paragraph',
          text: 'Si también aparece <code>cursor-agent</code>, comprueba su destino antes de usarlo con un cliente ACP. La <a href="/es/guias/cursor-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Cursor CLI</a> explica los posibles enlaces.',
        },
      ],
    },
    {
      id: 'primer-arranque-y-login',
      title: 'Accede por SSH sin navegador en el servidor',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta este comando en la máquina remota con el usuario del proyecto.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'grok login --device-auth',
        },
        {
          type: 'paragraph',
          text: 'Abre la URL en un dispositivo propio, comprueba el sitio e introduce el código. Vuelve a la sesión SSH, entra en un repositorio de confianza y ejecuta <code>grok inspect</code>. En el escritorio de Linux, <code>grok login</code> usa el navegador. Consulta <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">el plan y los límites de uso</a> de la cuenta activa.',
        },
      ],
    },
    {
      id: 'solucion-de-errores',
      title: 'Qué revisar si Grok no arranca',
      content: [
        {
          type: 'table',
          headers: ['Síntoma', 'Siguiente paso'],
          rows: [
            ['<code>grok: command not found</code>', 'Consulta <code>echo "$PATH"</code> donde falla el comando. Comprueba la ruta antes de cambiar el archivo de inicio.'],
            ['Falta una versión de GLIBC', 'Compara la glibc del contenedor con el mínimo y usa una imagen compatible.'],
            ['El acceso se queda esperando', 'Inicia el acceso por dispositivo en el servidor. Evita guardar códigos y claves en los registros.'],
            ['Funciona por SSH pero falla en CI', 'Revisa el usuario, el PATH y la <a href="/es/guias/grok-build-headless-ci" class="text-neon-cyan hover:text-neon-purple transition-colors">autenticación en CI</a>.'],
          ],
        },
      ],
    },
    {
      id: 'varias-sesiones-en-linux',
      title: 'Abre un segundo agente desde el escritorio de Linux',
      content: [
        {
          type: 'paragraph',
          text: 'En el escritorio de Linux, CodeAgentSwarm muestra cada tarea y su estado en la vista de lista. La versión 2.6.0 usa el instalador anterior de Grok. Tras cambiar de canal, comprueba qué versión se abre antes de depender de la reanudación.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'Para cambios relacionados, usa <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">worktrees de Git separados</a> y pide a un segundo agente que compruebe los tests de un commit concreto.',
        },
      ],
    },
    {
      id: 'conclusion',
      title: 'Verifica la primera sesión',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba la <a href="/es/guias/como-usar-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">primera tarea del proyecto</a> y compara el archivo que indica con la copia que has abierto. Así detectarás si estás en otra carpeta antes de pedir cambios.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Funciona Grok Build en Alpine?',
      answer: 'La CLI unificada requiere glibc 2.28 o superior. Alpine suele usar musl. Elige una distribución o contenedor compatible con glibc.',
    },
    {
      question: '¿Necesito navegador en el servidor Linux?',
      answer: 'Ejecuta grok login --device-auth por SSH. Completa el acceso en tu dispositivo y vuelve al servidor.',
    },
    {
      question: '¿Por qué hay varias rutas para grok?',
      answer: 'El instalador puede crear enlaces en ~/.local/bin además de la carpeta bin de GROK_HOME. Comprueba los destinos y el orden del PATH antes de borrar nada.',
    },
  ],
}

export default guide
