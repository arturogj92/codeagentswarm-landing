import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'enjambre-de-agentes-cli-ia',
    locale: 'es',
    title: 'Cómo usar Claude Code y Codex juntos en un repositorio',
    metaTitle: 'Cómo usar Claude Code y Codex juntos con Git worktrees',
    metaDescription: 'Deja el arreglo a Claude Code y las pruebas a Codex. Sigue el ejemplo con Git, comprueba por qué falla un caso y revisa los cambios antes de unir las ramas.',
    intro: `Si Claude Code modifica un archivo y Codex lo revisa, espera a que el cambio esté listo para la revisión. Si los dos van a escribir a la vez, dales dos worktrees de Git que partan del mismo commit.

<a href="#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">Prueba los tres casos de envío</a> para ver la diferencia. Un agente corrige el coste y el otro demuestra con qué importe fallaba. Puedes repetir el ejemplo a mano con Git y Node.js.`,
    ctaText: 'Abre Claude Code y Codex en dos sesiones de CodeAgentSwarm. Comprueba en qué carpeta trabaja cada uno y revisa ambos cambios desde la misma ventana.',
    ctaAgent: 'multi',
    highlightedWords: ['Claude Code', 'Codex'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    relatedSlug: 'git-worktrees-para-agentes-de-ia',
    alternateSlug: 'ai-cli-agent-swarm',
  },
  sections: [
    {
      id: 'claude-and-codex-together',
      title: '¿Pueden trabajar los dos agentes en la misma carpeta?',
      content: [
        {
          type: 'table',
          headers: ['Tarea', 'Cómo repartirla'],
          rows: [
            ['Uno escribe y el otro revisa', 'Espera a que termine el primero. Pasa el identificador del commit al revisor y pídele solo observaciones. Un cambio sin confirmar en otro worktree queda fuera de su vista.'],
            ['Los dos editan en paralelo', 'Define qué debe hacer el código y <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">crea un worktree de Git por cada agente que vaya a editar</a>. Asigna a cada uno un archivo distinto y una prueba que pueda ejecutar.'],
            ['Los dos necesitan tocar la misma función', 'Encarga el cambio a uno. Pide al otro casos límite o una solución alternativa en otra rama. Compara los resultados antes de elegir.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm, abre el proyecto, crea una sesión de Claude Code y otra de Codex y comprueba la carpeta elegida en cada una. La aplicación funciona en macOS, Windows y Linux. Necesitas acceso a cada proveedor. Puedes ver cómo usar <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex en una interfaz gráfica</a> y cómo detectar <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">qué sesión espera una respuesta</a>.',
        },
        {
          type: 'paragraph',
          text: 'Si prefieres dar una sola instrucción, <a href="/es/guias/coordinador-agentes-ia#start-a-coordinator" class="text-neon-cyan hover:text-neon-purple transition-colors">abre un coordinador de proyecto</a> e indica qué agente debe hacer cada parte. Concreta los archivos que puede modificar cada uno y pide los dos cambios para revisarlos. Si aún estás eligiendo, <a href="/es/guias/mejores-herramientas-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">compara las herramientas para gestionar agentes</a>.',
        },
      ],
    },
    {
      id: 'shipping-lab',
      title: 'Prueba las dos ramas antes de integrarlas',
      content: [
        {
          type: 'paragraph',
          text: 'El envío cuesta 4,90 en pedidos de menos de 50 y es gratis a partir de 50. Claude Code corrige la condición en una carpeta y Codex escribe tests en otra. Elige una versión para comparar el coste en céntimos.',
        },
        {
          type: 'demo',
          demo: 'shipping',
          caption: 'Simulación local de los archivos del ejemplo. No ejecuta comandos ni requiere cuenta.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'run-locally',
          text: 'Repite el ejemplo con Git y Node.js',
        },
        {
          type: 'paragraph',
          text: 'Necesitas Git 2.28 o posterior con tu identidad configurada y Node.js 22. Empieza en una carpeta vacía fuera de tus proyectos. Los comandos sirven en PowerShell y Bash.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git init -b main shipping-lab
cd shipping-lab`,
        },
        {
          type: 'paragraph',
          text: 'Guarda esta línea en <code>shipping.cjs</code> dentro de <code>shipping-lab</code>.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'module.exports = cents => cents > 5000 ? 0 : 490',
        },
        {
          type: 'paragraph',
          text: 'Guarda el fallo en un commit y crea dos carpetas hermanas. Ambas parten de la misma versión del archivo.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git add shipping.cjs
git commit -m baseline
git worktree add -b lab/fix ../shipping-fix HEAD
git worktree add -b lab/tests ../shipping-tests HEAD
git worktree list`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'two-assignments',
          text: 'Asigna un archivo a cada agente',
        },
        {
          type: 'paragraph',
          text: 'Abre las dos carpetas como proyectos en CodeAgentSwarm o inicia las CLI en dos terminales. Usa las carpetas que ya has creado sin añadir más worktrees. Ejecuta <code>git branch --show-current</code> en cada una. Debes ver <code>lab/fix</code> y <code>lab/tests</code>.',
        },
        {
          type: 'list',
          items: [
            'En <code>shipping-fix</code>, pide a Claude Code que edite solo <code>shipping.cjs</code>. El envío es gratis desde 5.000 céntimos. Por debajo debe conservar el coste anterior. Deja el cambio sin hacer commit.',
            'En <code>shipping-tests</code>, pide a Codex que cree solo <code>shipping.test.cjs</code> con tres pruebas de Node. Los importes 4.999, 5.000 y 5.001 deben costar 490, 0 y 0 céntimos, respectivamente. Que informe del fallo sin tocar la función ni hacer commit.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para reproducir el resultado exacto, escribe la primera línea en <code>shipping-fix/shipping.cjs</code> y el segundo bloque en <code>shipping-tests/shipping.test.cjs</code>. Son los archivos de referencia de esta prueba.',
        },
        {
          type: 'code',
          language: 'javascript',
          code: 'module.exports = cents => cents >= 5000 ? 0 : 490',
        },
        {
          type: 'code',
          language: 'javascript',
          code: `const test = require('node:test')
const assert = require('node:assert/strict')
const fee = require('./shipping.cjs')

for (const [cents, expected] of [[4999, 490], [5000, 0], [5001, 0]]) {
  test(String(cents), () => assert.equal(fee(cents), expected))
}`,
        },
        {
          type: 'heading',
          level: 3,
          id: 'verify-both-branches',
          text: 'Comprueba los dos cambios desde la carpeta inicial',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta el resto de los comandos desde <code>shipping-lab</code>. Como el archivo de pruebas es nuevo, un <code>git diff</code> normal lo pasaría por alto. Añade solo ese archivo al índice y revisa su contenido antes de ejecutarlo.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-fix diff -- shipping.cjs
git -C ../shipping-tests add shipping.test.cjs
git -C ../shipping-tests diff --cached -- shipping.test.cjs`,
        },
        {
          type: 'paragraph',
          text: 'Si cada cambio respeta su encargo, haz un commit en cada carpeta. Incorpora primero solo las pruebas a la rama principal.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-tests commit -m boundary-tests
git -C ../shipping-fix add shipping.cjs
git -C ../shipping-fix commit -m inclusive-threshold
git merge --ff-only lab/tests`,
        },
        {
          type: 'code',
          language: 'shell',
          code: 'node --test shipping.test.cjs',
        },
        {
          type: 'paragraph',
          text: 'Pasan dos pruebas. La de 5.000 falla con <code>490 !== 0</code>. Ese fallo demuestra que la prueba detecta el error original. Si pasan las tres, comprueba si la rama de pruebas también ha modificado la función.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git merge --no-edit lab/fix
node --test shipping.test.cjs`,
        },
        {
          type: 'paragraph',
          text: 'Ahora pasan las tres. La carpeta de pruebas conserva la versión antigua de la función. Si las repites allí, volverá a fallar el mismo caso. Comprueba el resultado conjunto en <code>shipping-lab</code>, cierra las dos sesiones y retira los worktrees cuando estén limpios.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git worktree remove ../shipping-fix
git worktree remove ../shipping-tests`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Comprobamos el ejemplo en Windows con Git 2.51.2 y Node.js 22.14.0 usando los archivos de referencia. Los agentes pueden proponer otro código. En un proyecto real, comprueba también si las dos tareas comparten base de datos, puerto o cuenta de pruebas.',
        },
      ],
    },
    {
      id: 'what-is-it',
      title: '¿Qué es un enjambre de agentes CLI de IA?',
      content: [
        {
          type: 'paragraph',
          text: 'Un enjambre de agentes de programación reúne varias sesiones que trabajan con un objetivo común. Pueden usar distintos proveedores. Cada sesión tiene su conversación y su directorio de trabajo. Dos sesiones pueden apuntar a los mismos archivos.',
        },
        {
          type: 'paragraph',
          text: 'Los agentes son herramientas de línea de comandos que seguramente ya usas: <a href="https://docs.anthropic.com/en/docs/claude-code" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="https://github.com/openai/codex" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a>, <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent CLI</a>, <a href="https://opencode.ai" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="https://www.kimi.com/code" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="https://x.ai" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> y Antigravity CLI. Cada uno corre de forma independiente. El enjambre es la capa que mantiene visible el trabajo.',
        },
        {
          type: 'paragraph',
          text: 'El estado indica qué sesión mirar. El commit indica al siguiente agente qué debe revisar. Si le pides que «revise el arreglo» sin identificarlo, puede darte un informe impecable sobre la versión equivocada.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Un enjambre funciona sobre los accesos a proveedores que ya tienes. Cada terminal usa de forma independiente tu cuenta o clave de API de Claude, OpenAI, Google, Kimi, xAI o un proveedor conectado a OpenCode. No hay un plan especial de enjambre ni un recargo de CodeAgentSwarm por agente en paralelo.',
        },
        {
          type: 'paragraph',
          text: 'Si solo te interesa un proveedor, las guías por herramienta entran en más detalle: <a href="/es/guias/enjambre-de-agentes-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/es/guias/enjambre-de-agentes-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/es/guias/enjambre-de-agentes-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>, <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/es/guias/enjambre-de-agentes-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/enjambre-de-agentes-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a>, <a href="/es/guias/enjambre-de-agentes-github-copilot-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">GitHub Copilot CLI</a> y <a href="/es/guias/enjambre-de-agentes-cline" class="text-neon-cyan hover:text-neon-purple transition-colors">Cline</a>. Esta página es la vista entre proveedores.',
        },
        {
          type: 'paragraph',
          text: 'Cuando varios agentes puedan editar los mismos archivos, aprende a aislar sus cambios con <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">Git worktrees</a>.',
        },
      ],
    },
    {
      id: 'entorno-desarrollo-agentico',
      title: 'Del enjambre de agentes al entorno de desarrollo agéntico',
      content: [
        {
          type: 'paragraph',
          text: 'Un <strong>entorno de desarrollo agéntico (Agentic Development Environment, ADE)</strong> es un espacio de trabajo pensado para delegar tareas de software a agentes de programación con IA, supervisar su avance y revisar sus resultados. El enjambre es el conjunto de procesos independientes que trabajan en paralelo. El ADE es el entorno que permite dirigir ese trabajo sin perder el control.',
        },
        {
          type: 'paragraph',
          text: 'Esa es la diferencia práctica frente a un IDE o un multiplexor de terminal. Un IDE pone en el centro el editor y los archivos. tmux organiza procesos de terminal. Un ADE pone en el centro las tareas delegadas, el estado de los agentes, los permisos y la revisión, mientras cada CLI sigue ejecutándose como un proceso de terminal normal.',
        },
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm encaja en esa definición porque reúne agentes independientes de varios proveedores con un tablero de tareas compartido, notificaciones cuando un agente termina o necesita tu intervención, historial de conversaciones buscable, diffs en vivo y organización por proyectos. Cada CLI sigue funcionando como siempre, con el ADE como capa de supervisión.',
        },
      ],
    },
    {
      id: 'which-agent-for-what',
      title: '¿Qué CLI de código conviene para cada cosa?',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza por lo que comparten las dos tareas. En el ejemplo del envío basta con una regla y un nombre de archivo. Si el segundo agente necesita leer una implementación que sigue cambiando, deja la revisión para después del primer commit.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Encarga el cambio a Claude Code',
          id: 'claude-for-refactors',
        },
        {
          type: 'paragraph',
          text: 'Explica qué debe seguir igual. «Mantén los 490 céntimos por debajo del umbral» evita un atajo tentador, dejar todos los envíos gratis. Pide el archivo que ha cambiado y cómo lo ha comprobado.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Encarga las pruebas de aceptación a Codex',
          id: 'codex-for-tasks',
        },
        {
          type: 'paragraph',
          text: 'Describe los resultados esperados sin enseñar el parche. Una prueba copiada de la condición del código repetiría el mismo error. Pide tanto el importe observado como el esperado.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Antigravity CLI, OpenCode, Kimi Code y Grok Build',
          id: 'otros-agentes',
        },
        {
          type: 'paragraph',
          text: 'Antigravity CLI (agy) es la CLI de código actual de Google y encaja cuando quieres un modelo de Google de mucho contexto. OpenCode es agnóstico de proveedor, así que las sesiones pueden usar vendors distintos. Kimi Code cubre los modelos de Moonshot. Grok Build (xAI, binario <code>grok</code>) usa modelos de xAI; su <a href="https://docs.x.ai/build/settings" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">configuración documentada</a> recomienda el modelo <code>grok-build</code> para sesiones de código, y Grok 4.7 es el modelo más reciente de la API de xAI a 31 de octubre de 2026. Se puede probar gratis antes de pasar a límites de pago o facturación por API. Ninguno sustituye a los demás; la gracia es ejecutarlos a la vez.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Intercambia los papeles en el siguiente cambio. Compara cuántas veces tienes que aclarar el encargo, cuánto tardas en revisarlo y el consumo de cada cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Si la segunda sesión pasa casi todo el tiempo esperando a la primera, haz las tareas en orden.',
        },
      ],
    },
    {
      id: 'worktrees-and-teams',
      title: 'Dos preguntas que aparecen las primeras',
      content: [
        {
          type: 'heading',
          level: 3,
          text: '¿Necesito git worktrees para ejecutar agentes en paralelo?',
          id: 'do-i-need-worktrees',
        },
        {
          type: 'paragraph',
          text: 'Una copia de trabajo basta para una revisión por turnos. Si las dos sesiones van a editar a la vez, <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktree</a> les da carpetas distintas y un historial común. Compara las opciones en <a href="/es/guias/git-worktree-vs-rama-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">rama, clon o worktree</a>.',
        },
        {
          type: 'paragraph',
          text: 'Un segundo terminal en la misma carpeta ve los mismos cambios sin confirmar. Sobrescribirlos al guardar no provoca una fusión de Git. Incluso con worktrees distintos puede aparecer un conflicto al integrar los commits.',
        },
        {
          type: 'heading',
          level: 3,
          text: '¿Es lo mismo que los agent teams de Claude Code?',
          id: 'is-this-agent-teams',
        },
        {
          type: 'paragraph',
          text: 'Agent Teams coordina varias sesiones de Claude Code con contexto propio, tareas compartidas y mensajes. Un enjambre de agentes CLI puede incluir otros proveedores. CodeAgentSwarm permite supervisar esas sesiones directamente o delegar en un coordinador; la diferencia está en los proveedores y el espacio de trabajo, no en que solo una opción tenga sesiones independientes. Consulta la <a href="/es/guias/agent-teams-de-claude-code-vs-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa de Agent Teams</a>.',
        },
      ],
    },
    {
      id: 'method-terminal-windows',
      title: 'Método 1: varias ventanas de terminal (gratis, básico)',
      content: [
        {
          type: 'paragraph',
          text: 'Para repetir el ejemplo con las CLI originales, para justo después de crear los worktrees. Abre cada pestaña en la carpeta principal y ejecuta sus dos líneas.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Pestaña 1
cd ../shipping-fix
claude

# Pestaña 2
cd ../shipping-tests
codex`,
        },
        {
          type: 'paragraph',
          text: 'Comprueba la ruta antes de dar permiso para editar. Cierra las sesiones antes de retirar las carpetas.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'A favor',
          id: 'terminal-windows-pros',
        },
        {
          type: 'list',
          items: [
            'Gratis, no necesitas herramientas extra',
            'Funciona al momento, sin configuración',
            'Puedes mezclar proveedores desde el primer minuto',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'En contra',
          id: 'terminal-windows-cons',
        },
        {
          type: 'list',
          items: [
            'Pierdes rápido la cuenta de qué pestaña ejecuta qué agente y qué tarea',
            'Las alertas dependen del terminal, el proveedor y los hooks que configures',
            'Conviene dar a cada pestaña un nombre que la vincule con su tarea',
            'Los historiales suelen quedar repartidos entre herramientas',
            'Las ediciones que se solapan entre agentes te pillan por sorpresa',
            'Con tres o más pestañas todas empiezan a parecer iguales',
          ],
        },
        {
          type: 'paragraph',
          text: 'Bien para dos agentes. A partir de ahí, el tiempo que pasas cambiando y comprobando empieza a comerse el que te ahorró el paralelismo.',
        },
      ],
    },
    {
      id: 'method-tmux',
      title: 'Método 2: tmux o screen (gratis, avanzado)',
      content: [
        {
          type: 'paragraph',
          text: 'Si vives en el terminal, <a href="https://github.com/tmux/tmux/wiki" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">tmux</a> te da paneles divididos y sesiones persistentes, así que ves varios agentes a la vez sin saltar entre pestañas.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `tmux new-session -d -s shipping -c ../shipping-fix
tmux split-window -h -t shipping -c ../shipping-tests
tmux attach-session -t shipping`,
        },
        {
          type: 'paragraph',
          text: 'Ejecuta estos comandos desde <code>shipping-lab</code> mientras existan los dos worktrees. Inicia <code>claude</code> en el primer panel y <code>codex</code> en el segundo. Puedes desconectar y volver a entrar mientras siga activo el servidor de tmux.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'A favor',
          id: 'tmux-pros',
        },
        {
          type: 'list',
          items: [
            'Gratis y disponible casi en cualquier sitio',
            'Ves varios paneles a la vez, sin cambiar de pestaña',
            'Las sesiones persisten aunque te desconectes',
            'Muy automatizable si quieres montar tu propio diseño',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'En contra',
          id: 'tmux-cons',
        },
        {
          type: 'list',
          items: [
            'Curva de aprendizaje pronunciada si tmux es nuevo para ti',
            'Las alertas de escritorio dependen del terminal y de los hooks',
            'La búsqueda del panel cubre la salida retenida. Buscar conversaciones entre proveedores requiere otra configuración.',
            'En paneles pequeños puede costar leer un diff',
            'Eliges el tablero y cómo vincularlo a las sesiones',
            'Montas el diseño a mano cada vez',
            'Vigilar conflictos entre agentes queda enteramente de tu lado',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si ya usas tmux, prueba el <a href="https://man.openbsd.org/tmux" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">modo de copia y los comandos de búsqueda</a> antes de añadir otra herramienta. Comprueba si puedes recuperar una revisión antigua una vez cerrada la sesión.',
        },
      ],
    },
    {
      id: 'method-codeagentswarm',
      title: 'Método 3: CodeAgentSwarm (visual, completo)',
      content: [
        {
          type: 'paragraph',
          text: 'En un proyecto nuevo, CodeAgentSwarm puede crear las copias de trabajo al iniciar las sesiones. Si ya creaste las carpetas del ejemplo, úsalas directamente. Otro worktree dentro de cada una llevaría los cambios a una ruta distinta.',
        },
        {
          type: 'paragraph',
          text: 'Esto es lo que te da el workspace para gestionar un enjambre mixto:',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Elige el proveedor de cada sesión',
          id: 'seven-agents',
        },
        {
          type: 'paragraph',
          text: 'En <strong>New agent</strong>, elige proyecto y proveedor. Activa la opción de Git worktree si quieres crear una copia de trabajo. Comprueba la rama antes de pedir cambios.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Visibilidad en tiempo real con títulos dinámicos',
          id: 'dynamic-titles',
        },
        {
          type: 'paragraph',
          text: 'Pon a cada sesión un título breve, como «Coste del envío» o «Pruebas del límite». En la vista de lista puedes consultar su estado y actividad antes de abrirla.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notificaciones de escritorio de todos los agentes',
          id: 'desktop-notifications',
        },
        {
          type: 'paragraph',
          text: 'Activa las <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">notificaciones</a> para los avisos de fin de tarea y las peticiones de respuesta. Si Codex pregunta cómo redondear, respóndele en su sesión para que la decisión quede junto a la prueba.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Historial buscable de todos los agentes',
          id: 'conversation-history',
        },
        {
          type: 'paragraph',
          text: 'Busca <code>shipping.cjs</code> o el fallo concreto en el <a href="/es/guias/historial-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">historial de conversaciones</a>. Comprueba el proyecto y la rama antes de retomar la conversación.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Diffs de archivos en vivo por terminal',
          id: 'file-diffs',
        },
        {
          type: 'paragraph',
          text: 'Revisa los <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">cambios de archivos</a> de cada copia, incluidos los nuevos. Si quien escribe la prueba ha cambiado la función, separa los cambios antes de fiarte del resultado.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Revisa los permisos de cada terminal',
          id: 'turbo-mode',
        },
        {
          type: 'paragraph',
          text: 'Mantén las aprobaciones normales durante el ejercicio. El modo Turbo inicia la CLI con permisos más amplios. En la terminal de Codex, por ejemplo, omite las aprobaciones y el aislamiento. Consulta la <a href="/es/guias/modo-yolo-codex#auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">revisión automática de Codex</a> y los <a href="/es/guias/modo-yolo-claude-code-explicado" class="text-neon-cyan hover:text-neon-purple transition-colors">modos de permisos de Claude Code</a> antes de cambiar cada sesión.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Un tablero de tareas compartido y herramientas de proyecto',
          id: 'task-board',
        },
        {
          type: 'paragraph',
          text: 'Usa el <a href="/es/guias/kanban-automatico-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">Kanban automático</a> para poner en cola tareas independientes. Si una depende de otra, indica qué commit tiene que esperar la siguiente sesión y comprueba que está disponible antes de empezar la revisión.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Para el paso a paso de cómo abrir y organizar terminales, mira la <a href="/es/guias/como-usar-varios-terminales-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de varios terminales</a>. El mismo workspace ejecuta también terminales de Codex y Grok Build.',
        },
      ],
    },
    {
      id: 'comparison',
      title: 'Comparativa rápida',
      content: [
        {
          type: 'paragraph',
          text: 'Cómo se comparan las tres formas de ejecutar un enjambre en lo que de verdad importa cuando varios agentes trabajan a la vez:',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Coste',
          id: 'compare-cost',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal:</strong> Gratis',
            '<strong>tmux/screen:</strong> Gratis',
            '<strong>CodeAgentSwarm:</strong> Todas las funciones Pro son gratis durante la beta abierta y funciona sobre tus suscripciones de agentes',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Mezclar proveedores',
          id: 'compare-mixing',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal.</strong> Usa títulos o perfiles para identificar cada tarea.',
            '<strong>tmux/screen.</strong> Pon nombre a las ventanas y configura títulos para distinguir las tareas.',
            '<strong>CodeAgentSwarm.</strong> Elige el agente de cada sesión y revisa el título y el estado.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Notificaciones',
          id: 'compare-notifications',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal.</strong> Revisa los avisos del terminal y del agente.',
            '<strong>tmux/screen.</strong> Configura avisos de actividad o hooks para los eventos que te interesen.',
            '<strong>CodeAgentSwarm.</strong> Activa los avisos de escritorio para tareas terminadas y solicitudes de respuesta.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Historial entre agentes',
          id: 'compare-history',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal.</strong> La salida guardada depende del terminal. El agente puede guardar sesiones que se pueden retomar por separado.',
            '<strong>tmux/screen.</strong> Busca en la salida conservada del panel. Consulta en el agente las conversaciones guardadas más antiguas.',
            '<strong>CodeAgentSwarm.</strong> Busca conversaciones guardadas de varios proveedores por proyecto y agente.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Visibilidad de cambios de archivos',
          id: 'compare-diffs',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal.</strong> Consulta el estado y los cambios de Git en cada carpeta.',
            '<strong>tmux/screen.</strong> Reserva un panel para Git o tu herramienta de revisión.',
            '<strong>CodeAgentSwarm.</strong> Revisa los cambios de sesión y proyecto. En una carpeta compartida pueden mezclarse ediciones de varios agentes.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Curva de aprendizaje',
          id: 'compare-learning',
        },
        {
          type: 'list',
          items: [
            '<strong>Pestañas de terminal.</strong> Usa el terminal y los nombres que ya conoces.',
            '<strong>tmux/screen.</strong> Aprende a dividir paneles, desconectar y retomar sesiones.',
            '<strong>CodeAgentSwarm.</strong> Instala la app de escritorio, conecta tu CLI y elige el proyecto.',
          ],
        },
        {
          type: 'divider',
        },
        {
          type: 'paragraph',
          text: 'Para una tarea corta pueden bastar dos pestañas. Si trabajas en remoto, prueba a desconectar y retomar una sesión de tmux. Si necesitas recuperar decisiones entre proyectos o comparar agentes, repite el ejercicio de envíos en CodeAgentSwarm y comprueba cuánto tardas en localizar cada resultado.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Por qué sigue fallando la prueba de Codex si Claude Code ya ha corregido el error?',
      answer: 'Cada worktree conserva sus archivos. Comprueba la rama de la carpeta donde ejecutaste las pruebas y repítelas en una rama que incluya tanto las pruebas como la corrección.',
    },
    {
      question: '¿Puedo usar Claude Code y Codex juntos en Windows?',
      answer: 'Sí. CodeAgentSwarm está disponible en Windows y permite elegir Claude Code o Codex en cada sesión. Inicia sesión en cada proveedor, asigna tareas separadas y usa Git worktrees si necesitas aislar sus cambios. La beta incluye las funciones Pro; el acceso y el consumo de modelos dependen de cada proveedor.',
    },
    {
      question: '¿Qué es un enjambre de agentes CLI de IA?',
      answer: 'Son varios agentes de código por línea de comandos, independientes (como Claude Code, Codex CLI, OpenCode, Kimi Code y Grok Build), ejecutándose en paralelo en un solo sitio, con visibilidad compartida de lo que hace cada uno. Cada agente es su propio proceso, con su conversación y su contexto, y el enjambre es la capa a su alrededor que añade notificaciones, historial buscable, visibilidad de cambios de archivos y control de permisos.',
    },
    {
      question: '¿Qué es un entorno de desarrollo agéntico (ADE)?',
      answer: 'Un ADE es un espacio de trabajo pensado para delegar tareas de software a agentes de programación con IA, supervisar su avance y revisar sus resultados. A diferencia de un IDE, que organiza el editor y los archivos, o tmux, que organiza procesos de terminal, un ADE pone en el centro las tareas, los agentes, los permisos y la revisión. CodeAgentSwarm aplica ese modelo a CLIs de programación independientes de varios proveedores.',
    },
    {
      question: '¿Puedo ejecutar Claude Code, Codex y Grok Build a la vez?',
      answer: 'Sí. Cada agente se ejecuta como un proceso CLI independiente, así que puedes tener Claude Code, Codex CLI, OpenCode, Kimi Code y Grok Build a la vez sobre el mismo proyecto. CodeAgentSwarm te deja elegir el agente por terminal y ejecutar varios a la vez en un solo workspace, así que mezclas proveedores con total libertad.',
    },
    {
      question: '¿Qué CLI de código uso para cada cosa?',
      answer: 'Reparte el trabajo según lo que puedas comprobar. Un agente puede implementar un cambio mientras otro escribe pruebas a partir de los requisitos. Si necesita el código terminado para revisarlo, pásale primero el commit exacto.',
    },
    {
      question: '¿Necesito git worktrees para ejecutar agentes en paralelo?',
      answer: 'Los worktrees son opcionales, pero usa uno por tarea cuando necesites copias de trabajo independientes. Los agentes en la misma carpeta pueden sobrescribirse antes de que Git llegue a fusionar nada. Los worktrees aíslan archivos, no bases de datos ni puertos compartidos; revisa y prueba cada cambio antes de integrarlo.',
    },
    {
      question: '¿Un enjambre de agentes CLI de IA es lo mismo que los agent teams de Claude Code?',
      answer: 'Agent Teams coordina varias sesiones de Claude Code con contexto propio, tareas compartidas y mensajes. Un enjambre de agentes CLI puede incluir otros proveedores. CodeAgentSwarm permite supervisar esas sesiones directamente o delegar en un coordinador; la diferencia está en los proveedores y el espacio de trabajo, no en que solo una opción tenga sesiones independientes.',
    },
  ],
}

export default guide
