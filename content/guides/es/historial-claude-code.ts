import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-claude-code',
    locale: 'es',
    title: 'Cómo buscar en el historial de Claude Code y Codex por proyecto',
    metaTitle: 'Buscar en el historial de Claude Code y Codex por archivo',
    metaDescription: 'Prueba con cinco conversaciones de ejemplo. Encuentra la prueba que falla, distingue quién cambió el código y retoma el proyecto correcto en CodeAgentSwarm.',
    intro: `Recuerdas el archivo <code>shipping.cjs</code>. ¿Lo corrigió Claude Code o solo escribió Codex la prueba? Busca el nombre del archivo y comprueba el proyecto y la carpeta de trabajo antes de retomar el hilo.

<a href="#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Probar la búsqueda</a> · <a href="#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">Consultar mi agente</a>`,
    ctaText: 'Abre Conversation History en CodeAgentSwarm y busca un archivo de uno de tus proyectos. Lee el mensaje antes de retomar la sesión.',
    ctaAgent: 'claude-code',
    highlightedWords: ['historial', 'Claude Code', 'Codex'],
    publishedAt: '2026-02-10',
    updatedAt: '2026-12-30',
    alternateSlug: 'claude-code-history',
    relatedSlug: 'enjambre-de-agentes-cli-ia',
  },
  sections: [
    {
      id: 'session-finder',
      title: '¿Qué conversación contiene la prueba que falla?',
      content: [
        {
          type: 'paragraph',
          text: 'Elige <strong>shop</strong> para descartar el tutorial. Sustituye el nombre del archivo por <strong>490</strong>, los céntimos que se cobraron de más. Toca el resultado para ver la carpeta.',
        },
        {
          type: 'demo',
          demo: 'history-search',
          caption: 'Cinco conversaciones ficticias. El ejemplo busca términos literales en el navegador y no accede a tus chats.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'por-que-es-importante',
          text: 'Por qué aparecen tres resultados con el mismo archivo',
        },
        {
          type: 'paragraph',
          text: 'OpenCode menciona el archivo en un tutorial. Codex detectó un cargo de 490 céntimos en un pedido de exactamente 5000 en <code>shipping-tests</code>. Claude Code cambió la comparación en <code>shipping-fix</code>. Ambos pueden tener razón porque cada uno trabaja con una copia distinta del código.',
        },
        {
          type: 'paragraph',
          text: 'Reinicia el ejemplo, elige Claude Code y abre la coincidencia. Puedes <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">repetir las tres pruebas en Git</a> para comprobar por qué sigue fallando una de ellas hasta juntar los cambios.',
        },
      ],
    },
    {
      id: 'que-es-historial',
      title: 'Cuándo usar el selector del propio agente',
      content: [
        {
          type: 'paragraph',
          text: 'Si recuerdas qué agente usaste, empieza ahí. Ejecuta <code>claude --resume</code> para ver <a href="/es/guias/guia-completa-historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones y archivos de Claude Code</a> o <code>codex resume --all</code> para ver <a href="/es/guias/historial-conversaciones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones de Codex en otras carpetas</a>.',
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0 puedes buscar en los títulos y mensajes locales de Claude Code y Codex. En OpenCode 1 y Antigravity, busca el título y abre el resultado para leer los mensajes. Si falta un resultado, revisa el equipo, el perfil y el formato de almacenamiento. Comprueba qué <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">versiones de OpenCode son compatibles</a>.',
        },
      ],
    },
    {
      id: 'search-coverage',
      title: 'Qué agentes permiten buscar en mensajes en la versión 2.6.0',
      content: [
        {
          type: 'paragraph',
          text: 'Comprobamos cómo trata el buscador local de CodeAgentSwarm 2.6.0 una consulta por título y otra por mensaje para cada uno de los 12 agentes. La tabla presupone que la conversación aparece en la aplicación. Puede faltar si pertenece a otro perfil, está archivada o usa un formato incompatible.',
        },
        {
          type: 'table',
          headers: ['Dónde puede aparecer el texto', 'Historial local del agente'],
          rows: [
            ['Título o mensaje', 'Claude Code, Codex CLI, Pi, Devin CLI, Muse Code, Cline, GitHub Copilot CLI'],
            ['Título o consulta inicial visible', '<a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI</a>, <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode 1</a>, <a href="/es/guias/historial-conversaciones-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/historial-conversaciones-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a>, <a href="/es/guias/historial-conversaciones-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si el error solo apareció en la salida de una herramienta, prueba con el título. En un equipo vinculado, la lista busca por los títulos que muestra. Abre una fila para leer la conversación.',
        },
      ],
    },
    {
      id: 'como-acceder',
      title: 'Cómo abrir el historial en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Pulsa <strong>Conversation History</strong> en la barra superior. Empieza con todos los agentes y proyectos. La opción de retomar al abrir un proyecto ya limita la lista a ese proyecto y a un agente.',
        },
        {
          type: 'image',
          alt: 'Control de Conversation History en la barra del espacio de trabajo',
          src: '/images/guides/history-button-current.webp',
          caption: 'Usa este acceso si todavía no sabes qué proyecto abrir.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'como-se-organiza',
          text: 'Identifica el agente y el proyecto de cada fila',
        },
        {
          type: 'image',
          alt: 'Historial agrupado por fecha con el icono del agente y el proyecto por fila',
          src: '/images/guides/history-browse-current.webp',
          caption: 'Comprueba el proyecto antes de elegir el resultado más reciente.',
          size: 'full',
        },
      ],
    },
    {
      id: 'buscar-conversaciones',
      title: 'Cómo buscar en los mensajes y acotar los resultados',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba con <code>EADDRINUSE</code> en el ejemplo. Aparece en un título de Antigravity. Buscar <code>3000</code> no devuelve resultados porque el puerto solo figura en el mensaje. Si hay varias coincidencias, elige un proyecto. Activa <strong>Match whole word only</strong> para que <code>ship</code> deje de coincidir con <code>shipping</code>. Desactívalo si solo recuerdas parte del nombre.',
        },
        {
          type: 'image',
          alt: 'Filtro de proyectos desplegado sobre las conversaciones',
          src: '/images/guides/history-filter-current.webp',
          caption: 'Quita el filtro si la respuesta puede estar en otro repositorio.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'ejemplo-mcp-marketplace',
          text: 'Lo que no cuenta el título de la conversación',
        },
        {
          type: 'paragraph',
          text: 'En este segundo ejemplo, buscar <code>skills marketplace</code> devuelve una conversación de Codex. Lee los mensajes para averiguar si el agente propuso una idea, cambió un archivo o comprobó el resultado.',
        },
        {
          type: 'image',
          alt: 'Resultado de Codex al buscar skills marketplace',
          src: '/images/guides/history-search-current.webp',
          caption: 'Una expresión que recuerdas puede llevarte al hilo de otro agente.',
          size: 'full',
        },
      ],
    },
    {
      id: 'retomar-conversaciones',
      title: 'Cómo leer una conversación antes de retomarla',
      content: [
        {
          type: 'paragraph',
          text: 'Abre el resultado y lee la salida de la última prueba o el siguiente paso que se propuso. Si solo buscabas el motivo de una decisión, basta con la vista previa.',
        },
        {
          type: 'image',
          alt: 'Vista previa de los mensajes de la conversación elegida',
          src: '/images/guides/history-detail-current.webp',
          caption: 'Comprueba si llegó a ejecutarse el cambio.',
          size: 'full',
        },
        {
          type: 'heading',
          level: 3,
          id: 'seleccionar-conversacion-al-reanudar',
          text: 'Elige cómo volver a abrirla',
        },
        {
          type: 'paragraph',
          text: 'Usa la opción CLI o Chat disponible para ese agente. Si falta el proyecto, abre una conversación cada vez y elige su carpeta. Si la sesión ya está activa, revisa primero su pestaña.',
        },
        {
          type: 'image',
          alt: 'Opciones para reabrir una conversación en CLI o Chat',
          src: '/images/guides/history-reopen-current.webp',
          caption: 'Los modos disponibles dependen del agente.',
          size: 'full',
        },
      ],
    },
    {
      id: 'beneficios-reales',
      title: 'Cómo comprobar qué código tienes ahora',
      content: [
        {
          type: 'paragraph',
          text: 'Antes de pedir otro cambio, ejecuta estas consultas de solo lectura en el proyecto abierto.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git worktree list
git log -1 --oneline -- shipping.cjs`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'casos-de-uso',
          text: 'Si la carpeta ya no existe o cambió la rama',
        },
        {
          type: 'paragraph',
          text: 'Revisa la lista de árboles de trabajo y compara el último commit que tocó el archivo con la conversación. Si el registro está vacío, puede que esa rama nunca incluyera esa ruta. Revisa los <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">cambios actuales en los archivos</a> antes de pedir la misma corrección.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'conclusion',
          text: 'Deja una pista para la próxima búsqueda',
        },
        {
          type: 'paragraph',
          text: 'Termina la sesión con una nota breve como «shipping.cjs, lab/tests, a 5000 todavía cobra 490». Tendrás tres pistas para encontrar la prueba la próxima vez que tengas <a href="/es/guias/como-usar-varios-terminales-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">varias terminales abiertas</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Esta página lee mis conversaciones?',
      answer: 'No. Filtra cinco ejemplos ficticios en el navegador. Usa la aplicación de escritorio para buscar en tus sesiones locales disponibles.',
    },
    {
      question: '¿Por qué aparece un título sin resultados en los mensajes?',
      answer: 'Puede coincidir solo el título. Un equipo vinculado puede ofrecer únicamente títulos para la búsqueda. Comprueba los mensajes en el equipo de origen.',
    },
    {
      question: '¿Retomar la sesión restaura mi rama o los archivos borrados?',
      answer: 'No. Al abrir la sesión, el agente recupera el contexto guardado. Comprueba o recupera los archivos con Git y tus copias de seguridad.',
    },
  ],
}

export default guide
