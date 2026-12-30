import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'limite-semanal-claude-code-presupuesto-diario',
    locale: 'es',
    title: 'Límite semanal de Claude Code y calculadora de presupuesto diario',
    metaTitle: 'Límite semanal de Claude Code y calculadora de cuota diaria',
    metaDescription: 'Calcula el presupuesto diario de Claude Code a partir de tu cuota semanal. Compara dos lecturas y aprende a pausar nuevos agentes al llegar al límite.',
    intro: 'Si al empezar el día te queda el 60 % de la cuota semanal de Claude Code, guardas un 10 % y faltan cuatro días para el reinicio, hoy te corresponde un 12,5 % de la semana. Todas las sesiones que usan esa cuota se reparten esos 12,5 puntos. <a href="#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">Prueba la calculadora</a> con tus datos.',
    highlightedWords: ['Límite semanal', 'calculadora de presupuesto diario'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-30',
    ctaText: 'Fija un límite diario en CodeAgentSwarm y elige qué pasará con tus agentes cuando lo alcances.',
    ctaAgent: 'multi',
    alternateSlug: 'claude-code-weekly-limit-daily-budget',
    relatedSlug: 'panel-de-control-claude-code',
  },
  sections: [
    {
      id: 'quota-calculator',
      title: '¿Cuánta cuota de Claude Code puedo usar hoy?',
      content: [
        {
          type: 'paragraph',
          text: 'Introduce el porcentaje restante en la primera lectura de hoy y el tiempo que falta para el reinicio del proveedor. Si quedan 36 horas, elige 1,5 días. El cálculo se hace aquí, sin conectar tu cuenta.',
        },
        {
          type: 'demo',
          demo: 'quota-calculator',
          caption: 'Reparto inicial de CodeAgentSwarm 2.6.0, antes del mínimo de un punto y de las ampliaciones manuales.',
        },
        {
          type: 'paragraph',
          text: 'Para repetir el trabajo, abre la pregunta de la calculadora e indica cuánto queda de la cuota semanal. En el ejemplo, dos agentes juntos han pasado del 60 % al 54 %. Han gastado seis de los 12,5 puntos de hoy. Si gastasen otros seis, te quedaría medio punto para hoy. Un cambio de modelo, una tarea más larga o el tope de cinco horas pueden cambiar el resultado.',
        },
        {
          type: 'paragraph',
          text: 'Resta la reserva al porcentaje restante y divide el resultado entre los días que faltan. Si queda menos de un día, el máximo es lo que queda fuera de la reserva. El resultado representa una parte del total semanal. La cantidad de mensajes que cabe en ella depende del trabajo.',
        },
      ],
    },
    {
      id: 'why-the-weekly-limit-runs-out',
      title: 'Por qué se puede agotar la cuota antes del reinicio',
      content: [
        {
          type: 'paragraph',
          text: 'La ventana corta puede reiniciarse cuando ya has agotado la semanal. Comprueba qué límite has alcanzado antes de calcular el presupuesto. Una revisión larga en otra terminal puede gastar parte del mismo saldo que ves en la aplicación de escritorio.',
        },
        {
          type: 'paragraph',
          text: 'La <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de planes y precios de Claude Code</a> explica los límites de cada plan. Si también usas Codex, consulta por separado los <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">planes y créditos de Codex</a>.',
        },
      ],
    },
    {
      id: 'how-the-daily-budget-works',
      title: 'Dos formas de fijar un presupuesto diario',
      content: [
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm, abre Settings → Usage y elige el proveedor. El presupuesto es opcional. Se mide en puntos de la cuota que indica el proveedor, sin convertir el consumo en dinero o tokens.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'daily-mode',
          text: 'La misma cantidad cada día',
        },
        {
          type: 'paragraph',
          text: 'Un límite fijo de 14 puntos durante siete días suma 98. Si lo subes a 15 y lo consumes entero a diario, necesitarías 105 puntos para completar la semana.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'smart-pace',
          text: 'Repartir lo que queda hasta el reinicio',
        },
        {
          type: 'paragraph',
          text: 'La aplicación usa el saldo y el tiempo hasta el reinicio de la primera lectura del día. El reparto se mantiene mientras trabajas. Si hoy gastas solo ocho puntos y mañana empiezas con un 52 % y tres días por delante, con la misma reserva de diez puntos te corresponden 14.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'El presupuesto diario se reinicia a medianoche según la hora de tu equipo. Comprueba aparte la hora de reinicio del proveedor antes de programar tareas.',
        },
      ],
    },
    {
      id: 'which-providers-are-covered',
      title: 'Qué proveedores tienen presupuesto diario',
      content: [
        {
          type: 'paragraph',
          text: 'El presupuesto funciona con todos los proveedores que CodeAgentSwarm puede medir, no solo con Claude. Solo aparecen las filas de los que tienes instalados.',
        },
        {
          type: 'table',
          headers: ['Proveedor', 'Ventana que reparte el presupuesto'],
          rows: [
            ['Claude', 'Semanal'],
            ['Codex', 'Semanal'],
            ['Antigravity', 'Semanal'],
            ['Kimi Code', 'Semanal'],
            ['Grok Build', 'Semanal'],
            ['Cursor Agent', 'Mensual'],
            ['Devin CLI', 'Semanal'],
            ['GitHub Copilot CLI', 'Mensual'],
            ['Muse Code', 'Su ventana de cuota larga'],
            ['opencode, Pi', 'Sin presupuesto: no informan de un porcentaje de cuota'],
          ],
          caption: 'Cada fila dice qué ventana mide, así siempre sabes si un porcentaje es de la semana o del mes.',
        },
        {
          type: 'paragraph',
          text: `Si usas varias cuentas del mismo proveedor, el límite que pones se aplica al proveedor y cada cuenta se cuenta por separado. Tienes más sobre trabajar con varios logins en la guía de <a href="/es/guias/varias-cuentas-claude-code-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varias cuentas de Claude Code y Codex</a>.`,
        },
      ],
    },
    {
      id: 'what-happens-at-the-limit',
      title: '¿Qué pasa cuando llegas al límite de hoy?',
      content: [
        {
          type: 'table',
          headers: ['Opción', 'Efecto en esta cuenta'],
          rows: [
            ['Just tell me', 'Recibes un aviso al acercarte al límite y otro al alcanzarlo. El trabajo continúa.'],
            ['Pause new work', 'Los agentes terminan el turno en curso. Los nuevos agentes, los mensajes de Chat y Kanban Auto esperan.'],
            ['Stop all work', 'También se interrumpen los agentes que estén trabajando. Revisa los cambios a medias antes de reanudar.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'El contador del proveedor puede incluir consumo de otras aplicaciones con la misma cuenta. CodeAgentSwarm solo puede interrumpir el trabajo que controla. Las lecturas son periódicas, así que el consumo real puede superar el límite antes de que la aplicación lo detecte.',
        },
      ],
    },
    {
      id: 'extra-five-percent-and-hard-cap',
      title: 'Un margen extra para hoy y una reserva para el resto de la semana',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'Cuando hoy necesitas un poco más',
          id: 'plus-five-today',
        },
        {
          type: 'paragraph',
          text: 'Si llegas al límite diario de 12,5 puntos en plena revisión, «+5% today» lo sube a 17,5 hasta la medianoche local. Solo cambia el presupuesto de CodeAgentSwarm. La cuota del plan y la reserva se mantienen.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Guarda una reserva hasta el reinicio',
          id: 'hard-cap',
        },
        {
          type: 'paragraph',
          text: 'Elige una reserva del 10 %, 20 %, 30 %, 40 % o 50 %. Con una reserva del 20 %, al llegar al 20 % restante se activa la misma acción que al agotar el límite diario, aunque hoy aún tengas margen. La reserva sigue vigente a medianoche y se libera cuando el proveedor reinicia la cuota.',
        },
      ],
    },
    {
      id: 'set-up-a-daily-budget',
      title: 'Cómo configurar el presupuesto diario, paso a paso',
      content: [
        {
          type: 'list',
          items: [
            'Abre Settings → Usage en la aplicación de escritorio.',
            'Selecciona Claude y comprueba la cuenta y la hora de reinicio de la lectura.',
            'Con «Turn on daily limit» activas el reparto automático y la pausa de trabajo nuevo. Para ajustarlo, elige «Choose my own settings».',
            'Elige «Spread what’s left evenly» o escribe un porcentaje en «Same amount every day».',
            'En «At today’s limit», elige entre recibir un aviso, pausar el trabajo nuevo o detener también los agentes en marcha.',
            'En «Keep a reserve» puedes guardar parte de la cuota hasta el reinicio.',
            'Comprueba el cálculo de hoy. Si usas Codex, repite el proceso para su cuenta. Cada proveedor tiene su propia configuración.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Prueba «Just tell me» durante dos o tres días para medir cuánto gasta una revisión habitual antes de activar la pausa.',
        },
      ],
    },
    {
      id: 'practical-plays',
      title: 'Formas prácticas de que la semana te dure',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza por algo que puedas medir, como una revisión que sueles lanzar mientras trabajas en otra tarea.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Dale menos presupuesto a tu agente secundario',
          id: 'smaller-budget-secondary',
        },
        {
          type: 'paragraph',
          text: 'Si Claude implementa los cambios y Codex los revisa, prueba el reparto automático en Claude y un porcentaje fijo en Codex. Consulta el consumo de la primera revisión antes de encolar las demás. Cada proveedor tiene su propia cuota.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Pasa el trabajo a un agente que aún tenga margen',
          id: 'move-work-to-another-agent',
        },
        {
          type: 'paragraph',
          text: `Cuando Claude llega al límite de hoy, pasa el ratón por el anillo de cuota de la barra superior: el popover muestra tus otros proveedores y cuánto llevan gastado de su ventana, así ves cuál tiene margen. Abre la siguiente sesión con ese. Desde History, "Continue with another LLM" lleva una conversación existente a otro agente. Y en el <a href="/es/guias/kanban-automatico-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">Kanban automático</a> cada tarea puede tener su propio agente, así que puedes encolar las siguientes con un proveedor que no esté en su límite.`,
        },
        {
          type: 'heading',
          level: 3,
          text: 'Deja que el trabajo en cola espere a mañana',
          id: 'queued-work-waits',
        },
        {
          type: 'paragraph',
          text: 'Con «Pause new work», Kanban Auto deja en espera las tareas de la cuenta que ha alcanzado su límite diario. A medianoche vuelven a poder arrancar si la reserva, los límites del proveedor y los demás requisitos lo permiten.',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Controla el ritmo de todo un equipo de agentes',
          id: 'pace-a-team',
        },
        {
          type: 'paragraph',
          text: 'Un <a href="/es/guias/coordinador-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinador</a> puede abrir varias sesiones. Si todas usan la misma cuenta de Claude, los 12,5 puntos se reparten entre ellas. La <a href="/es/guias/enjambre-de-agentes-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de enjambres de Claude Code</a> explica cómo separar la implementación y la revisión.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Dónde veo el límite semanal de Claude Code?',
      answer: 'Abre la vista de uso de tu cuenta de Claude y busca la cuota semanal y su hora de reinicio. Si aparece el porcentaje consumido, réstalo de 100 para obtener el restante.',
    },
    {
      question: '¿Puedo convertir el porcentaje restante en un número de mensajes?',
      answer: 'El consumo depende del modelo, el contexto y el trabajo de cada agente. Para estimarlo, compara el saldo antes y después de una tarea representativa.',
    },
    {
      question: '¿Y si falta menos de un día para el reinicio?',
      answer: 'El máximo es el porcentaje restante menos la reserva. Con un 20 % disponible, una reserva del 10 % y doce horas por delante, el reparto inicial es de diez puntos.',
    },
    {
      question: '¿Cada agente tiene su propio presupuesto diario?',
      answer: 'Las sesiones que comparten cuenta y cuota consumen el mismo presupuesto. CodeAgentSwarm mide las cuentas por separado. El trabajo de otras aplicaciones puede influir en la lectura.',
    },
    {
      question: '¿Cuándo se reinicia el presupuesto diario?',
      answer: 'A medianoche según la hora local del equipo. El proveedor fija el reinicio de la ventana semanal o mensual. La reserva sigue vigente después de medianoche hasta ese reinicio.',
    },
    {
      question: '¿Puedo usar un presupuesto diario con Codex?',
      answer: 'Sí, cuando CodeAgentSwarm puede leer la cuota. Elige Codex en Settings → Usage y configura su límite diario por separado del de Claude.',
    },
  ],
}

export default guide
