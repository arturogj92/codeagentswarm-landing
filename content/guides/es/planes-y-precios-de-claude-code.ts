import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'planes-y-precios-de-claude-code',
    locale: 'es',
    title: 'Precios de Claude Code: cada plan y cuál necesitas para agentes en paralelo',
    metaTitle: 'Precios de Claude Code y límites con varios agentes',
    metaDescription: 'Compara Pro, Max y Ultra, el límite de cinco horas y la cuota semanal. Usa dos lecturas para calcular si puedes repetir hoy el trabajo de varios agentes.',
    intro: `Claude Code está incluido en Claude Pro (20 USD al mes con pago mensual), Max (100 USD) y Ultra (200 USD). Consulta <a href="https://claude.com/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">los precios de Anthropic en EE. UU.</a> para ver las modalidades de pago y los planes de equipo. La API se factura aparte.

Max incluye cinco veces la cuota de Pro. Ultra incluye diez veces la cuota semanal de Pro y elimina el límite de cinco horas para cuentas verificadas. La cantidad de sesiones que puedes mantener depende del trabajo. <a href="#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">Calcula la parte de hoy</a> con la cuota semanal que te queda antes de comparar planes.`,
    ctaText: 'Consulta la cuota restante de Claude en CodeAgentSwarm y elige cuándo recibir un aviso o pausar tareas nuevas de esa cuenta.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Claude Code', 'Planes', 'precios'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'claude-code-plans-and-pricing',
    relatedSlug: 'limite-semanal-claude-code-presupuesto-diario',
  },
  sections: [
    {
      id: 'planes-de-un-vistazo',
      title: 'Planes y precios de Claude de un vistazo',
      content: [
        {
          type: 'paragraph',
          text: 'A 27 de diciembre de 2026, esta es la oferta en la propia página de precios de Anthropic. Dos columnas importan más: Claude Code no está en el nivel gratuito, ni siquiera de forma limitada, y solo Ultra elimina el límite de 5 horas.',
        },
        {
          type: 'table',
          headers: ['Plan', 'Precio', 'Claude Code', 'Uso', 'Modelos'],
          rows: [
            ['Free', '0 $', 'No', 'Limitado, cada 5 horas y cada semana', 'Sonnet 5.6 y Haiku'],
            ['Pro', '17 $/mes anual, 20 $/mes mensual', 'Sí', 'La base 1x, cada 5 horas y cada semana', 'Añade Opus 5.6. Fable se paga con créditos de uso'],
            ['Max', '100 $/mes', 'Sí', '5x Pro cada 5 horas y cada semana', 'Añade Fable, hasta la mitad de tu límite semanal'],
            ['Ultra', '200 $/mes', 'Sí', '10x Pro cada semana, sin límite de 5 horas en cuentas verificadas', 'Los mismos que Max'],
            ['Team asiento estándar', '20 $/asiento anual, 25 $/asiento mensual', 'Sí', 'Más que Pro', 'Opus 5.6, Sonnet 5.6 y Haiku'],
            ['Team asiento premium', '100 $/asiento anual, 125 $/asiento mensual', 'Sí', '5x un asiento estándar', 'Añade Fable, hasta la mitad del límite semanal'],
            ['Enterprise', '20 $/asiento anual (mínimo 20 asientos) más consumo a precio de API', 'Sí', 'Escala con el modelo y la tarea', 'Todos. Tu organización debe permitir Opus 5.6 en Claude Code'],
          ],
          caption: 'Planes de Anthropic según claude.com/pricing, verificados el 27 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Dos cosas importan más que los multiplicadores. Primero, <strong>un solo bote por cuenta</strong>: Claude Code, las apps de escritorio y web de Claude y todo lo demás de tu suscripción beben de la misma asignación, así que una tarde de conversaciones largas en el chat reduce directamente cuánto puedes programar esa semana. Segundo, <strong>los multiplicadores describen capacidad relativa, no tokens</strong>. Anthropic no publica deliberadamente una cuota en tokens para ningún plan, porque el ritmo de consumo depende del tamaño de tu contexto, del modelo que elijas y de cuánto lee el agente antes de actuar.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'El descuento anual de Pro es real y se pasa por alto a menudo: 200 $ pagados por adelantado por el año, o 17 $/mes, frente a 20 $/mes facturado mes a mes, o sea 200 $ el año en vez de 240 $. Max y Ultra solo se facturan mes a mes. En Team la diferencia es de 20 $ frente a 25 $ por asiento estándar y mes.',
        },
      ],
    },
    {
      id: 'opus-5-6',
      title: 'Qué cambia Opus 5.6 en tu plan',
      content: [
        {
          type: 'paragraph',
          text: 'Anthropic publicó <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Opus 5.6 y Sonnet 5.6</a> el 21 de diciembre de 2026. Los precios de los planes y el precio por token de la API siguen igual.',
        },
        {
          type: 'list',
          items: [
            '<strong>Pro, Max, Ultra y Team:</strong> Opus 5.6 es ahora el modelo predeterminado de Claude Code. Si todavía ves Opus 5.5, ejecuta <code>claude update</code>, porque los modelos nuevos necesitan la versión 2.1.354 o posterior',
            '<strong>Enterprise:</strong> Claude Code sigue en Opus 5.5 hasta que tu organización permita Opus 5.6',
            '<strong>Free:</strong> el chat usa ahora Sonnet 5.6 por defecto. Opus y Claude Code siguen necesitando un plan de pago',
          ],
        },
        {
          type: 'paragraph',
          text: 'Con el esfuerzo predeterminado, Anthropic dice que Opus 5.6 supera a Opus 5.5 con un coste por tarea similar o menor. Sonnet 5.6 cuesta alrededor de un 10% más que Sonnet 5.5 en Claude Code porque añade más herramientas a su contexto. Con el esfuerzo en Low gasta menos. Son costes de API: Anthropic no dice cómo se traducen a los límites de los planes.',
        },
        {
          type: 'paragraph',
          text: 'Para volver a la versión anterior, ejecuta <code>/model claude-opus-5-5</code>.',
        },
      ],
    },
    {
      id: 'como-funciona-la-cuota',
      title: 'Cómo funciona la cuota de verdad: una ventana de 5 horas y dos topes semanales',
      content: [
        {
          type: 'paragraph',
          text: 'En Pro y Max, la cuota de Claude Code tiene dos capas y vas a notar las dos. La primera es una <strong>ventana móvil de 5 horas</strong>. Empieza con tu primer mensaje, no a una hora fija del reloj, y se va desplazando. Una tarde intensa puede agotarla mientras tu asignación semanal está casi intacta. Puedes esperar a que la ventana avance o activar créditos de uso para continuar fuera del límite incluido. Ultra es la excepción: Anthropic dice que las cuentas Ultra verificadas no tienen límite de 5 horas, solo el semanal.',
        },
        {
          type: 'paragraph',
          text: 'La segunda capa es un <strong>ciclo semanal</strong>, y aquí es donde casi todo el mundo se equivoca: no siempre es un solo tope. Hay un límite semanal para todos los modelos combinados y, en Max y Ultra, un límite semanal aparte para Fable, que puede usar hasta la mitad de tu asignación semanal. Claude Code también puede avisar de un límite de un modelo concreto, como "You\'ve hit your Opus limit", y en ese caso cambiar a un modelo de otra familia te deja seguir. La hora del reinicio semanal va ligada a tu cuenta y se ve en Ajustes y luego Uso. Nada se acumula de una semana a otra.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Este modelo por capas es la razón de que "si apenas lo he usado esta semana" y "has alcanzado tu límite" puedan ser ciertas a la vez. Antes de dar por hecho que algo se ha roto, mira qué tope has tocado en realidad: la ventana de 5 horas, el límite semanal combinado o el límite de un modelo concreto. Cambiar de modelo solo sirve para el último.',
        },
        {
          type: 'paragraph',
          text: 'Anthropic introdujo los límites semanales en agosto de 2025 y calculó que afectarían a menos del 5% de sus suscriptores. Los agentes de programación llegan a ellos antes que el chat, porque leen archivos, ejecutan comandos y vuelven a enviar su contexto en cada turno.',
        },
        {
          type: 'paragraph',
          text: 'Para saber dónde estás, escribe <code>/usage</code> dentro de una sesión de Claude Code. Con una suscripción muestra las barras de uso de tu plan y un desglose de lo que las ha gastado, como subagentes, servidores MCP o contexto largo, con cambios sugeridos (<a href="https://code.claude.com/docs/en/costs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de Claude Code</a>).',
        },
      ],
    },
    {
      id: 'agentes-en-paralelo',
      title: '¿Cuánta cuota consumen los agentes en paralelo?',
      content: [
        {
          type: 'paragraph',
          text: 'Dos agentes activos consumen cuota de la misma cuenta. Una refactorización larga y una revisión de una línea pueden gastar cantidades muy distintas. La <a href="https://code.claude.com/docs/en/agent-view#limitations" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de Anthropic sobre sesiones en paralelo</a> explica cómo comparten los límites.',
        },
        {
          type: 'table',
          headers: ['Antes de cambiar de plan', 'Qué comparar'],
          rows: [
            ['Consulta <code>/usage</code>', 'Apunta los porcentajes semanal y de periodo corto, con sus reinicios.'],
            ['Ejecuta una tarea habitual', 'Mantén el mismo modelo y repositorio. Anota cualquier otra actividad en la cuenta.'],
            ['Vuelve a consultar el mismo periodo', 'Pasar del 60 % al 54 % restante supone seis puntos en la cuenta. Descarta la muestra si hubo un reinicio.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Prueba con <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">dos sesiones de Claude</a> o sigue el <a href="/es/guias/enjambre-de-agentes-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de varios agentes</a>. Un <a href="/es/guias/panel-de-control-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">panel de sesiones</a> ayuda a identificar qué tareas estaban en curso. Consulta <a href="https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo funcionan los créditos de uso</a> si los tienes activos.',
        },
      ],
    },
    {
      id: 'quota-calculator',
      title: '¿Cuánta cuota semanal de Claude puedo usar hoy?',
      content: [
        {
          type: 'paragraph',
          text: 'Usa el porcentaje restante y el tiempo hasta el reinicio en la primera lectura del día. Si queda un 60 % y reservas 10 puntos, puedes repartir 50 entre cuatro días. A la cuenta le corresponden 12,5 puntos para hoy.',
        },
        {
          type: 'demo',
          demo: 'quota-calculator',
          caption: 'Puedes cambiar los valores del ejemplo. El cálculo se hace en tu navegador sin leer ni modificar tu cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Si mediste el consumo durante <a href="https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la oferta de Anthropic</a>, vuelve a medirlo antes de cambiar de plan. Del 21 de diciembre de 2026 a las 11:00 al 3 de enero de 2027 a las 16:00, hora del Pacífico, el uso incluido en la promoción cuenta la mitad para el límite semanal y el de cinco horas si lo hay. A consumo idéntico, tres puntos durante la oferta equivaldrían a seis con la tarifa habitual. La API y los créditos de uso quedan fuera.',
        },
        {
          type: 'paragraph',
          text: 'La <a href="/es/guias/limite-semanal-claude-code-presupuesto-diario#set-up-a-daily-budget" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de presupuesto diario</a> explica cómo reservar cuota, recibir un aviso o pausar tareas nuevas en CodeAgentSwarm. La calculadora muestra el reparto inicial, antes del mínimo de un punto o las ampliaciones manuales. El proveedor puede aplicar otros límites.',
        },
      ],
    },
    {
      id: 'pago-por-token',
      title: 'La alternativa de pago por token: la API de Anthropic',
      content: [
        {
          type: 'paragraph',
          text: 'No estás obligado a suscribirte. Claude Code acepta una clave de API de Anthropic y factura por token, sin cuota mensual y sin muro semanal. A 27 de diciembre de 2026 los modelos actuales cuestan, por millón de tokens:',
        },
        {
          type: 'table',
          headers: ['Modelo', 'Entrada', 'Salida'],
          rows: [
            ['Claude Fable 5.2', '8,00 $', '40,00 $'],
            ['Claude Fable 5.1', '10,00 $', '50,00 $'],
            ['Claude Opus 5.6 y 5.5', '4,00 $', '20,00 $'],
            ['Claude Sonnet 5.6 y 5.5', '2,00 $', '10,00 $'],
            ['Claude Haiku 5.5', '0,10 $ (0,50 $ con prompts de más de 100K tokens)', '0,50 $ (2,50 $ con prompts de más de 100K tokens)'],
          ],
          caption: 'Tarifas de la API propia de Anthropic según su documentación oficial de precios, verificadas el 27 de diciembre de 2026. Bedrock y Google Cloud los operan terceros y tienen precios aparte.',
        },
        {
          type: 'paragraph',
          text: 'El número que decide si esto sale barato o ruinoso es la <strong>caché de prompts</strong>. En las versiones 5.6 y 5.5 de Opus y Sonnet, los aciertos de caché cuestan 0,05x el precio base de entrada, una vigésima parte, y en Fable 5.2 y Fable 5.1 0,025x (<a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de precios de Anthropic</a>). Los agentes de programación reenvían en cada turno un contexto grande y bastante estable, que es justo el tráfico para el que se diseñaron las cachés. Una sesión de agente que se porta bien se apoya sobre todo en la tarifa cacheada. Un agente que no para de invalidar su caché, no.',
        },
        {
          type: 'paragraph',
          text: 'Como referencia real, Anthropic dice que en las empresas que usan Claude Code el coste medio es de <a href="https://code.claude.com/docs/en/costs" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">unos 13 $ por desarrollador y día activo, y de 150 a 250 $ al mes</a>. El 90% de los usuarios se queda por debajo de 30 $ por día activo. Si tu consumo se parece, compáralo con los 100 $ de Max antes de elegir la API.',
        },
        {
          type: 'paragraph',
          text: 'La contrapartida es la evidente: el uso medido puede convertir un agente desbocado en una factura desbocada. La suscripción solo mantiene un coste predecible mientras los créditos de uso estén desactivados; si los activas, el trabajo que supera el límite incluido se cobra con las tarifas estándar de API. Para picos, CI y evaluaciones, una clave de API separada es más fácil de presupuestar y limitar.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Puedes cambiar por proyecto. Claude Code lee ANTHROPIC_API_KEY cuando está definida, así que un trabajo de CI puede facturar por token mientras tu portátil sigue usando la suscripción. Eso sí, cuidado con dejarte esa variable exportada en la shell donde programas, o pagarás dos veces sin enterarte. Otra trampa: los 100 $ y 200 $ mensuales de créditos de API que traen Max y Ultra no sirven en Claude Code ni en las apps de Claude, solo en la Claude Platform.',
        },
      ],
    },
    {
      id: 'comparar-con-otros-agentes',
      title: 'Cómo se compara el precio de Claude Code con las demás CLI de agentes',
      content: [
        {
          type: 'paragraph',
          text: 'Un precio solo significa algo al lado de las alternativas. Claude Code es la única de las siete comparadas aquí sin ninguna vía gratuita, y su precio de entrada está en la mitad de la tabla, no arriba del todo. Estos son los agentes comparados, una línea por agente, revisada el mismo día.',
        },
        {
          type: 'table',
          headers: ['Agente', 'Nivel gratuito', 'Pago más barato', 'Nivel individual más alto', 'Cómo se factura'],
          rows: [
            ['Claude Code', 'No (el plan Free no incluye Claude Code)', 'Pro, 20 $/mes', 'Ultra, 200 $/mes', 'Plan de Claude con límites de 5 horas y semanales (las cuentas Ultra verificadas no tienen límite de 5 horas); tokens de API opcionales'],
            ['Codex CLI', 'Limitado', 'Go, 8 $/mes', 'Pro, 500 $/mes', 'Plan de ChatGPT compartido entre la CLI, la web y el IDE; tokens de API opcionales'],
            ['Kimi Code', 'La CLI es gratis, el uso del modelo no', 'Plus, 99 ¥/mes', 'Ultra, 1.399 ¥/mes', 'Créditos de membresía más un límite de 5 horas en Kimi Code; API por token'],
            ['OpenCode', 'La CLI es gratis y de código abierto', 'OpenCode Go, 10 $/mes', 'Go Plus, 40 $/mes', 'Tu propia clave de proveedor, créditos prepago de Console por token o una suscripción Go'],
            ['Antigravity', 'Sí, con límites de frecuencia semanales', 'Google AI Pro, 19,99 $/mes', 'Google AI Ultra, desde 99,99 $/mes', 'Plan de Google AI con límites de frecuencia y créditos'],
            ['Grok Build', 'Sí, con uso limitado', 'X Subscription Plus, 8 $/mes', 'X Subscription Ultra, 200 $/mes', 'Bolsa de X Subscription compartida con Grok y Cursor; API por token'],
            ['Cursor Agent', 'Free, uso limitado', 'Plus, 8 $/mes', 'Ultra, 200 $/mes', 'Bolsa semanal para los modelos de Cursor; los modelos de terceros se cobran por uso'],
          ],
          caption: 'Niveles de entrada y superiores de cada CLI de agente, verificados el 21 de diciembre de 2026. Los precios cambian a menudo; cada guía enlazada lleva su propia fecha de verificación.',
        },
        {
          type: 'paragraph',
          text: 'Cada fila tiene su propia guía con la escalera completa y la mecánica de cuotas detrás: <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex CLI</a>, <a href="/es/guias/planes-y-precios-de-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> y <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>.',
        },
      ],
    },
    {
      id: 'es-gratis',
      title: '¿Claude Code es gratis? La respuesta honesta',
      content: [
        {
          type: 'paragraph',
          text: 'No. Este es el punto donde Claude se separa de casi todos sus rivales: <strong>el nivel gratuito de Claude no incluye Claude Code en absoluto</strong>. OpenCode es gratis y de código abierto, Antigravity tiene un nivel gratuito de verdad y Codex está limitado pero presente en ChatGPT Free. Claude Code empieza en 20 $ al mes, o 17 $ con pago anual.',
        },
        {
          type: 'paragraph',
          text: 'La CLI en sí es una descarga gratuita y se instala en una línea. Lo que no puedes es ejecutarla sin un plan de pago o una clave de API con saldo. Si quieres evaluar Claude Code antes de pagar, el camino honesto más barato es un mes de Pro por 20 $, o una recarga pequeña de API, que para evaluar suele quedarse en unos pocos dólares.',
        },
        {
          type: 'paragraph',
          text: 'El presupuesto realista: evaluar Claude Code cuesta 20 $ o menos, usarlo a diario como asistente de un solo agente cuesta 20 $/mes, y montarlo como flujo de agentes en paralelo cuesta de 100 a 200 $/mes.',
        },
      ],
    },
    {
      id: 'vigilar-la-cuota',
      title: 'Vigilar la cuota de Claude mientras trabajan los agentes',
      content: [
        {
          type: 'paragraph',
          text: 'Si una tarea se detiene, comprueba qué límite has alcanzado. El periodo corto, el semanal y el de cada modelo pueden tener reinicios distintos.',
        },
        {
          type: 'paragraph',
          text: 'En <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, abre Settings → Usage y revisa la cuenta de Claude y la hora de reinicio. Si varias sesiones usan esa cuenta, el porcentaje restante corresponde a la cuenta. No permite atribuir el gasto a una terminal concreta.',
        },
        {
          type: 'paragraph',
          text: 'Además encaja con la mitigación evidente: cuando Claude está cerca de su techo semanal, mueve el trabajo menos exigente a otro agente durante un día en vez de subir un nivel que solo necesitas de vez en cuando. <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a> factura por token sin muro, y <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> tiene su propia cuota independiente, así que un montaje mixto casi nunca se para del todo. Si prefieres trabajar en una ventana y no en pestañas de terminal, mira <a href="/es/guias/interfaz-grafica-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">qué aporta una interfaz gráfica para Claude Code</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Claude Code es gratis?',
      answer: 'No. A diferencia de casi todas las CLI rivales, Claude Code no está incluido en el nivel gratuito de Claude. La entrada más barata es Pro por 20 $/mes (17 $/mes facturado anualmente), o una clave de API de Anthropic con pago por token.',
    },
    {
      question: '¿Cuánto cuesta Claude Code al mes?',
      answer: 'A 27 de diciembre de 2026: Pro 20 $ (o 17 $ facturado anualmente), Max 100 $, Ultra 200 $ y Team desde 20 $ por asiento facturado anualmente. Todos incluyen Claude Code y todos comparten un único bote de uso con las apps de chat de Claude.',
    },
    {
      question: '¿Cuánto cuesta Claude?',
      answer: 'Claude tiene un plan gratuito. Los planes individuales de pago cuestan 20 $ al mes en Pro (o 17 $ con pago anual), 100 $ en Max y 200 $ en Ultra. Team empieza en 20 $ por asiento con pago anual, y Enterprise cuesta 20 $ por asiento más el consumo. Los precios no incluyen impuestos.',
    },
    {
      question: '¿Opus 5.6 está incluido en Claude Pro?',
      answer: 'Sí. Opus 5.6 está incluido en Pro, Max, Ultra y Team, y es el modelo predeterminado de Claude Code en esos planes. Necesitas Claude Code 2.1.354 o posterior. El plan Free incluye Sonnet 5.6, pero no Opus.',
    },
    {
      question: '¿Cuál es la diferencia entre Max 5x y Max 20x?',
      answer: 'La página de precios de Anthropic ya no lista Max 20x. Ahora vende Max por 100 $ al mes, con 5x el uso de Pro cada 5 horas y cada semana, y Ultra por 200 $ al mes, con 10x el uso semanal de Pro y sin límite de 5 horas en las cuentas verificadas. Elige por cuántos agentes llevas en paralelo, no por cuántas horas trabajas.',
    },
    {
      question: '¿Qué es el límite de 5 horas de Claude Code?',
      answer: 'Una ventana móvil que arranca con tu primer mensaje y se va desplazando, montada encima de los límites semanales en Pro y Max. Un uso intenso dentro de cualquier tramo de 5 horas puede agotarla, y entonces Claude Code se para hasta que la ventana avanza o usas créditos de uso. Varias sesiones de agente en paralelo llegan ahí varias veces más rápido que un solo terminal. Las cuentas Ultra verificadas no tienen límite de 5 horas.',
    },
    {
      question: '¿Por qué me bloquea Opus pero Sonnet sigue funcionando?',
      answer: 'Porque has tocado un límite de un modelo concreto, no tu límite de sesión ni el semanal. Claude Code lo muestra como "You\'ve hit your Opus limit", y cambiar a un modelo de otra familia, como Sonnet, te deja seguir. Los límites de sesión y semanal son comunes a todos los modelos, así que cambiar de modelo no ayuda cuando tocas uno de esos.',
    },
    {
      question: '¿La cuota de Claude Code que no gasto se acumula?',
      answer: 'No. Tanto la ventana de 5 horas como el ciclo semanal se reinician sin arrastrar nada. Aunque no gastes nada en toda la semana, empiezas el siguiente ciclo con la misma asignación.',
    },
    {
      question: '¿Cómo consulto mi consumo de Claude Code?',
      answer: 'Escribe /usage dentro de una sesión de Claude Code: con una suscripción muestra las barras de uso de tu plan y en qué se han ido. Ajustes y luego Uso, en la web de Claude, muestra la hora de reinicio semanal. Si ejecutas Claude Code dentro de CodeAgentSwarm, la app te lleva las ventanas y te las enseña en su indicador de cuota.',
    },
    {
      question: '¿Qué suscripción de Claude necesito para Claude Code?',
      answer: 'Cualquiera de pago. Pro por 20 $/mes es la entrada, Max por 100 $ y Ultra por 200 $ añaden uso por encima, y los asientos de Team empiezan en 20 $. El plan Free no incluye Claude Code. Elige por cuántas sesiones mantienes abiertas a la vez, no por cuántas horas trabajas.',
    },
    {
      question: '¿Existe un plan aparte de Claude Code o son los mismos planes de Claude?',
      answer: 'Son los mismos. No hay una suscripción de Claude Code: viene incluido en los planes de Claude y sale del mismo bote de uso que las apps de chat. La única vía de facturación aparte es una clave de API de Anthropic, que cobra por token.',
    },
    {
      question: '¿Necesito un plan superior para abrir más sesiones de Claude Code?',
      answer: 'El número de sesiones por sí solo no determina qué plan necesitas. Consulta /usage antes y después de una tarea representativa. Comprueba con qué frecuencia te bloquean los límites corto y semanal, y contrasta los límites actuales de cada plan.',
    },
  ],
}

export default guide
