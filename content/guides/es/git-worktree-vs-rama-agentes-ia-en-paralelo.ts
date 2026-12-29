import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'git-worktree-vs-rama-agentes-ia-en-paralelo',
    locale: 'es',
    title: 'Git worktree o rama para agentes de IA en paralelo',
    metaTitle: 'Git worktree, rama o clon para agentes de IA en paralelo',
    metaDescription: 'Decide si Claude Code y Codex necesitan una copia, worktrees o clones independientes. Compara los archivos, tests en paralelo, historial y espacio en disco.',
    intro: 'Usa una rama en una carpeta para tareas por turnos. Si dos agentes editan a la vez, dales worktrees en ramas distintas. Elige clones si necesitan repositorios independientes o equipos diferentes.',
    ctaText: 'Elige la carpeta de cada agente y compara los cambios antes de integrarlos.',
    ctaAgent: 'multi',
    highlightedWords: ['Git worktree vs rama', 'agentes de IA en paralelo'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-29',
    alternateSlug: 'git-worktree-vs-branch-parallel-ai-agents',
    relatedSlug: 'git-worktrees-para-agentes-de-ia',
  },
  sections: [
    {
      id: 'the-real-question',
      title: '¿Qué opción encaja con tu tarea?',
      content: [
        {
          type: 'table',
          headers: ['Tu situación', 'Por dónde empezar'],
          rows: [
            ['Un agente edita y tú revisas después', 'Una copia y una rama para la tarea.'],
            ['Codex revisa un commit mientras Claude edita', 'Puede bastar una carpeta si la revisión solo lee ese commit.'],
            ['Dos agentes editan o prueban versiones distintas', 'Un worktree por versión. Separa los recursos de cada proceso de pruebas.'],
            ['Escritorio local y máquina remota', 'Un clon en cada equipo y el mismo commit de partida.'],
          ],
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'paragraph',
          text: 'Imagina que Claude Code edita un formulario de compra y Codex revisa el commit de ayer. Si Codex solo lee ese commit, ambos pueden trabajar en el mismo repositorio. Si ejecuta la aplicación del disco, puede recoger las ediciones pendientes de Claude.',
        },
        {
          type: 'paragraph',
          text: 'Elige según lo que lea, escriba y ejecute cada proceso. Revisar un commit en modo de solo lectura y lanzar un test de integración sobre los archivos del disco requieren cosas distintas.',
        },
      ],
    },
    {
      id: 'switching-branches',
      title: 'Opción A: un árbol de trabajo, cambiar de rama',
      content: [
        {
          type: 'paragraph',
          text: 'Crea una rama para un cambio y sigue en la misma carpeta. Termina o guarda ese trabajo antes de cambiar a otra rama.',
        },
        {
          type: 'paragraph',
          text: 'Una rama es una referencia móvil a un commit. Todas las terminales de esta copia ven sus archivos y comparten el índice. Comprueba la rama desde las dos sesiones.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git branch --show-current
git status --short --branch
git rev-parse --show-toplevel`,
        },
        {
          type: 'paragraph',
          text: 'Si un agente cambia de rama, el otro ve ese mismo cambio. Git también puede impedir el cambio de rama si sobrescribiría trabajo pendiente.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Para una revisión sin compilación ni tests, da al revisor el identificador exacto del commit y pídele que consulte <code>git show</code> de ese commit.',
        },
      ],
    },
    {
      id: 'multiple-clones',
      title: 'Opción B: un clon completo por agente',
      content: [
        {
          type: 'paragraph',
          text: 'Usa clones si trabajas en máquinas distintas o necesitas ramas locales y configuración del repositorio independientes. Desde la carpeta que contiene un repositorio local llamado <code>app</code>, puedes probar con una carpeta nueva.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git clone --no-local ./app ./app-review
git -C ./app-review remote -v`,
        },
        {
          type: 'paragraph',
          text: 'En este ejemplo, origin apunta al repositorio local. Para colaborar mediante un remoto alojado, clona ese remoto. Los archivos pendientes de commit se quedan en la copia original.',
        },
        {
          type: 'paragraph',
          text: 'Los clones independientes pueden tener distintas ramas locales y ajustes de remotos. Todavía tienes que coordinar bases de datos, credenciales y puertos compartidos.',
        },
      ],
    },
    {
      id: 'worktrees',
      title: 'Opción C: git worktrees, un solo repo compartido',
      content: [
        {
          type: 'paragraph',
          text: 'Con <a href="https://git-scm.com/docs/git-worktree" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">git worktree</a>, deja la primera tarea en la carpeta actual. Desde ahí, crea una rama nueva para la segunda tarea en el mismo commit.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git worktree add -b review-tests ../app-tests HEAD
git worktree list`,
        },
        {
          type: 'paragraph',
          text: 'La segunda copia parte del commit indicado. Cada carpeta tiene archivos e índice propios. Un <code>git add</code> en una deja intacto el índice de la otra.',
        },
        {
          type: 'paragraph',
          text: 'Si los tests necesitan una corrección aún sin commit, decide primero cuándo integrarla. Para resultados inesperados, consulta <a href="/es/guias/git-worktrees-para-agentes-de-ia#missing-changes" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo localizar un cambio que falta</a>.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Por defecto, Git impide abrir una rama que ya está en uso en otro worktree. Da una rama distinta a cada tarea que edite.',
        },
      ],
    },
    {
      id: 'quick-comparison',
      title: 'Comparativa rápida',
      content: [
        {
          type: 'paragraph',
          text: 'Antes de decidir, compara el uso de disco, el estado compartido y la limpieza.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Trabajo simultáneo',
          id: 'compare-parallel',
        },
        {
          type: 'list',
          items: [
            '<strong>Una copia.</strong> Adecuada para un solo editor o para revisar un commit fijo.',
            '<strong>Clones.</strong> Cada agente tiene su repositorio y carpeta.',
            '<strong>Worktrees.</strong> Cada agente tiene archivos e índice independientes.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Peso y disco',
          id: 'compare-weight',
        },
        {
          type: 'list',
          items: [
            '<strong>Una copia.</strong> Un juego de archivos y dependencias instaladas.',
            '<strong>Clones.</strong> Los almacenes de objetos independientes pueden ocupar más. El coste depende de cómo se clone.',
            '<strong>Worktrees.</strong> Comparten objetos de Git. Las dependencias y compilaciones pueden ocupar espacio por cada copia.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Remotos e historial',
          id: 'compare-remotes',
        },
        {
          type: 'list',
          items: [
            '<strong>Una copia.</strong> Todos ven la rama y el índice actuales.',
            '<strong>Clones.</strong> Cada clon obtiene cambios de sus propios remotos.',
            '<strong>Worktrees.</strong> Las referencias a ramas y los objetos se comparten. Cada copia tiene su propio HEAD.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          text: 'Limpieza',
          id: 'compare-cleanup',
        },
        {
          type: 'list',
          items: [
            '<strong>Una copia.</strong> Guarda los cambios pendientes antes de cambiar de tarea.',
            '<strong>Clones.</strong> Revisa commits sin publicar y archivos locales que debas conservar.',
            '<strong>Worktrees.</strong> Revisa la carpeta y los commits locales antes de usar <code>git worktree remove</code>.',
          ],
        },
        {
          type: 'divider',
        },
        {
          type: 'paragraph',
          text: 'En los tres casos, asigna los puertos y las bases de datos de prueba por tarea.',
        },
      ],
    },
    {
      id: 'when-a-branch-is-fine',
      title: 'Cuándo basta con una rama',
      content: [
        {
          type: 'paragraph',
          text: 'Puedes trabajar por turnos con un agente en la misma rama. Pide el cambio, revisa el diff, ejecuta las pruebas y haz commit antes de pasar a la siguiente tarea.',
        },
        {
          type: 'paragraph',
          text: 'Incluso los cambios en archivos distintos pueden interactuar a través del archivo de bloqueo de dependencias, código generado o el entorno de tests. Si ambas tareas necesitan archivos estables, separa las copias.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Practica en un repositorio desechable con el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de tres tests</a>. Observa qué demuestra cada rama antes y después de integrarla.',
        },
      ],
    },
    {
      id: 'in-codeagentswarm',
      title: 'Cómo usa los worktrees CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Al crear la sesión, elige el proyecto y decide si la tarea puede compartir carpeta. Si un segundo agente también va a editar, activa Git Worktree.',
        },
        {
          type: 'paragraph',
          text: 'En la versión 2.6.0, el worktree de un repositorio individual parte de una rama nueva desde el HEAD local. Comprueba proyecto y rama en cada sesión antes de permitir cambios.',
        },
        {
          type: 'paragraph',
          text: 'Consulta <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo crear y retirar worktrees</a> para ver los comandos, la prueba de aislamiento y los pasos para localizar archivos que falten.',
        },
        {
          type: 'image',
          alt: 'El panel Git Projects de CodeAgentSwarm agrupando cada repositorio y listando sus git worktrees, cada uno en su propia rama cas/ con una etiqueta WORKTREE y un botón Open',
          src: '/images/guides/git-worktrees-panel.png',
          caption: 'CodeAgentSwarm mantiene cada worktree a la vista: el panel Git Projects los agrupa por repo, cada uno en su rama cas/, listos para abrir o fusionar.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Git worktree vs rama: ¿cuál es la diferencia para agentes en paralelo?',
      answer: 'Una rama apunta a un commit. Un worktree da a cada proceso una carpeta con archivos e índice propios. Puedes usar una rama por worktree.',
    },
    {
      question: '¿Puedo simplemente cambiar de rama para ejecutar varios agentes de IA?',
      answer: 'Cambiar de rama sirve para trabajar por turnos. Todas las sesiones de la carpeta ven el cambio de rama y comparten los archivos.',
    },
    {
      question: '¿Son mejores los git worktrees que clonar el repo para cada agente?',
      answer: 'Los worktrees comparten objetos de Git y son prácticos en un solo equipo. Los clones sirven para máquinas distintas o para configuraciones independientes.',
    },
    {
      question: '¿Cuándo basta con una rama?',
      answer: 'Usa una copia al trabajar por turnos o revisar un commit concreto. Separa las copias si los agentes necesitan editar o probar por su cuenta.',
    },
    {
      question: '¿Cómo gestiona los worktrees CodeAgentSwarm?',
      answer: 'Activa Git Worktree en una sesión nueva y comprueba la rama y la carpeta antes de editar. La app muestra los worktrees en Proyectos Git.',
    },
  ],
}

export default guide
