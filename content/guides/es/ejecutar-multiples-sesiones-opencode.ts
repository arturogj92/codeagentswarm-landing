import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'ejecutar-multiples-sesiones-opencode',
    locale: 'es',
    title: 'Cómo ejecutar varias sesiones de OpenCode en paralelo',
    metaTitle: 'Varias sesiones de OpenCode en paralelo con Git worktrees',
    metaDescription: 'Abre dos sesiones de OpenCode en worktrees separados con pestañas, tmux o CodeAgentSwarm. Comprueba cada rama y retoma la conversación correcta.',
    intro: `Abre dos pestañas de terminal y ejecuta <code>opencode</code> en cada una. Si los dos agentes van a editar el mismo repositorio, crea antes <a href="#metodo-ventanas-terminal" class="text-neon-cyan hover:text-neon-purple transition-colors">un worktree de Git por tarea</a>. Así cada pestaña tendrá sus archivos y su rama.

En este ejemplo dividiremos un fallo en el pago de una tienda en dos tareas, corregir el código y preparar una prueba de regresión.`,
    ctaText: 'Abre los dos worktrees en CodeAgentSwarm. Puedes ver qué sesión está esperando, revisar los archivos que tocó y volver a las pruebas sin cambiar de ventana.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'paralelo'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'run-multiple-opencode-sessions',
    relatedSlug: 'historial-conversaciones-opencode',
  },
  sections: [
    {
      id: 'respuesta-corta',
      title: 'Cuándo conviene separar las carpetas',
      content: [
        {
          type: 'table',
          headers: ['Qué harán las sesiones', 'Dónde abrirlas'],
          rows: [
            ['Leer el mismo código y responder preguntas', 'Dos pestañas en la misma carpeta si ninguna modifica archivos.'],
            ['Editar proyectos distintos', 'Una pestaña en el directorio de cada proyecto.'],
            [
              'Modificar por separado un repositorio',
              'Un <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">worktree de Git</a> por tarea.',
            ],
            [
              'Informar a un agente que coordina',
              'Usa <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">subagentes de OpenCode</a> desde una sesión principal.',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'De forma predeterminada, <a href="https://opencode.ai/docs/cli/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">los clientes de OpenCode 2 comparten un servicio en segundo plano</a>. Dos conversaciones pueden editar el mismo archivo. La opción <code>--standalone</code> arranca un servidor privado y mantiene el mismo directorio de trabajo.',
        },
      ],
    },
    {
      id: 'metodo-ventanas-terminal',
      title: 'Abre dos sesiones de OpenCode con worktrees de Git',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza en la raíz de un repositorio Git con al menos un commit. Comprueba que los nombres de las ramas y las carpetas estén libres. Los dos worktrees parten de <code>HEAD</code>, así que los cambios sin confirmar se quedan en la carpeta original.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short --branch
git worktree list
git worktree add -b checkout-fix ../checkout-fix HEAD
git worktree add -b checkout-tests ../checkout-tests HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'Busca dos líneas nuevas que terminen en <code>[checkout-fix]</code> y <code>[checkout-tests]</code>. Los dos directorios parten del mismo commit. Instala las dependencias del proyecto en cada uno si hace falta. Los archivos ignorados, como los de configuración local, se quedan en la copia original.',
        },
        { type: 'heading', level: 3, id: 'primera-pestana', text: 'Primera pestaña, la corrección' },
        { type: 'paragraph', text: 'Desde la raíz del repositorio original, inicia la primera sesión.' },
        { type: 'code', language: 'bash', code: 'opencode ../checkout-fix' },
        {
          type: 'paragraph',
          text: 'Dale una tarea concreta. «Corrige el doble redondeo de los descuentos en el total del pedido. Edita solo el cálculo. Dime qué archivos has cambiado y cómo verificar el resultado».',
        },
        { type: 'heading', level: 3, id: 'segunda-pestana', text: 'Segunda pestaña, la prueba de regresión' },
        {
          type: 'paragraph',
          text: 'Abre otra pestaña en la raíz del repositorio original. Inicia la sesión en el otro worktree.',
        },
        { type: 'code', language: 'bash', code: 'opencode ../checkout-tests' },
        {
          type: 'paragraph',
          text: 'Pide «Escribe una prueba que falle cuando el descuento se redondee dos veces. Edita solo las pruebas. Muéstrame la comprobación que falla y el comando que has ejecutado». Esta sesión todavía ve el error original, así que puedes comprobar que la prueba lo detecta.',
        },
        { type: 'heading', level: 3, id: 'ventanas-terminal-desventajas', text: 'Qué siguen compartiendo las dos ventanas' },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Si ambas sesiones levantan un servidor local, elige puertos distintos. Separa las bases de datos si las pruebas escriben en ellas. Los worktrees comparten los servicios externos y aún puede haber conflictos al fusionar las ramas.',
        },
      ],
    },
    {
      id: 'metodo-tmux',
      title: 'Mantén las dos sesiones abiertas con tmux',
      content: [
        {
          type: 'paragraph',
          text: 'En Linux, macOS o WSL con <a href="https://github.com/tmux/tmux/wiki" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">tmux</a> instalado puedes usar dos ventanas con nombre en lugar de pestañas. Empieza en la raíz original tras crear los worktrees. Si ya abriste ambas sesiones, puedes saltarte este paso.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `tmux new-session -d -s checkout -n fix -c "$PWD/../checkout-fix"
tmux new-window -t checkout -n tests -c "$PWD/../checkout-tests"
tmux list-windows -t checkout -F '#{window_name} #{pane_current_path}'
tmux attach -t checkout`,
        },
        {
          type: 'paragraph',
          text: 'Comprueba que <code>fix</code> y <code>tests</code> apunten a carpetas distintas. Ejecuta <code>opencode</code> en cada ventana. Si te desconectas y tmux sigue en marcha, vuelve con <code>tmux attach -t checkout</code>.',
        },
      ],
    },
    {
      id: 'metodo-codeagentswarm',
      title: 'Supervisa los dos worktrees en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Para ver el trabajo desde el escritorio, añade <code>checkout-fix</code> y <code>checkout-tests</code> como proyectos en <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>. Abre una sesión de OpenCode en cada uno. Comprueba la carpeta de cada proyecto antes de enviar las instrucciones.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'La vista de lista muestra el proyecto, el agente y el estado de cada sesión. Las tareas son de ejemplo.',
        },
        { type: 'heading', level: 3, id: 'notificaciones-escritorio', text: 'Atiende cada petición en su sesión' },
        {
          type: 'paragraph',
          text: 'Si el agente que escribe la prueba pide editar el cálculo, comprueba el proyecto en la notificación. Pasa el hallazgo a la sesión de la corrección y reserva la rama de pruebas para reproducir el fallo.',
        },
        { type: 'heading', level: 3, id: 'historial-conversaciones', text: 'Vuelve después de cerrar una ventana' },
        {
          type: 'paragraph',
          text: 'Vuelve al worktree donde empezaste. Ejecuta <code>opencode session list</code>, <a href="/es/guias/historial-conversaciones-opencode#historial-nativo-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">localiza el identificador de la sesión</a> y comprueba la carpeta antes de enviar un mensaje. En 2.7.0, <code>opencode --session ID</code> puede crear una sesión si ese identificador no existe. No lo escribas de memoria.',
        },
        {
          type: 'paragraph',
          text: 'Si ves títulos parecidos en las dos terminales, ejecuta estas comprobaciones en cada carpeta. Contrasta la rama y la ruta completa con la tarea. Si un chat aparece en la CLI y falta en la aplicación, revisa <a href="/es/guias/historial-conversaciones-opencode#historial-buscable-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">el historial de OpenCode 1 y 2 en CodeAgentSwarm</a>.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git rev-parse --show-toplevel
git branch --show-current
opencode --version`,
        },
      ],
    },
    {
      id: 'comparativa',
      title: 'Revisa ambos cambios antes de juntarlos',
      content: [
        { type: 'heading', level: 3, id: 'diffs-archivos', text: 'Comprueba las dos ramas desde el directorio original' },
        {
          type: 'code',
          language: 'bash',
          code: `git -C ../checkout-fix status --short --branch
git -C ../checkout-fix diff --stat HEAD
git -C ../checkout-tests status --short --branch
git -C ../checkout-tests diff --stat HEAD`,
        },
        {
          type: 'paragraph',
          text: 'Busca en <code>git status</code> los archivos de prueba nuevos que todavía no aparezcan en el diff. Revisa cada cambio, integra las ramas como suelas hacerlo y repite la prueba. Debe fallar con el código original y pasar con la corrección. Conserva ambos worktrees hasta guardar los cambios.',
        },
        {
          type: 'paragraph',
          text: 'Consulta los comandos de worktree en la <a href="https://git-scm.com/docs/git-worktree" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">documentación de Git</a>. Si usas otra CLI para revisar, puedes aplicar la misma separación a <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Claude Code</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Pueden trabajar dos sesiones de OpenCode en la misma carpeta?',
      answer: 'Sí. Las dos sesiones ven los mismos archivos, incluidos los cambios sin confirmar. Conviene usar worktrees distintos si las dos van a escribir por separado.',
    },
    {
      question: '¿Necesito varias cuentas de OpenCode para abrir varias sesiones?',
      answer: 'Puedes iniciar varias sesiones con el mismo proveedor configurado. Sus límites de uso y su facturación siguen aplicándose al conjunto de peticiones. Abrir otra terminal no añade cuota.',
    },
    {
      question: '¿Evita --standalone que una sesión cambie los archivos de otra?',
      answer: 'No. Esa opción arranca un servidor privado de OpenCode. Para separar los cambios, abre una carpeta de trabajo por tarea.',
    },
  ],
}

export default guide
