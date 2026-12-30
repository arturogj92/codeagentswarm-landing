import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'como-usar-antigravity-cli',
    locale: 'es',
    title: 'Cómo usar Antigravity CLI (agy): instalación, comandos y varias sesiones',
    metaTitle: 'Cómo usar Antigravity CLI (agy) desde la instalación',
    metaDescription: 'Instala agy en Windows, macOS o Linux. Averigua por qué la terminal no encuentra el comando, comprueba la cuota, recupera una sesión y reparte una tarea.',
    intro: `Instala Antigravity CLI con el script de tu sistema. Abre una terminal nueva en tu proyecto y ejecuta agy --version y después agy. Cuando inicies sesión, comprueba el acceso con agy models y consulta tu cuota personal con agy usage.

Si vienes de Gemini CLI, revisa qué ajustes y servidores MCP se han importado antes de empezar. El comando agy install solo funciona cuando tu terminal ya encuentra agy. <a href="#agy-path" class="text-neon-cyan hover:text-neon-purple transition-colors">Comprueba qué agy encuentra tu terminal.</a>`,
    ctaText: 'Abre Antigravity y Codex en paralelo en CodeAgentSwarm. Comprueba qué tarea necesita una respuesta y revisa los archivos que cambió cada sesión.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity CLI', 'agy'],
    publishedAt: '2026-06-29',
    updatedAt: '2026-12-30',
    alternateSlug: 'how-to-use-antigravity-cli',
    relatedSlug: 'ejecutar-multiples-sesiones-antigravity-cli',
  },
  sections: [
    {
      id: 'what-is-antigravity-cli',
      title: '¿Qué es Antigravity CLI?',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity CLI es el agente de programación oficial de línea de comandos de Google, que se invoca con el comando <code>agy</code>. Es el sucesor directo de Gemini CLI. Google anunció la transición en el <a href="https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google Developers Blog</a>, y el 18 de junio de 2026 Gemini CLI dejó de dar servicio a las cuentas gratuitas y de Google AI Pro y Ultra. Gemini CLI sigue mantenido para clientes empresariales de Gemini Code Assist en Google Cloud, pero para un desarrollador individual la herramienta ahora es <code>agy</code>.',
        },
        {
          type: 'paragraph',
          text: 'Antes de migrar, revisa el ejecutable, los modelos disponibles para tu cuenta y cómo vas a repartir el trabajo.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Un binario, sin runtime',
          id: 'single-binary',
        },
        {
          type: 'paragraph',
          text: 'El instalador incluye un ejecutable llamado <code>agy</code>, o <code>agy.exe</code> en Windows. La CLI funciona sin Node.js ni Python. Tus proyectos y servidores MCP pueden necesitar sus propias dependencias.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Varias familias de modelos en un terminal',
          id: 'eight-models',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta <code>agy models</code> al iniciar sesión. El plan gratuito y Google AI Plus incluyen Gemini Helium y Gemini Hydrogen. Pro de pago y Ultra añaden modelos de Google y de otros proveedores. Una prueba puede tener menos opciones. Compara el resultado con el <a href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">catálogo de modelos</a> y con <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">los planes y sus cuotas</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: '¿Un cambio o varias tareas independientes?',
          id: 'multi-agent-default',
        },
        {
          type: 'paragraph',
          text: 'Una sesión puede delegar subtareas. Si falla el cálculo de los gastos de envío, pide a un agente que busque dónde se calcula la tarifa y a otro que localice las pruebas. Pide a ambos los archivos y números de línea antes de editar.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Si ambas tareas requieren cambios, decide quién va a editar cada archivo. <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">Prueba a repartir la corrección del envío y la prueba de regresión</a> antes de que dos agentes empiecen a escribir.',
        },
      ],
    },
    {
      id: 'install',
      title: 'Cómo instalar Antigravity CLI',
      content: [
        {
          type: 'heading',
          level: 3,
          text: '¿Descargo agy o ejecuto agy install?',
          id: 'agy-install',
        },
        {
          type: 'paragraph',
          text: 'Empieza por el instalador de tu sistema. En Windows comprobamos <code>agy install --help</code> con la versión 1.5.29. El subcomando <code>install</code> configura rutas y ajustes de la terminal cuando ya tienes el ejecutable. Si tu terminal no encuentra <code>agy</code>, abre otra después de instalarlo y comprueba <code>agy --version</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'macOS y Linux',
          id: 'install-mac-linux',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta el script oficial de instalación desde tu terminal. Descarga el binario, lo deja en tu PATH y listo.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
        },
        {
          type: 'paragraph',
          text: 'Cuando termine, abre un terminal nuevo y ejecuta <code>agy</code> para confirmar que está en tu PATH. El primer arranque se encarga del inicio de sesión y, si antes tenías Gemini CLI, te ofrece traer tu configuración antigua (lo vemos en la siguiente sección).',
        },
        {
          type: 'paragraph',
          text: 'Para problemas con Homebrew, el PATH o el Llavero, lee <a href="/es/guias/antigravity-cli-en-mac" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI en Mac</a>. Para Ubuntu, Debian, Fedora o un servidor por SSH, lee <a href="/es/guias/antigravity-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI en Linux</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Windows',
          id: 'install-windows',
        },
        {
          type: 'paragraph',
          text: 'En Windows, usa el instalador de PowerShell. Descarga el binario y lo instala en <code>%LOCALAPPDATA%</code>, sin permisos de administrador ni runtime extra.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'irm https://antigravity.google/cli/install.ps1 | iex',
        },
        {
          type: 'paragraph',
          text: 'Después abre una ventana nueva de PowerShell para que lea el PATH actualizado, y ejecuta <code>agy</code> para empezar. Si Windows no reconoce <code>agy</code> o bloquea el instalador, lee <a href="/es/guias/antigravity-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI en Windows</a>.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Los comandos anteriores descargan y ejecutan scripts. Contrasta el origen con <a href="https://antigravity.google/docs/cli/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la documentación de Google</a> y revisa el script antes de ejecutarlo. Si tu empresa gestiona el equipo, usa el método de instalación que haya aprobado.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cómo actualizar agy',
          id: 'update-agy',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI busca versiones nuevas y las instala en segundo plano. Para actualizarlo ahora y ver qué versión tienes, ejecuta:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy update\nagy --version',
        },
        {
          type: 'paragraph',
          text: 'Si lo instalaste con Homebrew, usa <code>brew upgrade --cask antigravity-cli</code>, porque esa versión no se actualiza sola.',
        },
      ],
    },
    {
      id: 'agy-path',
      title: '¿Por qué sigue apareciendo «agy: command not found»?',
      content: [
        {
          type: 'paragraph',
          text: 'Abre primero otra terminal. El instalador puede haber añadido una carpeta al PATH mientras la sesión abierta conserva el valor anterior. Comprueba por separado el comando y el archivo. Si la terminal ya reconoce el ejecutable correcto, cambiar el PATH no solucionará un problema de inicio de sesión o de cuota.',
        },
        {
          type: 'demo',
          demo: 'agy-path',
          caption: 'Elige el resultado que ves. La página no ejecuta comandos ni necesita que pegues la salida de la terminal.',
        },
        {
          type: 'paragraph',
          text: 'En un equipo con Windows y Antigravity CLI 1.5.29, PowerShell devolvió una aplicación y <code>True</code>. Verificamos la versión con <code>agy --version</code>. Si solo CodeAgentSwarm abre una copia distinta, compara la ruta detectada en <strong>Ajustes → Proveedores → Antigravity</strong> con la primera coincidencia. Revisa si hay una ruta personalizada antes de cambiar la configuración del sistema.',
        },
      ],
    },
    {
      id: 'first-run-migrate',
      title: 'Primer arranque y migración desde Gemini CLI',
      content: [
        {
          type: 'paragraph',
          text: 'La primera vez que ejecutas <code>agy</code>, inicia sesión con tu cuenta de Google y luego busca una configuración existente de Gemini CLI. Antigravity reutiliza el mismo directorio home <code>~/.gemini</code>, así que sabe exactamente dónde mirar.',
        },
        {
          type: 'paragraph',
          text: 'Si <code>~/.gemini</code> existe, agy te enseña una lista de las extensiones y ajustes globales de Gemini CLI que puede convertir. Puedes lanzar la misma conversión más tarde con <code>agy plugin import gemini</code>, que pasa tus servidores MCP a <code>~/.gemini/config/mcp_config.json</code>. Los temas de terminal personalizados pueden no pasar, y las skills de proyecto en <code>.gemini/skills/</code> hay que moverlas a mano a <code>.agents/skills/</code>, como explica la <a href="https://antigravity.google/docs/cli/gcli-migration" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía oficial de migración</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Dónde vive la configuración',
          id: 'config-paths',
        },
        {
          type: 'list',
          items: [
            '<code>~/.gemini</code> contiene datos de varias herramientas de Google. Antes de mover o borrar archivos, revisa el directorio de cada una.',
            '<code>~/.gemini/GEMINI.md</code>: tu archivo de instrucciones globales, leído en cada sesión, igual que lo usaba el CLI antiguo',
            '<code>~/.gemini/antigravity-cli/settings.json</code>: el archivo de ajustes de Antigravity CLI, donde se guarda la configuración propia de agy',
          ],
        },
        {
          type: 'paragraph',
          text: 'Revisa las instrucciones de <code>GEMINI.md</code> y comprueba qué herramientas y extensiones se han importado. Conserva la configuración original hasta verificar que funciona tu primer proyecto.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Si nunca usaste Gemini CLI, no hay nada que migrar. agy simplemente inicia sesión y empieza de cero, y puedes añadir un <code>~/.gemini/GEMINI.md</code> más tarde cuando quieras instrucciones globales.',
        },
      ],
    },
    {
      id: 'essential-commands',
      title: 'Comandos esenciales de Antigravity CLI',
      content: [
        {
          type: 'paragraph',
          text: 'Desde una terminal nueva, comprueba la versión instalada, las opciones disponibles y el estado de la sesión. Verificamos estas opciones en la ayuda de agy 1.5.29 para Windows. Si usas una cuenta de Google y aparece desconectada, inicia sesión antes de consultar la cuota.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy --version
agy --help
agy login --status`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'Iniciar y retomar sesiones',
          id: 'start-resume',
        },
        {
          type: 'paragraph',
          text: 'Abre la carpeta original del proyecto. Usa <code>agy</code> para empezar, <code>agy -c</code> para continuar la conversación más reciente de esa carpeta o <code>/resume</code> dentro de una sesión para elegir otra. Si la lista parece incompleta, <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">busca la sesión de agy que falta</a>. Por defecto, <code>agy conversations list</code> muestra las 20 conversaciones más grandes. Un chat breve de ayer puede quedar fuera.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Elige qué puede aprobar agy',
          id: 'turbo-skip-permissions',
        },
        {
          type: 'paragraph',
          text: 'Consulta <code>/permissions</code> antes de la primera edición. Para una revisión, prueba <code>agy --mode=plan</code> y pide la lista de archivos y pruebas que afectaría el cambio. Revisa los pasos propuestos antes de cambiar de modo.',
        },
        {
          type: 'paragraph',
          text: 'El modo <code>accept-edits</code> permite aprobar ediciones en el proyecto. <code>auto</code> requiere un entorno de aislamiento compatible y una cuenta admitida. La opción <code>--dangerously-skip-permissions</code> solicita una aprobación amplia de herramientas. Déjala desactivada durante la configuración. <a href="/es/guias/modo-yolo-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara los modos y las reglas explícitas</a>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Cómo elegir modelo',
          id: 'auto-model',
        },
        {
          type: 'paragraph',
          text: 'Selecciona un modelo con <code>/model</code> dentro de una sesión. Para pedir uno al arrancar, usa <code>agy --model &lt;id&gt;</code> con un identificador de <code>agy models</code>. Para una pregunta desde un script, <code>agy -p "Explica cómo ejecutar las pruebas"</code> imprime la respuesta y termina. Las llamadas al modelo pueden consumir cuota.',
        },
        {
          type: 'paragraph',
          text: 'Con una cuenta personal de Google, ejecuta <code>agy usage</code>. Localiza el grupo de tu modelo y revisa cuánto queda y cuándo se renueva. Si aparecen dos límites, <a href="/es/guias/planes-y-precios-de-antigravity#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">compara el saldo de cinco horas con el semanal</a> antes de iniciar otra tarea. Si usas una clave de la API de Gemini, consulta Google AI Studio. Más detalles en la <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de cuotas</a> de Google.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Servidores MCP',
          id: 'mcp-servers',
        },
        {
          type: 'paragraph',
          text: 'Después de una migración, comprueba los servidores configurados antes de añadir otro igual. Las definiciones globales están en <code>~/.gemini/config/mcp_config.json</code>. Revisa también <code>.agents/mcp_config.json</code> en el proyecto. Comprueba el comando y el origen de cada servidor antes de activarlo.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `agy mcp list
agy mcp add --help`,
        },
        {
          type: 'paragraph',
          text: 'En la sesión, usa <code>/mcp</code> para comprobar qué servidores se han conectado. Si falta un servidor remoto tras la migración, revisa la URL y la autenticación. Evita compartir la salida si incluye nombres de servidores internos.',
        },
      ],
    },
    {
      id: 'multiple-sessions',
      title: 'Ejecutar varias sesiones de Antigravity CLI en paralelo',
      content: [
        {
          type: 'paragraph',
          text: 'Para un objetivo compartido, usa <code>/swarm</code> si tu versión lo ofrece. Para tareas independientes, abre una sesión en cada carpeta de trabajo. Si vas a editar el mismo repositorio en paralelo, separa los cambios con worktrees de Git y comprueba qué archivos tocará cada tarea.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm para macOS, Windows o Linux, elige Antigravity en una terminal y Codex en otra. Abre la carpeta que corresponda en cada una. Encarga la implementación al primer agente y la prueba al segundo.',
        },
        {
          type: 'paragraph',
          text: 'Cada CLI conserva su propia sesión de usuario. Dos sesiones de Antigravity con la misma cuenta pueden compartir cuota. CodeAgentSwarm permite seguir el trabajo en ambas terminales.',
        },
        {
          type: 'list',
          items: [
            'Títulos dinámicos por terminal, para que en vez de pestañas "agy" idénticas veas qué está haciendo cada sesión ahora mismo',
            'Avisos de escritorio en cuanto una sesión termina o se para a preguntarte algo, para que dejes de estar pendiente de las pestañas (más en la <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de notificaciones</a>)',
            'En CodeAgentSwarm 2.6.0, busca los títulos locales disponibles de Antigravity. Si el archivo solo aparece en un mensaje, <a href="/es/guias/historial-claude-code#search-coverage" class="text-neon-cyan hover:text-neon-purple transition-colors">consulta qué otros agentes permiten buscar en el contenido</a>.',
            'Un tablero kanban que tus propias sesiones actualizan por MCP, manteniendo la foto general en una sola vista',
            'Revisa las aprobaciones de cada tarea. Consulta los <a href="/es/guias/modo-yolo-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">modos de permisos de Antigravity CLI</a> antes de permitir trabajo sin supervisión.',
            'Revisa los <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">cambios en los archivos</a> antes de integrar el trabajo y vuelve a ejecutar las pruebas con ambos cambios juntos.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para el paso a paso de ejecutar varias sesiones de agy a la vez, mira <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar varias sesiones de Antigravity CLI</a>. Si todavía estás decidiendo si pasarte de la herramienta antigua, <a href="/es/guias/antigravity-cli-vs-gemini-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity CLI vs Gemini CLI</a> te detalla exactamente qué cambió. Y como antigravity está al lado de Claude Code y Codex CLI en el mismo selector, el mismo espacio de trabajo también ejecuta <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Claude Code</a> y <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Codex</a> cuando una tarea encaja mejor con alguno de ellos.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si ambos agentes cambian el mismo archivo, para uno y revisa las diferencias. <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Compara /swarm, Agent View y los worktrees independientes</a> con la misma tarea de dos archivos.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es Antigravity CLI (agy)?',
      answer: 'Antigravity CLI es el agente de programación oficial de línea de comandos de Google, que se ejecuta con el comando agy. Es el sucesor directo de Gemini CLI, que dejó de dar servicio a las cuentas gratuitas y de Google AI Pro y Ultra en junio de 2026. agy viene como un único binario compilado, ofrece modelos de Gemini y de Claude en un terminal y es multiagente por defecto, lo que significa que una sola sesión coordina sus propios sub-agentes dentro de una tarea.',
    },
    {
      question: '¿Cómo instalo Antigravity CLI?',
      answer: 'En macOS y Linux, ejecuta curl -fsSL https://antigravity.google/cli/install.sh | bash. En Windows, ejecuta el instalador de PowerShell con irm https://antigravity.google/cli/install.ps1 | iex, que lo instala en %LOCALAPPDATA%. Es un único binario, así que no hay runtime de Node ni de Python que montar antes. Abre un terminal nuevo después y ejecuta agy para empezar.',
    },
    {
      question: '¿Cómo actualizo agy?',
      answer: 'Ejecuta agy update y después agy --version para ver la versión que tienes. Antigravity CLI también se actualiza solo en segundo plano. Si lo instalaste con Homebrew en un Mac, ejecuta brew upgrade --cask antigravity-cli.',
    },
    {
      question: '¿agy y Antigravity CLI son lo mismo?',
      answer: 'Sí. El ejecutable se llama agy en macOS y Linux y agy.exe en Windows. Primero descárgalo. En agy 1.5.29, el comando agy install configura las rutas y los ajustes de la terminal para el ejecutable que ya tienes.',
    },
    {
      question: '¿Antigravity CLI es gratis?',
      answer: 'Sí. El plan gratuito y Google AI Plus tienen límites semanales. Pro de pago y Ultra tienen un límite de cinco horas y otro semanal. Algunas pruebas de Pro tienen menos cuota. Con una cuenta personal de Google, comprueba cada grupo de modelos mediante agy usage.',
    },
    {
      question: '¿Antigravity CLI reemplaza a Gemini CLI?',
      answer: 'Para un desarrollador individual, sí. El 18 de junio de 2026 Gemini CLI dejó de dar servicio a las cuentas gratuitas y de Google AI Pro y Ultra, y Google pasó a esos usuarios a Antigravity CLI, según anunció en el Google Developers Blog. Gemini CLI sigue para clientes empresariales de Gemini Code Assist. agy reutiliza el mismo directorio home ~/.gemini y lee las instrucciones globales de ~/.gemini/GEMINI.md, así que tu configuración y convenciones antiguas pasan sin problema. En el primer arranque te ofrece convertir tus extensiones y ajustes de Gemini CLI, servidores MCP incluidos.',
    },
    {
      question: '¿Qué modelos admite Antigravity CLI?',
      answer: 'Ejecuta agy models tras iniciar sesión. El plan gratuito y Google AI Plus incluyen Gemini Helium y Gemini Hydrogen. Pro de pago y Ultra añaden otros modelos de Gemini y de terceros. La disponibilidad varía según la cuenta.',
    },
    {
      question: '¿Cómo ejecuto varias sesiones de Antigravity CLI a la vez?',
      answer: 'Abre una sesión en la carpeta de cada proyecto. Para editar a la vez en un repositorio, separa los archivos mediante worktrees de Git. Usa /swarm para coordinar el trabajo si está disponible o CodeAgentSwarm para seguir Antigravity y otras CLI en la misma ventana.',
    },
    {
      question: '¿Antigravity CLI funciona en Windows?',
      answer: 'Sí. Windows está soportado mediante un instalador de PowerShell que coloca el binario en %LOCALAPPDATA% sin permisos de administrador ni runtime extra. CodeAgentSwarm también funciona en Windows, así que ahí puedes ejecutar varias sesiones de agy en paralelo en el mismo espacio de trabajo visual.',
    },
  ],
}

export default guide
