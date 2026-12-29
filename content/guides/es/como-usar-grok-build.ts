import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'como-usar-grok-build',
    locale: 'es',
    title: 'Cómo instalar y usar la CLI de Grok Build',
    metaTitle: 'Grok Build CLI – Instalación, acceso y primera tarea',
    metaDescription: 'Instala la CLI unificada de Grok Build en macOS, Linux o Windows. Revisa la configuración, accede por SSH y retoma una sesión desde la carpeta correcta.',
    intro: 'La CLI de Grok Build se ejecuta con <code>grok</code> en la carpeta de tu proyecto. Para empezar de cero usa el instalador unificado. Si ya tienes Cursor Agent o una versión anterior de Grok, comprueba la versión antes de cambiar de canal.',
    ctaText: 'Revisa una tarea de Grok Build y otra de Codex en la misma ventana.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'how-to-use-grok-build',
    relatedSlug: 'enjambre-de-agentes-grok-build',
  },
  sections: [
    {
      id: 'que-es',
      title: '¿Tengo que migrar desde Cursor?',
      content: [
        {
          type: 'paragraph',
          text: 'El <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">anuncio del 30 de noviembre</a> reunió el editor Cursor y la terminal de Grok bajo el nombre Grok Build. Si ya tienes uno instalado, empieza por <code>grok --version</code> o <code>cursor-agent --version</code>. Antes de modificar un script, comprueba <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">qué CLI conservar o migrar</a>.',
        },
      ],
    },
    {
      id: 'instalar',
      title: 'Instala la CLI unificada',
      content: [
        {
          type: 'paragraph',
          text: 'Elige uno de estos scripts de la <a href="https://docs.grok.com/build/overview#install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de instalación oficial</a> y revisa el contenido antes de ejecutarlo. En macOS, Linux o WSL usa Bash.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://x.ai/cli/unified/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'En Windows nativo usa PowerShell.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod https://x.ai/cli/unified/install.ps1 | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Abre una terminal nueva y comprueba la versión. Si no se encuentra el comando, comprueba el <a href="/es/guias/grok-build-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">PATH de Windows</a> o los <a href="/es/guias/grok-build-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">requisitos y enlaces de Linux</a>.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'grok --version',
        },
      ],
    },
    {
      id: 'login',
      title: 'Inicia sesión y comprueba el proyecto',
      content: [
        {
          type: 'paragraph',
          text: 'Abre un repositorio Git de confianza. El primer comando muestra el directorio raíz. En tu equipo, inicia sesión con el navegador y revisa qué reglas, herramientas y skills del proyecto ha encontrado la CLI.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git rev-parse --show-toplevel
grok login
grok inspect`,
        },
        {
          type: 'paragraph',
          text: 'Por SSH, sustituye el acceso con navegador por <code>grok login --device-auth</code>. Completa el acceso en un dispositivo de confianza. En CI, configura <code>XAI_API_KEY</code> en tu gestor de secretos y revisa <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">las opciones de cuenta y facturación</a>.',
        },
      ],
    },
    {
      id: 'comandos',
      title: 'Prueba una tarea que puedas comprobar',
      content: [
        {
          type: 'paragraph',
          text: 'Ejecuta <code>grok</code>. Prueba esta petición en un repositorio que tenga tests.',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Busca un test de un caso límite. Indica el archivo, la entrada y el resultado esperado. Explica cómo puedo ejecutar solo ese test. No edites archivos ni ejecutes comandos.',
        },
        {
          type: 'paragraph',
          text: 'Abre el archivo y compara la comprobación del test con la respuesta. Si quieres repetir la tarea con otra herramienta, consulta <a href="/es/guias/grok-build-vs-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build y Claude Code</a>. Para un cambio mayor, <a href="/es/guias/modo-plan-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">pide un plan</a> antes de aprobar cambios.',
        },
        {
          type: 'table',
          headers: ['Comando', 'Cuándo usarlo'],
          rows: [
            ['<code>grok --continue</code>', 'Abre la última sesión del directorio actual.'],
            ['<code>grok --resume ID</code>', 'Sustituye ID por el identificador de la sesión, sobre todo si varias usaron la misma carpeta.'],
            ['<code>grok --help</code>', 'Contrasta los comandos de tu versión con la <a href="https://docs.grok.com/build/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de la CLI</a>.'],
          ],
        },
      ],
    },
    {
      id: 'cas',
      title: 'Grok Build dentro de CodeAgentSwarm',
      content: [
        { type: 'image', alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos', src: '/images/guides/workspace-list.webp', caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.' },
        {
          type: 'paragraph',
          text: 'La opción Grok Build de CodeAgentSwarm 2.6.0 tiene su propio instalador para la CLI anterior. Si ya cambiaste de canal, comprueba qué versión abre la app. Prueba una tarea breve y verifica el historial y la reanudación antes de usar esa versión con trabajo en curso.',
        },
        { type: 'paragraph', text: 'Eso es distinto de los subagentes nativos de Grok Build, que viven dentro de una sola sesión del vendor. Un enjambre de CodeAgentSwarm son varios terminales independientes que supervisas tú. Ver la <a href="/es/guias/enjambre-de-agentes-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de enjambre</a> y la <a href="/es/guias/subagentes-grok-build-vs-enjambre" class="text-neon-cyan hover:text-neon-purple transition-colors">comparación subagentes vs enjambre</a>.' },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué comando abre Grok Build?',
      answer: 'Usa grok en la carpeta del proyecto. La primera vez puede solicitar acceso. Con grok inspect puedes ver qué detecta la CLI en esa carpeta.',
    },
    {
      question: '¿Puedo probar Grok Build gratis?',
      answer: 'El plan personal Free incluye un número limitado de peticiones al agente. Comprueba tu uso antes de lanzar una tarea larga. La API puede tener facturación separada.',
    },
    {
      question: '¿Por qué grok --continue abre otra tarea?',
      answer: 'Elige la última sesión del directorio actual. Comprueba la carpeta de trabajo o usa grok --resume con el identificador de la sesión.',
    },
  ],
}

export default guide
