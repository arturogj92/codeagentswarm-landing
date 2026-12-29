import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'cursor-cli-en-windows',
    locale: 'es',
    title: 'Cómo instalar Cursor CLI en Windows con PowerShell',
    metaTitle: 'Instalar Cursor CLI en Windows con PowerShell',
    metaDescription: 'Instala Cursor Agent en PowerShell, comprueba cursor-agent.cmd, resuelve conflictos de PATH e inicia sesión. Incluye la ruta para Grok Build en Windows.',
    intro: 'Usa el instalador de PowerShell si una app de Windows necesita <code>cursor-agent</code>. WSL tiene su propia instalación de Linux. Iniciar sesión en WSL deja sin comprobar qué comando puede ejecutar la app de Windows.',
    ctaText: 'Abre un Chat de Cursor Agent en Windows y compara sus permisos y cambios con los de otra CLI.',
    ctaAgent: 'cursor-agent',
    highlightedWords: ['Cursor CLI', 'Windows'],
    publishedAt: '2026-08-16',
    updatedAt: '2026-12-29',
    relatedSlug: 'cursor-agent-cli-acp-codeagentswarm',
    alternateSlug: 'cursor-cli-on-windows',
  },
  sections: [
    {
      id: 'requisitos',
      title: 'Comprueba los comandos de Windows antes de instalar',
      content: [
        {
          type: 'paragraph',
          text: 'Si quieres la nueva CLI tras el <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">cambio de nombre de Cursor</a>, sigue los pasos de <a href="/es/guias/grok-build-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build para Windows</a>. Para usar Cursor Agent en CodeAgentSwarm 2.6.0, abre PowerShell con tu cuenta habitual de Windows.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok, cursor-agent, agent -All -ErrorAction SilentlyContinue |
  Select-Object Name, CommandType, Source`,
        },
        {
          type: 'paragraph',
          text: 'Si no aparece nada, PowerShell no encuentra ninguno de esos nombres. Si ves <code>cursor-agent</code>, comprueba la versión y la ayuda antes de instalar nada.',
        },
      ],
    },
    {
      id: 'instalar-nativo',
      title: 'Instala Cursor Agent sin WSL',
      content: [
        {
          type: 'paragraph',
          text: 'Revisa el <a href="https://cursor.com/install?win32=true" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">instalador de Cursor para Windows</a> antes de continuar. Este comando descarga y ejecuta un script que puede cambiar el orden del PATH de usuario.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod \'https://cursor.com/install?win32=true\' | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Abre una sesión nueva de PowerShell y comprueba el lanzador. Busca <code>acp</code> en la ayuda si usas el Chat de Cursor.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command cursor-agent.cmd -All
cursor-agent --version
cursor-agent --help`,
        },
        {
          type: 'paragraph',
          text: 'La instalación de Cursor Agent en CodeAgentSwarm 2.6.0 comprueba que exista <code>cursor-agent.cmd</code>. Si Windows lo encuentra y la app que tenías abierta no, reinicia la app para que recoja los cambios del PATH.',
        },
      ],
    },
    {
      id: 'autenticar',
      title: 'Inicia sesión y comprueba la autenticación',
      content: [
        { type: 'code', language: 'powershell', code: 'cursor-agent login\ncursor-agent status' },
        { type: 'paragraph', text: 'El flujo de acceso conecta la CLI con tu cuenta de Cursor, que consume la suscripción o el uso asociado a esa cuenta. En un entorno no interactivo, proporciona <code>CURSOR_API_KEY</code> mediante tu proceso habitual de gestión de secretos.' },
        { type: 'paragraph', text: 'Usa <code>cursor-agent logout</code> cuando necesites eliminar el inicio de sesión actual del equipo.' },
      ],
    },
    {
      id: 'evitar-conflicto-agent',
      title: '¿Por qué se abre Grok al escribir agent?',
      content: [
        {
          type: 'paragraph',
          text: 'Varios instaladores registran <code>agent</code>. Compara la primera ruta de cada nombre. Incluso una función de PowerShell puede tener prioridad sobre un archivo con el mismo nombre.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command agent, cursor-agent -All -ErrorAction SilentlyContinue |
  Format-Table CommandType, Name, Source -AutoSize`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si un proyecto requiere el lanzador de Cursor, revisa el origen de <code>cursor-agent.cmd</code> y ejecuta <code>cursor-agent.cmd --help</code>. Conserva el resto de rutas hasta saber qué tareas las utilizan.',
        },
      ],
    },
    {
      id: 'ejecutar-codeagentswarm',
      title: 'Inicia un Chat ACP de Cursor en CodeAgentSwarm',
      content: [
        { type: 'paragraph', text: 'Selecciona Cursor Agent al crear un Chat. CodeAgentSwarm lanza <code>cursor-agent acp</code> mediante stdio, completa el saludo ACP y muestra el texto y las llamadas de herramientas en streaming dentro de la conversación.' },
        { type: 'paragraph', text: 'Puedes usar Agent, Plan o Ask cuando la sesión exponga esos modos, elegir los modelos disponibles, responder a solicitudes de permisos y cancelar una respuesta activa. Los servidores MCP del proyecto y del usuario se leen desde <code>.cursor/mcp.json</code>.' },
        { type: 'paragraph', text: 'Para ver todas las funciones, lee la <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">guía ACP de Cursor Agent CLI</a>. Para organizar varias sesiones de Windows, continúa con la <a href="/es/guias/enjambre-de-agentes-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del enjambre de Cursor Agent</a>.' },
      ],
    },
    {
      id: 'solucion-problemas',
      title: 'Resuelve problemas comunes de Cursor CLI en Windows',
      content: [
        {
          type: 'list',
          items: [
            '<strong>Windows no encuentra el comando.</strong> Comprueba <code>Get-Command cursor-agent.cmd -All</code> en una sesión nueva de PowerShell nativo. Revisa si falló el instalador antes de repetirlo.',
            '<strong>PowerShell bloquea el script.</strong> Verifica su origen y respeta la política de tu organización. Consulta con el administrador si bloquea la instalación.',
            '<strong>Falla el acceso.</strong> Ejecuta <code>cursor-agent status</code> y revisa la cuenta antes de repetir el inicio de sesión.',
            '<strong>El Chat se abre pero no se reanuda.</strong> Comprueba si tu versión anuncia <code>loadSession</code>. Prueba con una versión reciente de Cursor Agent antes de cambiar de canal.',
            '<strong>Falta una herramienta MCP.</strong> Revisa los archivos <code>.cursor/mcp.json</code> de proyecto y usuario y abre una sesión nueva.',
          ],
        },
        { type: 'paragraph', text: 'La <a href="/es/guias/historial-conversaciones-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del historial de Cursor CLI</a> explica por qué la reanudación es condicional. Los detalles sobre planes y uso están en <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">precios y uso de Cursor CLI</a>.' },
      ],
    },
  ],
  faq: [
    {
      question: '¿Necesito WSL para instalar Cursor CLI en Windows?',
      answer: 'No. El instalador de Cursor Agent para PowerShell nativo usa la opción win32=true. Sigue las instrucciones de Linux si ejecutas el proyecto dentro de WSL.',
    },
    {
      question: '¿Por qué aparecen dos entradas para cursor-agent?',
      answer: 'PowerShell puede encontrar un lanzador .ps1 y otro .cmd, o copias en varias rutas. Mira la columna Source y comprueba el que usa tu aplicación.',
    },
    {
      question: '¿Cómo sé si he iniciado sesión?',
      answer: 'Ejecuta cursor-agent status en el entorno de Windows que usas para el proyecto y comprueba que la cuenta activa es la correcta.',
    },
  ],
}

export default guide
