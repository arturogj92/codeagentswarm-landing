import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-antigravity',
    locale: 'es',
    title: 'Cómo listar, buscar y retomar conversaciones de Antigravity CLI',
    metaTitle: 'Historial de Antigravity CLI y cómo retomar sesiones de agy',
    metaDescription: 'Encuentra sesiones con /resume o agy conversations list --limit 0. Revisa el directorio y busca mensajes con Agent View en versiones compatibles.',
    intro: 'Abre <code>agy</code> en el proyecto original y escribe <code>/resume</code> para ver conversaciones recientes. En el terminal, usa <code>agy conversations list --limit 0</code> para listar todas las guardadas. La lista predeterminada muestra las 20 más grandes. Por eso puede faltar una conversación breve de esta mañana.',
    ctaText: 'Si un error afecta a varios agentes, compara los títulos por proyecto en CodeAgentSwarm y abre las conversaciones una junto a otra.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'conversaciones'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-cli-conversation-history',
    relatedSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
  },
  sections: [
    {
      id: 'retomar',
      title: 'Qué comando de agy retoma el chat correcto',
      content: [
        {
          type: 'table',
          headers: ['Objetivo', 'Comando'],
          rows: [
            ['Última conversación del espacio de trabajo', '<code>agy -c</code>'],
            ['Elegir dentro de agy', '<code>/resume</code>'],
            ['Abrir un ID conocido desde el terminal', '<code>agy --conversation ID</code>'],
            ['Usar un prefijo único del ID dentro de agy', '<code>/resume PREFIX</code>'],
            ['Incluir conversaciones de cualquier tamaño', '<code>agy conversations list --limit 0</code>'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Sustituye <code>ID</code> por el identificador de la conversación. Para <code>PREFIX</code>, usa suficientes caracteres para distinguirla. Si dos identificadores empiezan igual, el <a href="https://antigravity.google/docs/cli/commands/resume/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">comando de reanudación</a> necesita un prefijo más largo o el ID completo.',
        },
      ],
    },
    {
      id: 'problema-del-proyecto',
      title: 'Por qué puede faltar una conversación reciente',
      content: [
        {
          type: 'paragraph',
          text: 'El selector y la lista del terminal sirven para cosas distintas. El selector prioriza las conversaciones recientes de tu espacio de trabajo. La <a href="https://antigravity.google/docs/cli/conversations/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">lista de conversaciones guardadas</a> muestra el uso del disco. Con <code>--sort age</code> aparecen primero las más antiguas.',
        },
        {
          type: 'list',
          items: [
            'Vuelve a la carpeta original, incluido el subdirectorio o árbol de trabajo desde el que empezaste. Si hace falta, compara rutas con <code>git worktree list</code>.',
            'Dentro de <code>/resume</code>, escribe parte del título, la primera línea de la consulta inicial o el ID. Usa Ctrl+F para agrupar por espacio de trabajo si está disponible.',
            'Si solo recuerdas un mensaje posterior, prueba Agent View. Un error que apareció después de varios turnos puede faltar en el título.',
          ],
        },
      ],
    },
    {
      id: 'habitos-practicos',
      title: 'Cómo buscar en el texto de mensajes antiguos',
      content: [
        {
          type: 'paragraph',
          text: 'Comprueba <code>agy --version</code> y <code>agy --help</code>. Google documenta <a href="https://antigravity.google/docs/cli/agent-view/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Agent View</a> a partir de la versión 1.6.0 y recomienda la 1.6.1 o posterior por correcciones de arranque. En nuestra instalación de Windows, la ayuda de la 1.5.29 incluía los comandos para listar y retomar, pero no mostraba <code>agentview</code>.',
        },
        {
          type: 'paragraph',
          text: 'En una versión compatible, busca un conflicto de puertos en un espacio de trabajo cuya ruta contenga <code>shop</code>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy agentview "w:shop EADDRINUSE"',
        },
        {
          type: 'paragraph',
          text: 'En la lista de Agent View, pulsa <code>/</code> para editar la búsqueda. Espera a que aparezcan los fragmentos de mensajes. Quita <code>w:shop</code> si dudas de la ruta o prueba <code>s:archived EADDRINUSE</code> si archivaste el hilo.',
        },
      ],
    },
    {
      id: 'donde-vive',
      title: 'Dónde se puede localizar el historial de Antigravity',
      content: [
        {
          type: 'paragraph',
          text: 'En el formato local que lee CodeAgentSwarm 2.6.0, los identificadores aparecen en <code>~/.gemini/antigravity-cli/conversations/</code> como archivos <code>&lt;id&gt;.db</code>. El lector también busca transcripciones JSONL en <code>brain/&lt;id&gt;/.system_generated/logs/</code>, dentro de la misma carpeta de la CLI. El formato puede variar según la versión.',
        },
        {
          type: 'paragraph',
          text: 'La transcripción por sí sola puede carecer de una ruta fiable. Identifica el proyecto en la CLI original antes de editar. Conserva el directorio intacto durante el diagnóstico. Borrar <code>~/.gemini</code> también puede eliminar otros datos.',
        },
      ],
    },
    {
      id: 'historial-buscable',
      title: 'Cómo buscar entre Antigravity, Claude Code y Codex',
      content: [
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0, Conversation History busca en los títulos de Antigravity. Abre una fila para leer los mensajes disponibles. Para localizar una frase dentro de un mensaje de Antigravity, usa Agent View en una versión compatible.',
        },
        {
          type: 'paragraph',
          text: 'Prueba <code>EADDRINUSE</code> en el <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">historial de ejemplo</a>. Abre el resultado de Antigravity para ver el puerto 3000. Ese número solo está en el mensaje y una búsqueda por título de <code>3000</code> no lo encuentra. Si hay dos servidores activos, comprueba tus <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones paralelas</a> antes de reiniciar ninguno.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Muestra agy conversations list los chats más recientes primero?',
      answer: 'De forma predeterminada muestra las 20 conversaciones más grandes. Usa --limit 0 para ver la lista completa o /resume en el espacio de trabajo original para las recientes.',
    },
    {
      question: '¿Por qué abre agy -c otra conversación?',
      answer: 'Continúa la conversación más reciente disponible en el espacio de trabajo. Comprueba el directorio y elige el identificador concreto con agy --conversation ID.',
    },
    {
      question: '¿Puedo retomar una sesión con un ID corto?',
      answer: 'Dentro de agy, /resume admite un prefijo único. Usa el ID completo si el prefijo coincide con varias conversaciones guardadas.',
    },
  ],
}

export default guide
