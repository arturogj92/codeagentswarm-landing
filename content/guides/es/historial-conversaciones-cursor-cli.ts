import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'historial-conversaciones-cursor-cli',
    locale: 'es',
    title: 'Cómo recuperar y reanudar una conversación de Cursor CLI',
    metaTitle: 'Historial de Cursor CLI y cómo retomar sesiones anteriores',
    metaDescription: 'Localiza un chat antiguo de Cursor Agent y comprueba por qué puede fallar la reanudación. Distingue las sesiones de Cursor CLI de las de Grok Build.',
    intro: 'Si usabas <code>cursor-agent</code>, comprueba ese comando en el proyecto original y busca la conversación en el historial de Cursor Agent. En CodeAgentSwarm, la posibilidad de retomarla en Chat depende también de las funciones que indique ese ejecutable. Puede que aún puedas abrirla en Terminal.',
    ctaText: 'Busca el proyecto y el título, revisa los mensajes disponibles y comprueba si Cursor Agent puede retomar el chat.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'reanudar'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-30',
    alternateSlug: 'cursor-cli-conversation-history',
    relatedSlug: 'historial-conversaciones-grok-build',
  },
  sections: [
    {
      id: 'como-funciona-historial',
      title: '¿Con qué comando empezaste la sesión?',
      content: [
        {
          type: 'paragraph',
          text: 'La <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">aplicación de escritorio de Cursor pasó a llamarse Grok Build</a> en noviembre de 2026. El icono actual no indica qué CLI guardó una conversación antigua. Comprueba el comando y la carpeta de origen.',
        },
        {
          type: 'table',
          headers: ['Comando original', 'Dónde empezar'],
          rows: [
            ['<code>cursor-agent</code>', 'Comprueba la instalación local de Cursor Agent como se indica abajo.'],
            ['<code>grok</code>', 'Utiliza <code>grok sessions search</code> y la <a href="/es/guias/historial-conversaciones-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial de Grok Build</a>.'],
          ],
        },
      ],
    },
    {
      id: 'comprobar-reanudacion',
      title: 'Cómo comprobar Cursor Agent antes de cambiar la instalación',
      content: [
        {
          type: 'code',
          language: 'bash',
          code: `cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'Busca <code>resume</code> o <code>--resume</code> en la ayuda de tu versión. Si conoces el identificador de sesión y aparece la opción, sustituye <code>ID</code> por ese valor.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'cursor-agent --resume ID',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 usa esta forma para retomar una sesión por ID en Terminal. Chat usa <code>cursor-agent acp</code>. Al iniciar la conexión mediante Agent Client Protocol (ACP), la CLI debe indicar <code>agentCapabilities.loadSession: true</code> para que la aplicación solicite <code>session/load</code>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si no aparece el comando, comprueba el equipo y la consola de origen. Consulta las <a href="/es/guias/cursor-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">comprobaciones para Windows</a> o la <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">configuración de Cursor Agent</a>.',
        },
      ],
    },
    {
      id: 'reanudar-codeagentswarm',
      title: 'Cómo retomar el hilo correcto en CodeAgentSwarm',
      content: [
        {
          type: 'list',
          items: [
            'Abre Conversation History en el equipo donde trabajaste.',
            'Filtra por proyecto y Cursor Agent. Busca una palabra del título y revisa la fecha.',
            'Abre el resultado y revisa los mensajes disponibles antes de continuar.',
            'Elige Chat si está disponible. Si está desactivado, prueba Terminal con una instalación compatible de Cursor Agent.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Antes de editar, comprueba la rama actual y los archivos sin confirmar. El proyecto puede haber cambiado desde esa conversación.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'git status --short --branch',
        },
      ],
    },
    {
      id: 'historial-enjambre',
      title: 'Por qué puede faltar una frase de una respuesta',
      content: [
        {
          type: 'paragraph',
          text: 'Imagina un chat titulado «Corregir el pago» con una respuesta posterior que menciona <code>shipping.cjs</code>. En CodeAgentSwarm 2.6.0, busca <code>pago</code> para encontrar el título de Cursor Agent. Si buscas solo el archivo, el hilo puede no aparecer. Compara los <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">campos de búsqueda por agente</a>.',
        },
        {
          type: 'paragraph',
          text: 'Si vas a <a href="/es/guias/enjambre-de-agentes-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">trabajar con varias sesiones</a>, incluye la tarea o el nombre de un archivo reconocible en la primera petición.',
        },
      ],
    },
    {
      id: 'privacidad-propiedad',
      title: 'Qué guardar antes de actualizar la CLI',
      content: [
        {
          type: 'paragraph',
          text: 'Anota en privado la versión, la ruta de origen y el identificador. Guarda los cambios importantes y consulta las notas de versión por si cambia el almacenamiento. Una actualización puede cambiar los comandos disponibles sin garantizar que se abra un hilo antiguo.',
        },
        {
          type: 'paragraph',
          text: 'La CLI sigue usando sus propias credenciales para las consultas al modelo. Comprueba la cuenta activa antes de continuar una tarea larga. Consulta <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">el consumo y los precios de Cursor</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Por qué veo la sesión de Cursor pero no puedo abrirla en Chat?',
      answer: 'Listar registros y cargar una sesión son operaciones distintas. CodeAgentSwarm 2.6.0 comprueba si ACP admite loadSession antes de pedir que se reanude en Chat.',
    },
    {
      question: '¿Puedo abrir automáticamente un ID de Cursor Agent con Grok Build?',
      answer: 'Comprueba qué ejecutable y proyecto crearon el hilo antes de reutilizar un identificador. Para conversaciones creadas con grok, usa grok sessions list.',
    },
    {
      question: '¿Al iniciar otro chat se recupera el anterior?',
      answer: 'No. Si necesitas el contexto anterior, localiza primero su título e identificador. Comprueba la rama actual antes de seguir.',
    },
  ],
}

export default guide
