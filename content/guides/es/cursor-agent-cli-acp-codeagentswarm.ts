import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'cursor-agent-cli-acp-codeagentswarm',
    locale: 'es',
    title: 'Cómo instalar Cursor CLI y comprobar Cursor Agent por ACP',
    metaTitle: 'Instalar Cursor CLI en Mac, Windows y Linux y probar ACP',
    metaDescription: 'Elige entre Cursor Agent y la CLI unificada de Grok Build. Instala cursor-agent, comprueba el acceso y verifica si tu versión admite Chat y reanudación por ACP.',
    intro: 'Para integrar Cursor Agent en CodeAgentSwarm 2.6.0 necesitas <code>cursor-agent</code> con el comando <code>acp</code>. Si buscas la nueva CLI que sucede a Cursor, instala <code>grok</code>. Comprueba cuál usa tu proyecto antes de ejecutar un instalador.',
    ctaText: 'Ejecuta Cursor Agent junto al resto de tus agentes con Chat en streaming, permisos visibles, historial por proyecto y un solo sitio para supervisarlo todo.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'ACP'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-29',
    alternateSlug: 'cursor-agent-cli-acp-codeagentswarm',
    relatedSlug: 'historial-conversaciones-cursor-cli',
  },
  sections: [
    {
      id: 'que-hace',
      title: '¿Qué versión de Cursor CLI necesito?',
      content: [
        {
          type: 'paragraph',
          text: 'Cursor y Grok Build <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">ahora comparten marca</a>. Para una instalación nueva e independiente, usa el <a href="/es/guias/como-usar-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador unificado de Grok Build</a>. La <a href="https://docs.grok.com/build/cli/reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de la CLI</a> indica <code>grok agent stdio</code> para Agent Client Protocol (ACP).',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 inicia <code>cursor-agent acp</code> para el Chat de Cursor. Si ya tienes Cursor Agent, busca <code>acp</code> en la lista de comandos de la ayuda. Si aparece, pasa directamente al inicio de sesión.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cursor-agent --version
cursor-agent --help`,
        },
      ],
    },
    {
      id: 'instalar',
      title: 'Instala Cursor Agent CLI e inicia sesión',
      content: [
        {
          type: 'callout',
          variant: 'warning',
          content: 'Estos instaladores ejecutan un script descargado y pueden cambiar qué programa abre el nombre corto <code>agent</code>. Revisa el script de tu plataforma y elige un solo instalador.',
        },
        {
          type: 'paragraph',
          text: 'En macOS o <a href="/es/guias/cursor-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a>, usa el <a href="https://cursor.com/install" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador de Cursor para Bash</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://cursor.com/install | bash',
        },
        {
          type: 'paragraph',
          text: 'En <a href="/es/guias/cursor-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows nativo</a>, usa el <a href="https://cursor.com/install?win32=true" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador de Cursor para PowerShell</a>.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod \'https://cursor.com/install?win32=true\' | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Abre una terminal nueva. Comprueba la versión e inicia sesión con la cuenta que quieras usar para esa conversación.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `cursor-agent --version
cursor-agent login
cursor-agent status`,
        },
        {
          type: 'paragraph',
          text: 'En un proyecto de confianza, abre un Chat de Cursor Agent y elige Ask si está disponible. Pregunta «¿Qué prueba cubre el punto de entrada principal? Dime el archivo sin editar nada». Comprueba que llega la respuesta. Si falta el comando, revisa el PATH y el instalador antes de tocar la configuración de MCP.',
        },
      ],
    },
    {
      id: 'mcp',
      title: 'Usar los modos Agent, Plan y Ask',
      content: [
        { type: 'paragraph', text: 'Elige la interacción antes de enviar el prompt. <strong>Agent</strong> puede inspeccionar y modificar el proyecto, <strong>Plan</strong> prepara el enfoque de implementación antes de editar y <strong>Ask</strong> es la opción de solo lectura para explicaciones e investigación. CodeAgentSwarm conserva la selección al reabrir el Chat o pasar una sesión de la vista terminal a Chat.' },
        { type: 'paragraph', text: 'El mismo Chat muestra los modelos de Cursor y permite adjuntar imágenes cuando la versión conectada anuncia esas capacidades ACP. Las respuestas, herramientas y solicitudes de permiso aparecen mientras ocurren, y Detener cancela el turno activo.' },
      ],
    },
    {
      id: 'mcp-configuracion',
      title: 'MCP, reglas, skills y extensiones de Cursor',
      content: [
        { type: 'paragraph', text: 'CodeAgentSwarm lee los servidores MCP de usuario y proyecto desde <code>.cursor/mcp.json</code> sin modificar ninguno de los archivos. Las entradas del proyecto prevalecen sobre las de usuario con el mismo nombre, y los servidores combinados se envían mediante el campo nativo <code>mcpServers</code> de ACP. Las reglas y skills siguen perteneciendo a Cursor.' },
        { type: 'paragraph', text: 'El adaptador ACP también entiende las solicitudes específicas de Cursor para preguntas, planes, todos, tareas delegadas e imágenes generadas. Se convierten en elementos nativos de la conversación en vez de aparecer como JSON sin procesar.' },
        {
          type: 'paragraph',
          text: 'Compara los nombres de las entradas de ambos archivos. Si una herramienta aparece solo en un repositorio, revisa primero la configuración de ese proyecto.',
        },
      ],
    },
    {
      id: 'reanudar',
      title: 'Historial y compatibilidad entre versiones',
      content: [
        { type: 'paragraph', text: 'Las versiones de Cursor difieren en su soporte de reanudación por ACP. CodeAgentSwarm habilita <code>session/load</code> solo cuando el handshake informa <code>agentCapabilities.loadSession: true</code>. Así no muestra un botón de reanudar que nunca podría funcionar.' },
        {
          type: 'code',
          language: 'shell',
          code: 'cursor-agent update',
        },
        { type: 'callout', variant: 'info', content: 'Una versión antigua de Cursor CLI aún puede iniciar un Chat nuevo. CodeAgentSwarm muestra cómo actualizar y no guarda ese Chat como reanudable hasta que la capacidad esté disponible.' },
        { type: 'paragraph', text: 'La guía de <a href="/es/guias/historial-conversaciones-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">historial y reanudación</a> explica qué cambia cuando una versión ACP antigua informa <code>loadSession: false</code>.' },
      ],
    },
    {
      id: 'paralelo',
      title: 'Ejecutar Cursor Agent junto a otros agentes',
      content: [
        { type: 'paragraph', text: 'Crea un Chat de Cursor para una tarea e inicia Codex, Claude Code u otra CLI compatible para la siguiente. Cada agente tiene su propia sesión y contexto de proyecto, mientras CodeAgentSwarm mantiene visibles el estado, permisos, avance de tareas e historial.' },
        { type: 'paragraph', text: 'Es útil cuando quieres los modelos y reglas de proyecto de Cursor sin mover cada tarea al editor, o cuando un flujo con varios agentes necesita una superficie común de supervisión.' },
        { type: 'paragraph', text: 'Consulta la guía del <a href="/es/guias/enjambre-de-agentes-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">enjambre de Cursor Agent</a> para patrones de aislamiento y reparto de tareas, o compara el flujo en <a href="/es/guias/cursor-cli-vs-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI vs Claude Code</a>.' },
      ],
    },
  ],
  faq: [
    {
      question: '¿Cómo instalo Cursor CLI en Mac?',
      answer: 'Si el cliente necesita cursor-agent acp, revisa el script de cursor.com/install y ejecútalo con Bash. Abre otra terminal y comprueba cursor-agent --help. Para la nueva CLI independiente usa el instalador unificado de Grok Build.',
    },
    {
      question: '¿Por qué funciona agent pero falla el Chat de Cursor?',
      answer: 'El nombre agent puede apuntar a otro programa. Revisa cursor-agent --help en el mismo entorno y comprueba que existe el subcomando acp.',
    },
    {
      question: '¿A qué cuenta se carga la sesión de Cursor?',
      answer: 'El uso depende de la cuenta autenticada y su plan con el proveedor. CodeAgentSwarm no incluye créditos para modelos.',
    },
    {
      question: '¿Puedo reanudar todos los chats de Cursor?',
      answer: 'Abrir y retomar un Chat requieren capacidades distintas de ACP. CodeAgentSwarm comprueba si tu versión anuncia loadSession antes de ofrecer la reanudación.',
    },
  ],
}

export default guide
