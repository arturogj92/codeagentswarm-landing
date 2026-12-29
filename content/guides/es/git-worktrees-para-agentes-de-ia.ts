import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'git-worktrees-para-agentes-de-ia',
    locale: 'es',
    title: 'Git worktrees para agentes de IA: da a cada agente su propio checkout',
    metaTitle: 'Git worktrees para agentes de IA: varios agentes en un repo',
    metaDescription: 'Crea worktrees para Claude Code y Codex. Verifica rutas y ramas, localiza cambios ausentes y prueba el resultado conjunto antes de limpiar.',
    intro: 'Da un worktree de Git a cada agente que vaya a editar. Parte del mismo commit, comprueba las rutas y prueba el cambio conjunto antes de retirar carpetas. Puedes reproducir la prueba de aislamiento con Git y Node.js sin una cuenta de IA.',
    ctaText: 'Activa Git Worktree en una sesión nueva de CodeAgentSwarm y verifica la carpeta antes de que el agente escriba.',
    ctaAgent: 'multi',
    highlightedWords: ['Git worktrees', 'agentes de IA'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-29',
    relatedSlug: 'enjambre-de-agentes-cli-ia',
    alternateSlug: 'git-worktrees-for-ai-coding-agents',
  },
  sections: [
    {
      id: 'the-problem',
      title: 'Comprueba qué compartirían tus agentes',
      content: [
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'Abre una terminal en cada sesión. Si coinciden las rutas raíz, ambas ven los mismos archivos y el mismo índice de Git. Ejecuta estos comandos en las dos.',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git rev-parse --show-toplevel
git status --short --branch
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'Imagina que Claude Code edita <code>auth.ts</code> y Codex escribe un test en otro archivo. Si comparten carpeta, Codex puede probar una corrección a medio hacer. Un cambio de rama modifica los archivos que ven ambos.',
        },
        {
          type: 'paragraph',
          text: 'Para que la segunda sesión revise una versión estable, dale el identificador de un commit. Si necesita ejecutar tests o editar por separado, dale otra copia de ese commit.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Aunque uses carpetas distintas, los procesos comparten el equipo. Asigna puertos, bases de datos de prueba y rutas de salida diferentes si las tareas coinciden.',
        },
        {
          type: 'paragraph',
          text: 'Los ejemplos requieren un repositorio con al menos un commit. Usa nombres de rama nuevos y rutas libres en tu equipo.',
        },
        {
          type: 'paragraph',
          text: 'Una vez definido el reparto de archivos y el aislamiento, puedes poner el trabajo en cola con <a href="/es/guias/kanban-automatico-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">Auto Kanban</a>.',
        },
      ],
    },
    {
      id: 'what-is-a-worktree',
      title: '¿Qué es un git worktree?',
      content: [
        {
          type: 'paragraph',
          text: 'Un worktree enlazado es otra copia de trabajo del repositorio. Tiene sus propios archivos, HEAD e índice. En esa carpeta, <code>.git</code> suele ser un archivo que apunta a los datos administrativos de Git.',
        },
        {
          type: 'paragraph',
          text: 'Cada copia permite preparar cambios distintos. Los worktrees comparten objetos y la mayoría de referencias, incluidas las ramas locales. Un commit de una copia queda disponible en las otras sin hacer push.',
        },
        {
          type: 'paragraph',
          text: 'Desde el repositorio original, usa <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktree add</a> para crear una rama en el commit actual.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b feature-x ../feature-x HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'La carpeta nueva parte del último commit. Las ediciones locales pendientes y los archivos sin seguimiento se quedan en la carpeta original. Revisa la nueva copia antes de retirarla.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git -C ../feature-x status --short --branch
git log --oneline HEAD..feature-x`,
        },
        {
          type: 'heading',
          level: 3,
          text: '¿Cuándo puedes retirar un worktree?',
          id: 'worktrees-vs-clones',
        },
        {
          type: 'paragraph',
          text: 'Si hay archivos pendientes, guárdalos primero. El historial muestra los commits de <code>feature-x</code> ausentes del HEAD actual. Revísalos antes de limpiar. Cuando el trabajo esté a salvo y la carpeta limpia, ejecuta <code>git worktree remove ../feature-x</code>. La rama se conserva.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Por defecto, Git impide tener la misma rama abierta dos veces. Busca la ruta en <code>git worktree list</code> antes de crear otra rama.',
        },
      ],
    },
    {
      id: 'the-manual-way',
      title: 'Crea un worktree por agente que vaya a editar',
      content: [
        {
          type: 'paragraph',
          text: 'Para un cambio de autenticación, asigna la implementación a una sesión y los tests a otra. Desde la copia principal, crea las dos antes de que ninguna haga commit.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b agent-auth ../agent-auth HEAD
git worktree add -b agent-tests ../agent-tests HEAD
git -C ../agent-auth rev-parse HEAD
git -C ../agent-tests rev-parse HEAD`,
        },
        {
          type: 'paragraph',
          text: 'Los dos identificadores deben coincidir al empezar. Da a cada agente su carpeta y la lista de archivos que puede editar. Pide a ambos el identificador del commit y las pruebas ejecutadas.',
        },
        {
          type: 'paragraph',
          text: 'El worktree de tests aún contiene la implementación original. Que pase un test allí no valida la otra rama. Sigue el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio con Claude Code y Codex</a> para ejecutarlo antes y después de integrar la corrección.',
        },
      ],
    },
    {
      id: 'missing-changes',
      title: '¿Por qué falta un archivo en el otro worktree?',
      content: [
        {
          type: 'table',
          headers: ['Qué ves', 'Qué comprobar'],
          rows: [
            ['Las dos sesiones comparten raíz', 'Una sesión abrió la carpeta equivocada. Detén las ediciones antes de corregirla.'],
            ['Un archivo marcado con <code>??</code>', 'Git aún no lo sigue. Decide si corresponde al repositorio o debe quedarse en local.'],
            ['El commit está en otra rama', 'Ejecuta <code>git log --oneline HEAD..agent-auth</code> desde la copia de tests. Integra los cambios antes de probarlos juntos.'],
            ['La app no arranca', 'Comprueba las dependencias, la configuración local y si otro servidor ocupa el puerto.'],
          ],
        },
      ],
    },
    {
      id: 'local-isolation-check',
      title: 'Prueba reproducible: dos sesiones editan el mismo archivo',
      content: [
        {
          type: 'paragraph',
          text: 'El 5 de septiembre de 2026 comprobamos el servicio de worktrees de CodeAgentSwarm con un repositorio temporal de Git en macOS. Creó dos ramas; escribimos un valor distinto en example.txt en cada copia y verificamos que el original seguía intacto. Fueron ediciones deterministas de archivos, no tareas generadas por IA ni una prueba de velocidad.',
        },
        {
          type: 'table',
          headers: [
            'Copia de trabajo',
            'Valor tras las dos ediciones',
          ],
          rows: [
            [
              'main',
              'baseline',
            ],
            [
              'A',
              'change A',
            ],
            [
              'B',
              'change B',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Descarga el <a href="/examples/worktree-isolation.mjs" download class="text-neon-cyan hover:text-neon-purple transition-colors">worktree-isolation.mjs</a> y ejecútalo con Node.js y Git instalados. Reproduce la misma comprobación de aislamiento con Git, sin la app ni llamadas a modelos de pago, y elimina su repositorio temporal al terminar.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'node worktree-isolation.mjs',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Esta prueba comprueba solo el aislamiento de archivos. Los worktrees comparten el historial de Git y las aplicaciones pueden compartir puertos, bases de datos o servicios externos. Los cambios en las mismas líneas pueden entrar en conflicto al fusionar. Revisa cada diff y ejecuta tus tests antes de fusionar.',
        },
        {
          type: 'paragraph',
          text: 'Para probar el flujo en la app, <a href="/es#download" class="text-neon-cyan hover:text-neon-purple transition-colors">descarga CodeAgentSwarm</a>, activa Git Worktree en dos terminales nuevos y comprueba sus carpetas antes de empezar.',
        },
      ],
    },
    {
      id: 'automatic-in-codeagentswarm',
      title: 'Cómo lo hace CodeAgentSwarm automáticamente',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm puede preparar la carpeta de trabajo al iniciar la sesión. Las comprobaciones son las mismas que para un worktree creado a mano.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'El interruptor Git Worktree',
          id: 'the-toggle',
        },
        {
          type: 'paragraph',
          text: 'Al crear una sesión en un proyecto Git, activa Git Worktree en las opciones. Comprueba el directorio y la rama cuando se abra la sesión.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Qué crea',
          id: 'what-it-creates',
        },
        {
          type: 'paragraph',
          text: 'En un repositorio individual, la versión 2.6.0 crea <code>.codeagentswarm/worktrees/&lt;slug&gt;</code> con una rama nueva <code>cas/&lt;slug&gt;</code> desde el HEAD local. Haz commit de los cambios necesarios antes de empezar.',
        },
        {
          type: 'paragraph',
          text: 'La app añade <code>.codeagentswarm/</code> al <code>.gitignore</code> del repositorio si hace falta. Un proyecto también puede indicar qué archivos locales copiar en <code>.worktreeinclude</code>. Revisa la lista antes de dar por hecho que las dos sesiones tienen la misma configuración.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si falta la carpeta prevista, pausa las ediciones. Verifica que hay un primer commit y contrasta <code>git rev-parse --show-toplevel</code> con <code>git worktree list</code>.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Revisión y limpieza',
          id: 'always-on-and-cleanup',
        },
        {
          type: 'paragraph',
          text: 'Abre Worktrees en los ajustes. Revisa las copias con cambios pendientes o commits fuera de la rama principal.',
        },
        {
          type: 'paragraph',
          text: 'Conserva los archivos que sigas necesitando, incluidos los datos locales que Git ignora. Un estado limpio por sí solo no indica si esos archivos importan.',
        },
        {
          type: 'image',
          alt: 'El panel Git Projects de CodeAgentSwarm agrupando cada repositorio y listando sus git worktrees, cada uno en su propia rama cas/ con una etiqueta WORKTREE y un botón Open',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'El panel Git Projects agrupa cada repo y lista sus worktrees, cada uno en su rama cas/. Ábrelos, revisa los cambios o fusiónalos y elimínalos desde un solo sitio.',
        },
      ],
    },
    {
      id: 'why-it-unlocks-a-swarm',
      title: 'Comprueba el resultado conjunto',
      content: [
        {
          type: 'paragraph',
          text: 'Revisa cada rama frente al commit inicial. Intégralas en una rama de revisión, ejecuta allí los tests y anota qué commit conjunto los ha pasado.',
        },
        {
          type: 'paragraph',
          text: 'Si dos cambios afectan a las mismas líneas, revisa el conflicto. Incluso una integración sin conflictos puede alterar lo que comprobó el otro agente.',
        },
        {
          type: 'paragraph',
          text: 'Para una tarea corta, usa la <a href="/es/guias/git-worktree-vs-rama-agentes-ia-en-paralelo" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa de ramas, clones y worktrees</a> para decidir si necesitas otra copia.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: '¿Nuevo en ejecutar varios agentes a la vez? Mira <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar varias sesiones de Claude Code</a> para Claude en concreto, o la guía del <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">enjambre de agentes opencode</a> si opencode es tu agente principal. Los worktrees se aplican igual a todos.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es un git worktree?',
      answer: 'Una carpeta de trabajo enlazada con su propio HEAD e índice que comparte objetos y la mayoría de las referencias con el repositorio original.',
    },
    {
      question: '¿Cómo ayudan los git worktrees a ejecutar varios agentes de IA en un repo?',
      answer: 'Cada agente trabaja en su propia copia y mantiene allí las ediciones pendientes. Aún hay que revisar y probar los cambios juntos.',
    },
    {
      question: '¿Son mejores los git worktrees que clonar el repo para cada agente?',
      answer: 'Los worktrees ahorran espacio de objetos en un mismo equipo. Usa clones si necesitas repositorios Git independientes o trabajas en máquinas distintas.',
    },
    {
      question: '¿Cómo usa CodeAgentSwarm los git worktrees?',
      answer: 'Activa Git Worktree en una sesión nueva. Para un repositorio individual la app parte del HEAD local. Comprueba la carpeta y la rama antes de pedir cambios.',
    },
    {
      question: '¿Siempre necesito worktrees para ejecutar agentes en paralelo?',
      answer: 'Una sola copia suele bastar para trabajar por turnos o comentar un commit fijo en modo de solo lectura. Usa copias separadas si las tareas editan o ejecutan tests que dependen de los archivos del disco.',
    },
  ],
}

export default guide
