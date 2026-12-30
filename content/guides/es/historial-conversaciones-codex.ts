import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-codex',
    locale: 'es',
    title: 'Cómo buscar, retomar y desarchivar sesiones de Codex CLI',
    metaTitle: 'Historial de Codex CLI y cómo retomar sesiones archivadas',
    metaDescription: 'Busca en otros proyectos con codex resume --all, incluye ejecuciones de codex exec, comprueba CODEX_HOME y desarchiva una sesión por ID.',
    intro: `Ejecuta <code>codex resume</code> en el proyecto para elegir una conversación. Si la lista aparece vacía, usa <code>codex resume --all</code> para incluir otras carpetas. Para una ejecución guardada de <code>codex exec</code>, añade <code>--include-non-interactive</code>.

<a href="#unarchive" class="text-neon-cyan hover:text-neon-purple transition-colors">Recuperar una sesión archivada</a> · <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Encontrar una prueba por su error</a>`,
    ctaText: 'Para seguir una corrección entre Codex y Claude Code, busca el error en Conversation History y compara los proyectos antes de abrir un chat.',
    ctaAgent: 'codex',
    highlightedWords: ['historial', 'Codex CLI', 'retomar'],
    publishedAt: '2026-06-24',
    updatedAt: '2026-12-30',
    alternateSlug: 'codex-cli-conversation-history',
    relatedSlug: 'historial-claude-code',
  },
  sections: [
    {
      id: 'que-es-historial-codex',
      title: 'Qué comando de Codex usar para retomar la sesión',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: 'codex resume',
        },
        {
          type: 'table',
          headers: ['Situación', 'Comando'],
          rows: [
            ['Elegir un chat de esta carpeta', '<code>codex resume</code>'],
            ['Continuar el último de esta carpeta', '<code>codex resume --last</code>'],
            ['Ver otros directorios de trabajo', '<code>codex resume --all</code>'],
            ['Incluir también ejecuciones no interactivas guardadas', '<code>codex resume --all --include-non-interactive</code>'],
            ['Abrir un ID conocido', '<code>codex resume SESSION_ID</code>'],
            ['Crear un hilo independiente a partir del chat', '<code>codex fork SESSION_ID</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Sustituye <code>SESSION_ID</code> por el identificador guardado. Evita juntar <code>--all</code> y <code>--last</code> si trabajas en varios repositorios. Podrías abrir la conversación más reciente de otra carpeta sin pasar por el selector.',
        },
        {
          type: 'paragraph',
          text: 'Contrastamos las opciones de Codex CLI 0.177.4 en Windows con la <a href="https://learn.chatgpt.com/docs/cli/reference#codex-resume" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de Codex CLI</a>. Si tu versión rechaza una opción, comprueba <code>codex --version</code> y <code>codex resume --help</code> en la consola donde empezaste.',
        },
      ],
    },
    {
      id: 'unarchive',
      title: 'Cómo desarchivar una sesión de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'Un hilo archivado puede seguir en el disco aunque no aparezca en el selector. Comprueba el perfil y la cuenta originales. Ejecuta <code>codex unarchive --help</code> para confirmar que tu versión incluye el <a href="https://github.com/openai/codex/blob/main/codex-rs/cli/src/main.rs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">comando de desarchivar</a>.',
        },
        {
          type: 'paragraph',
          text: 'Para devolver una sesión archivada a la lista activa, sustituye <code>SESSION_ID</code> por su identificador. Así evitarás confundir dos chats con el mismo título.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'codex unarchive SESSION_ID',
        },
        {
          type: 'paragraph',
          text: 'Espera la confirmación y abre el hilo con <code>codex resume SESSION_ID</code>. Si tu versión carece del comando, usa los controles de archivo de la aplicación original. Mover archivos a mano puede dejar desactualizado el índice de sesiones.',
        },
      ],
    },
    {
      id: 'historial-nativo-codex',
      title: 'Dónde se guarda el historial de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'La <a href="https://learn.chatgpt.com/docs/reference/troubleshooting" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de Codex</a> indica dos ubicaciones dentro de <code>CODEX_HOME</code>. Con el perfil predeterminado son <code>~/.codex/sessions</code> y <code>~/.codex/archived_sessions</code>. El historial de instrucciones por sí solo no permite recuperar el diálogo completo.',
        },
        {
          type: 'paragraph',
          text: 'Comprueba la ruta del perfil en cada consola. Esta consulta solo imprime el directorio. En <a href="/es/guias/codex-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a>, macOS o WSL, usa el siguiente comando.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'printf \'%s\\n\' "${CODEX_HOME:-$HOME/.codex}"',
        },
        {
          type: 'paragraph',
          text: 'En <a href="/es/guias/codex-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">PowerShell para Windows</a>, usa esta consulta equivalente. Si la variable está vacía verás la ruta predeterminada de ese entorno.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $HOME \'.codex\' }',
        },
        {
          type: 'heading',
          level: 3,
          id: 'el-problema',
          text: 'Por qué puede seguir sin aparecer una sesión guardada',
        },
        {
          type: 'list',
          items: [
            'WSL y Windows pueden usar directorios personales diferentes. Abre el selector en el entorno que creó la sesión.',
            'Una ejecución en un equipo remoto puede estar guardada allí. Comprueba en qué equipo se inició el proceso.',
            'Una ejecución con <code>codex exec --ephemeral</code> omite el guardado de la sesión. Los filtros del selector no pueden recuperar lo que nunca se guardó.',
          ],
        },
      ],
    },
    {
      id: 'historial-buscable-codeagentswarm',
      title: 'Qué puede encontrar CodeAgentSwarm en el historial local de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'Probamos el buscador de Codex de CodeAgentSwarm 2.6.0 con tres transcripciones JSONL ficticias en Windows. Las tres mencionaban <code>shipping.cjs</code>. Apuntamos <code>CODEX_HOME</code> a un segundo perfil y buscamos en los mensajes.',
        },
        {
          type: 'table',
          headers: ['Transcripción de prueba', 'Resultado en 2.6.0'],
          rows: [
            ['<code>~/.codex/sessions/2026/12/30/</code>', 'Sí, por archivo y por importe'],
            ['<code>~/.codex/archived_sessions/</code>', 'Sin coincidencia'],
            ['<code>sessions/</code> del segundo perfil', 'Sin coincidencia'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Esta prueba mide el lector local de esa versión. Que no encuentre una conversación no significa que Codex la haya borrado. Comprueba primero el perfil original desde la CLI.',
        },
      ],
    },
    {
      id: 'como-abrir-historial',
      title: 'Cómo encontrar una prueba si olvidaste el título',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'busqueda-por-contenido',
          text: 'Busca el valor que falló',
        },
        {
          type: 'paragraph',
          text: 'En el <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">buscador de ejemplo</a>, escribe <code>490</code>. El mensaje de Codex muestra un cargo en un pedido que debería tener envío gratis.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'filtra-por-proyecto',
          text: 'Revisa el proyecto y la carpeta de trabajo',
        },
        {
          type: 'paragraph',
          text: 'Abre Conversation History en la barra superior. Filtra por Codex y por proyecto. Comprueba que la carpeta contiene la prueba que falla antes de pedir una corrección.',
        },
        {
          type: 'image',
          alt: 'Acceso a Conversation History en la barra del espacio de trabajo',
          src: '/images/guides/history-button-current.webp',
          caption: 'Usa la barra de escritorio para buscar en las sesiones locales disponibles.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'entre-agentes',
          text: 'Compara el hilo que contiene la corrección',
        },
        {
          type: 'paragraph',
          text: 'Quita el filtro de agente y busca el archivo. El <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de tres pruebas</a> muestra cómo Codex puede detectar un fallo real que Claude Code ya ha resuelto en otro árbol de trabajo.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'retoma-cualquier-terminal',
          text: 'Elige la sesión que quieres retomar',
        },
        {
          type: 'paragraph',
          text: 'Lee los mensajes que coinciden y elige un modo de apertura en el <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">espacio de trabajo de escritorio</a>. Para seguir desde una consola, pasa el ID a <code>codex resume</code>.',
        },
      ],
    },
    {
      id: 'retomar-conversacion-codex',
      title: '¿En qué carpeta se reabrirá Codex?',
      content: [
        {
          type: 'paragraph',
          text: 'Si la carpeta guardada difiere de la actual, Codex puede preguntarte cuál usar. Si no pregunta, revisa la preferencia <code>tui.resume_cwd</code> o si usaste <code>--cd</code>. Confirma el directorio y la rama antes de pedir cambios.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git status --short --branch`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'por-que-importa',
          text: 'Cuándo crear otro hilo',
        },
        {
          type: 'paragraph',
          text: 'Usa <code>codex fork SESSION_ID</code> para explorar otra explicación sin cambiar el primer hilo. Si necesitas editar archivos por separado, prepara carpetas distintas como en la <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de sesiones paralelas de Codex</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'nativo-vs-codeagentswarm',
          text: 'Cuándo basta con la CLI',
        },
        {
          type: 'paragraph',
          text: 'Si conoces el identificador, abre el hilo directamente desde la CLI. El historial conjunto resulta útil si la prueba y la corrección quedaron en conversaciones distintas o si <a href="/es/guias/enjambre-de-agentes-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varios agentes</a> trabajaron en el mismo error.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Incluye codex resume --all las sesiones archivadas?',
      answer: 'La opción quita el filtro del directorio de trabajo. Usa los controles de archivo o codex unarchive en una versión compatible para restaurar el hilo archivado.',
    },
    {
      question: '¿Por qué no aparece mi ejecución de codex exec?',
      answer: 'Prueba codex resume --all --include-non-interactive en el entorno original. Una ejecución efímera no deja una sesión guardada que puedas seleccionar.',
    },
    {
      question: '¿Puedo retomar dos chats sin mezclar los cambios?',
      answer: 'Cada conversación conserva su contexto. Si comparten el directorio de trabajo pueden editar los mismos archivos. Usa árboles de trabajo distintos para separar los cambios.',
    },
  ],
}

export default guide
