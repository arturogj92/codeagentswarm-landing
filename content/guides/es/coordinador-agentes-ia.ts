import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'coordinador-agentes-ia',
    locale: 'es',
    title: 'Cómo coordinar Claude Code, Codex y otros agentes de programación',
    metaTitle: 'Coordinador de agentes de IA para Claude Code y Codex',
    metaDescription: 'Pide a Claude Code una corrección y a Codex una revisión desde un Chat. Elige un coordinador de proyecto o global y comprueba los resultados de cada sesión.',
    intro: `Pide al coordinador de proyecto que encargue a Claude Code corregir un fallo y a Codex revisar el commit que lo resuelve. Puedes leer cada sesión por separado y recibir los resultados en un solo Chat.

Usa el coordinador global cuando el cambio afecte a varios proyectos, por ejemplo, la página de pago y la API que calcula los gastos de envío.`,
    highlightedWords: ['Claude Code', 'Codex'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-29',
    ctaText: 'Abre New agent, elige tu proyecto y activa Coordinator. Empieza con un cambio y pide a un segundo proveedor que revise el commit resultante.',
    ctaAgent: 'multi',
    alternateSlug: 'ai-coding-agent-coordinator',
    relatedSlug: 'enjambre-de-agentes-cli-ia',
  },
  sections: [
    {
      id: 'what-a-coordinator-is',
      title: 'Qué es un coordinador de agentes IA',
      content: [
        {
          type: 'paragraph',
          text: 'El coordinador es un Chat de CodeAgentSwarm. Puedes pedirle que abra sesiones, dé un encargo a cada una y reúna los resultados. Indica el proveedor si quieres que un agente concreto se ocupe de una parte.',
        },
        {
          type: 'demo',
          demo: 'coordinators',
          caption: 'Un coordinador planifica el trabajo, abre sesiones en segundo plano y te responde en el mismo Chat.',
        },
        {
          type: 'paragraph',
          text: 'No es una caja negra. Cada sesión de trabajo es una sesión real que puedes abrir, leer y a la que puedes escribir. Los mensajes que el coordinador manda a una sesión aparecen marcados en su Chat con una franja Coordinator y el tipo de mensaje, como Assignment, Follow-up o Correction. Siempre sabes qué instrucciones son tuyas y cuáles del coordinador.',
        },
        {
          type: 'paragraph',
          text: `Si nunca has trabajado con agentes en paralelo, empieza por la <a href="/es/guias/enjambre-de-agentes-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del enjambre de agentes de Claude Code</a>. El coordinador es el siguiente paso: el mismo enjambre, con un agente al mando de los traspasos.`,
        },
      ],
    },
    {
      id: 'project-vs-global-coordinator',
      title: 'Coordinador de proyecto o coordinador global',
      content: [
        {
          type: 'paragraph',
          text: 'Hay dos tipos, y puedes tener los dos funcionando a la vez.',
        },
        {
          type: 'table',
          headers: ['', 'Coordinador de proyecto', 'Coordinador global'],
          rows: [
            ['Alcance', 'Un proyecto, con sus worktrees', 'Todos tus proyectos locales, desde un Chat'],
            ['Ve', 'Los Chats abiertos de ese proyecto', 'Todos los proyectos configurados, incluidos los nuevos'],
            ['Reparte a', 'Sesiones de trabajo', 'Coordinadores de proyecto o sesiones de trabajo directamente'],
            ['Cuántos', 'Uno por proyecto', 'Uno'],
            ['Ideal para', 'Una funcionalidad, una tanda de bugs, un refactor en un repo', 'Trabajo que cruza varios repos: web, API y móvil'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si ya existe un coordinador para ese alcance, la app te ofrece "Open coordinator" y te lleva a la misma conversación en lugar de crear otra. Los coordinadores aparecen fijados delante del resto de sesiones en Grid, Tabs y List. En Tabs y List llevan un borde de color, y List tiene su propio grupo Coordinators.',
        },
      ],
    },
    {
      id: 'start-a-coordinator',
      title: 'Cómo arrancar un coordinador',
      content: [
        {
          type: 'list',
          items: [
            'Activa Session communication en Settings › Privacy. Los coordinadores lo necesitan, y solo se aplica a las sesiones nuevas.',
            'Pulsa New agent.',
            'Para un coordinador global, elige "Global coordinator" encima del buscador de proyectos. Para uno de proyecto, elige el proyecto y activa "Coordinator" en las opciones de arranque.',
            'Elige el agente sobre el que corre el coordinador y pulsa "Start coordinator".',
            'Elige el modelo dentro del Chat, como en cualquier otra sesión de Chat.',
            'Indica el resultado, los archivos que puede modificar cada agente y en qué momento quieres revisar el trabajo.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'También puedes arrancar un coordinador desde la app móvil: New session › Coordinator, luego Project o Global y el agente. Se ejecuta en tu ordenador.',
        },
      ],
    },
    {
      id: 'what-the-coordinator-does',
      title: 'Qué hace el coordinador con tu objetivo',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'Identifica las dependencias',
          id: 'splits-the-work',
        },
        {
          type: 'paragraph',
          text: 'Cambiar una API y traducir un texto suelen ser tareas independientes. Para revisar la API, en cambio, hay que esperar a que el cambio esté disponible. Pide al coordinador que indique la rama o el commit que va a entregar al revisor.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Abre sesiones en segundo plano, con el agente y el modelo adecuados',
          id: 'opens-workers',
        },
        {
          type: 'paragraph',
          text: 'Para cada pieza, el coordinador abre una sesión de trabajo con el agente y el modelo que encajan. Puede ser un LLM distinto al del propio coordinador. Las sesiones se abren en segundo plano: tu conversación actual, tu pestaña y el foco del teclado se quedan donde estaban. Entra en una sesión cuando quieras verla trabajar o meter mano.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Las sesiones hablan entre ellas',
          id: 'sessions-talk',
        },
        {
          type: 'paragraph',
          text: 'Las sesiones con Session communication pueden hacerle a otra sesión una pregunta concreta y recibir la respuesta, que aparece como una tarjeta de petición en el Chat. La sesión del frontend puede preguntarle a la de la API qué devuelve un endpoint, en lugar de adivinarlo o esperarte a ti.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Te responde en el mismo Chat',
          id: 'reports-back',
        },
        {
          type: 'paragraph',
          text: 'Cuando una sesión que abrió el coordinador termina un turno o necesita tu respuesta, el coordinador puede recibir un aviso en el Chat. Abre <strong>Coordinator settings</strong> junto al título para revisar el encargo, la sesión y las pruebas aportadas. Un turno terminado puede incluir una pregunta o una prueba fallida.',
        },
        {
          type: 'paragraph',
          text: 'Puedes pedir un resumen cuando quieras. Si prefieres comprobar varias sesiones por tu cuenta, abre el <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">panel de sesiones</a>.',
        },
      ],
    },
    {
      id: 'review-handoff',
      title: 'Pide a Codex que revise un cambio concreto de Claude Code',
      content: [
        {
          type: 'paragraph',
          text: 'Puedes <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">reproducir el fallo del ejemplo de los envíos</a>. Para después del primer commit. Dale esta instrucción al coordinador del proyecto que contiene <code>shipping.cjs</code>.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Pide a Claude Code que corrija shipping.cjs en una rama nueva. El envío cuesta 490 céntimos por debajo de 5000 y es gratis desde 5000. Haz un commit local solo con ese archivo.

Cuando tengas el identificador del commit, pásaselo a Codex para una revisión de solo lectura. Que compruebe los importes 4999, 5000 y 5001 en esa versión. Si no ve el commit, para y avísame.

Devuélveme el identificador, los tres resultados y los problemas pendientes. Yo me encargo de integrar y publicar.`,
        },
        {
          type: 'paragraph',
          text: 'Los costes esperados son 490, 0 y 0 céntimos. Si el segundo da 490, compara el commit revisado con el que entregó Claude Code. Una copia de trabajo limpia en otra rama todavía puede contener el fallo original.',
        },
      ],
    },
    {
      id: 'automatic-reviews',
      title: '¿Cuándo conviene activar Auto-supervise?',
      content: [
        {
          type: 'paragraph',
          text: 'Para un parche corto suele bastar el aviso de fin de turno. Si una suite de pruebas puede quedarse bloqueada, abre <strong>Auto-supervise</strong> encima del cuadro de mensaje del coordinador en el escritorio. Elige una frecuencia y una duración. Por ejemplo, cada 10 minutos durante una hora. También puedes elegir si el final de una sesión adelanta la revisión.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Las revisiones periódicas vienen desactivadas y pueden consumir cuota. El móvil sigue el ajuste del escritorio. Comprueba los resultados antes de integrar los cambios.',
        },
      ],
    },
    {
      id: 'example-prompts',
      title: 'Prompts de ejemplo que enseñan lo que puede hacer',
      content: [
        {
          type: 'paragraph',
          text: 'Marca un punto de revisión que puedas comprobar. Estos cuatro ejemplos sirven para proyectos distintos.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Sacar una página de precios en web, API y móvil',
          id: 'prompt-pricing-page',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Vamos a lanzar un plan anual. Añádelo a la página de precios del proyecto web, mete el precio y la opción de pago en la API y enséñalo en la pantalla de mejora de la app móvil. Usa Claude para la API, Codex para la web y un modelo más barato para los textos del móvil. Avísame cuando las tres partes estén listas para revisar.',
        },
        {
          type: 'paragraph',
          text: 'Esto es trabajo para el coordinador global, porque toca tres proyectos.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si dos sesiones editan el mismo repositorio, comprueba sus carpetas antes de empezar. Usa <a href="/es/guias/git-worktrees-para-agentes-de-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">worktrees de Git distintos</a> para separar los cambios.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Arreglar una tanda de bugs',
          id: 'prompt-bug-batch',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Aquí tienes seis bugs reportados esta semana. Agrupa los que tengan la misma causa, arregla cada grupo en su propia sesión con un test de regresión y dame un único resumen con lo que ha cambiado y lo que no has podido reproducir.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Preparar una release',
          id: 'prompt-release',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Prepara la versión 3.2. Una sesión pasa los tests y arregla lo que falle, otra actualiza el changelog con los commits desde la 3.1 y otra revisa la documentación de las pantallas que han cambiado. No subas nada. Lo reviso y lo publico yo.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Comparar dos enfoques antes de elegir',
          id: 'prompt-compare',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Tenemos que cambiar la librería de fechas. Que una sesión pruebe la migración con la librería A y otra con la librería B, y dame una comparativa: tamaño del diff, tests que fallan y cualquier cosa que parezca arriesgada.',
        },
      ],
    },
    {
      id: 'coordinator-vs-auto-kanban-vs-sessions',
      title: '¿Coordinador, Kanban automático o sesiones en paralelo?',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm te da tres formas de trabajar en paralelo. Cada una resuelve un problema distinto.',
        },
        {
          type: 'table',
          headers: ['Usa', 'Cuándo'],
          rows: [
            ['Coordinador', 'Un objetivo que hay que dividir, con partes que dependen unas de otras, agentes distintos para cada parte y un solo sitio donde preguntar cómo va.'],
            ['Kanban automático', 'Una lista de tareas independientes que ya conoces. Las encolas con los ajustes de cada una y arrancan solas.'],
            ['Sesiones en paralelo', 'Unos pocos trabajos que quieres llevar tú, prompt a prompt.'],
          ],
        },
        {
          type: 'paragraph',
          text: `La <a href="/es/guias/kanban-automatico-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">guía del Kanban automático</a> explica la cola en detalle, y <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">ejecutar varias sesiones de Claude Code</a> cubre la forma manual. Se combinan bien: un coordinador para la funcionalidad y el carril Auto para la lista de arreglos pequeños.`,
        },
      ],
    },
    {
      id: 'limits-and-safety',
      title: 'Límites y seguridad: qué necesita tu confirmación',
      content: [
        {
          type: 'paragraph',
          text: 'Un coordinador puede hacer mucho, así que conviene saber dónde están los límites:',
        },
        {
          type: 'list',
          items: [
            'Cerrar una sesión que sigue trabajando, tiene mensajes en cola o espera una aprobación necesita tu confirmación en la app de escritorio. Un coordinador solo puede cerrar las sesiones que abrió él.',
            'El Chat del coordinador mantiene sus permisos normales de archivos, comandos y aprobaciones. Ser coordinador no le da permisos extra.',
            'Puedes activar revisiones periódicas con Auto-supervise en el Chat de escritorio. Las revisiones pueden consumir cuota del modelo.',
            'Si cambias el encargo a mitad de una tarea, comprueba en el Chat de esa sesión cuándo llega la corrección. Algunos agentes la reciben en el siguiente turno.',
            'Cerrar el Chat del coordinador termina su papel. Las sesiones en marcha no se interrumpen y la conversación queda en History.',
            'Si una sesión se ejecuta en otro ordenador, comprueba qué proyecto y qué equipo ha elegido el coordinador.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          content: `Cada sesión de trabajo gasta la cuota de su proveedor. Un plan con cinco sesiones puede gastar mucho en una tarde. Un <a href="/es/guias/limite-semanal-claude-code-presupuesto-diario" class="text-neon-cyan hover:text-neon-purple transition-colors">presupuesto diario por proveedor</a> lo mantiene a raya.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es un coordinador de agentes IA?',
      answer: 'Es un agente cuyo trabajo es planificar y repartir. En CodeAgentSwarm, un coordinador es un Chat que coge tu objetivo, lo divide, abre sesiones de trabajo con el agente y el modelo que encajan con cada parte y te responde en la misma conversación.',
    },
    {
      question: '¿Qué diferencia hay entre un coordinador de proyecto y uno global?',
      answer: 'Un coordinador de proyecto trabaja dentro de un proyecto y sus worktrees. Uno global cubre todos tus proyectos locales desde un Chat y puede dirigir coordinadores de proyecto o sesiones de trabajo directamente. Puedes tener un coordinador global y uno por proyecto.',
    },
    {
      question: '¿Las sesiones de trabajo pueden usar agentes y modelos distintos?',
      answer: 'Sí. El coordinador elige el agente y el modelo de cada sesión, así que un coordinador en Claude puede abrir sesiones de Codex, Kimi o Grok, cada una con su modelo.',
    },
    {
      question: '¿El coordinador revisa las sesiones automáticamente?',
      answer: 'El coordinador puede recibir un aviso cuando una sesión que abrió termina un turno o necesita tu respuesta. Las revisiones periódicas son opcionales. Abre Auto-supervise en el Chat del coordinador en el escritorio para ajustar frecuencia y duración.',
    },
    {
      question: '¿Un coordinador puede cerrar mis sesiones?',
      answer: 'Solo las que abrió él. Si alguna sigue trabajando, tiene mensajes en cola o espera una aprobación, la app de escritorio te pide confirmación antes.',
    },
    {
      question: '¿Qué tengo que activar antes?',
      answer: 'Session communication, en Settings › Privacy. Se aplica a las sesiones nuevas, así que actívalo antes de arrancar el coordinador.',
    },
  ],
}

export default guide
