import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'planes-y-precios-de-antigravity',
    locale: 'es',
    title: 'Planes y precios de Antigravity: nivel gratuito, límites y agentes en paralelo',
    metaTitle: 'Precios de Antigravity 2026: Free, Pro, Ultra y límites',
    metaDescription: 'Precios de Antigravity: plan gratis, Plus, Pro a 19,99 $ (21,99 € en España) y Ultra desde 99,99 $ al mes. Límites de cada plan y qué es Starter Quota.',
    intro: `Antigravity no tiene suscripción propia. El acceso viene con un plan de Google AI. A 29 de diciembre de 2026, los precios en EE. UU. son: gratis, Google AI Plus por 4,99 $/mes, Google AI Pro por 19,99 $/mes y Google AI Ultra desde 99,99 $/mes. En España, Pro cuesta 21,99 € y Ultra, desde 99,99 €. Las empresas tienen planes aparte, desde 20 $ por persona.

Con el plan gratis se puede trabajar de verdad. Incluye dos modelos, Gemini Helium y Gemini Hydrogen, y su límite se renueva una vez a la semana. <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a> no entra en el plan gratis de Claude.

<strong>Google ha cambiado los límites gratuitos varias veces desde el lanzamiento</strong>, así que mira tu propia cuenta antes de depender de ellos. Esta guía cubre los precios, los límites de cada plan, el aviso «Starter Quota» y qué pasa cuando ejecutas varios agentes a la vez.`,
    ctaText: 'Antigravity te mide por límites de frecuencia y no por factura, así que saber cómo de cerca estás importa. CodeAgentSwarm lee la cuota real de Antigravity y la muestra por terminal, junto a todos los demás agentes que ejecutes.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Antigravity', 'Planes', 'precios'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-29',
    alternateSlug: 'antigravity-plans-and-pricing',
    relatedSlug: 'enjambre-de-agentes-antigravity',
  },
  sections: [
    {
      id: 'planes-de-un-vistazo',
      title: 'Los planes de un vistazo',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity viene con las suscripciones de Google AI y no se vende por separado. Estos son los precios de EE. UU. a 29 de diciembre de 2026:',
        },
        {
          type: 'table',
          headers: ['Plan', 'Precio', 'Qué cambia'],
          rows: [
            ['Individual (gratis)', '0 $', 'Gemini Helium y Gemini Hydrogen, con un límite semanal'],
            ['Google AI Plus', '4,99 $/mes', 'Los mismos modelos y el mismo límite semanal que el plan gratis'],
            ['Google AI Pro', '19,99 $/mes', 'Límites más altos que se renuevan cada 5 horas, Gemini Neon y Carbon, Claude Sonnet y Opus 5.5, créditos de IA opcionales'],
            ['Google AI Ultra', '99,99 $/mes (5x) o 199,99 $/mes (20x)', 'Los modelos de Pro con los límites más altos'],
            ['Gemini Team', 'Desde 20 $ por persona y mes', 'Para empresas, hasta 200 personas. Cuesta 25 $ sin pago anual. Team Premium, con 5 veces más uso, empieza en 100 $'],
            ['Pago por uso de Google Workspace', '0 $ por persona', 'Para empresas. Un administrador añade créditos de prepago'],
            ['Gemini Enterprise', 'Desde 30 $ por persona y mes', 'Para organizaciones grandes, con cuota compartida y topes de gasto. También existe en pago por uso'],
          ],
          caption: 'Precios de EE. UU. según antigravity.google/pricing y la página de planes de Google AI, revisados el 29 de diciembre de 2026. Los precios por persona son con pago anual.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Tu cuenta de Google muestra el precio final antes de pagar. La <a href="https://antigravity.google/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">página de precios de Antigravity</a> tiene el precio de cada país, y la <a href="https://one.google.com/intl/es_es/about/google-ai-plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">página de planes de Google AI</a> añade Plus y los dos tamaños de Ultra.',
        },
        {
          type: 'paragraph',
          text: 'Google AI Plus da más almacenamiento y más uso de la aplicación Gemini, pero no sube los límites de Antigravity. El primer plan que los sube es Google AI Pro de pago.',
        },
      ],
    },
    {
      id: 'precio-por-pais',
      title: 'Precio de Antigravity por país',
      content: [
        {
          type: 'paragraph',
          text: 'Google fija un precio local en cada país. Estos son algunos, tal como los muestra su página de precios el 29 de diciembre de 2026:',
        },
        {
          type: 'table',
          headers: ['País', 'Google AI Pro, al mes', 'Google AI Ultra, al mes'],
          rows: [
            ['España', '21,99 €', 'Desde 99,99 €'],
            ['México', '395 MXN', 'Desde 1.999 MXN'],
            ['Colombia', '79.000 COP', 'Desde 449.000 COP'],
            ['Perú', '73,99 PEN', 'Desde 359,90 PEN'],
            ['Argentina', '29.885,05 ARS', 'Desde 149.485,05 ARS'],
            ['Chile', '21.700 CLP', 'Desde 89.990 CLP'],
            ['Ecuador y Venezuela', '19,99 USD', 'Desde 99,99 USD'],
            ['Estados Unidos', '19,99 USD', 'Desde 99,99 USD'],
          ],
          caption: 'Según el selector de país de antigravity.google/pricing. El precio de Ultra es el de su tamaño menor, 5x.',
        },
      ],
    },
    {
      id: 'limites-por-plan',
      title: 'Límites de Antigravity según el plan',
      content: [
        {
          type: 'paragraph',
          text: 'Google no publica una cifra de peticiones ni de tokens para ningún plan. Dice cada cuánto se renueva el límite y qué modelos incluye. El límite depende del trabajo que provoca cada mensaje, así que una pregunta corta gasta menos que una tarea larga.',
        },
        {
          type: 'table',
          headers: ['Plan', 'Cuándo se renueva el límite', 'Modelos', 'Si se agota'],
          rows: [
            ['Gratis', 'Una vez a la semana', 'Gemini Helium y Gemini Hydrogen', 'Esperar a la renovación'],
            ['Google AI Plus', 'Una vez a la semana, con el mismo límite que el plan gratis', 'Gemini Helium y Gemini Hydrogen', 'Esperar a la renovación'],
            ['Google AI Pro, prueba gratuita', 'Límite menor que el de Pro de pago, según la capacidad', 'Parte de los modelos Gemini, incluidos Helium y Hydrogen', 'Esperar a la renovación'],
            ['Google AI Pro, de pago', 'Cada 5 horas, hasta un límite semanal', 'Añade Gemini Neon, Gemini Carbon, Orchestrator, Claude Sonnet 5.5 y Claude Opus 5.5', 'Usar créditos de IA o esperar'],
            ['Google AI Ultra', 'Cada 5 horas, con los límites más altos de 5 horas y semanal', 'Todos los modelos de Pro de pago', 'Usar créditos de IA o esperar'],
          ],
          caption: 'Según las páginas de planes y modelos de antigravity.google/docs, revisadas el 29 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Para ver lo que te queda, escribe <code>/usage</code> en una sesión de Antigravity CLI. Muestra el límite de cada grupo de modelos y cuándo se renueva. Este comando da la misma respuesta desde la terminal:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy usage',
        },
        {
          type: 'paragraph',
          text: 'En la aplicación de escritorio, abre Settings > Usage. Si entras con una clave de la API de Gemini no hay límite de plan que mostrar: Google cobra esa clave por tokens y el gasto se consulta en <a href="https://aistudio.google.com/usage" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google AI Studio</a>.',
        },
      ],
    },
    {
      id: 'starter-quota',
      title: 'Qué significa «Your plan: Antigravity Starter Quota»',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity Starter Quota es el nombre que la pantalla de uso da al límite semanal básico. Lo tienen las cuentas gratuitas y las de Google AI Plus. La frase que sale debajo del nombre explica por qué lo tiene tu cuenta:',
        },
        {
          type: 'table',
          headers: ['Frase debajo del nombre', 'Qué significa', 'Qué hacer'],
          rows: [
            ['«Free users and Google AI Plus users receive the minimum base limits on Antigravity»', 'Tu cuenta no tiene Pro ni Ultra de pago. Es el mensaje normal del plan gratis y de Plus.', 'Esperar a la renovación semanal o pasar a Pro o Ultra de pago.'],
            ['«This account is ineligible for higher rate limits through a Google AI plan at this time»', 'Antigravity no encuentra en esta cuenta un plan que pueda aceptar. Lo habitual es que falle el país, la verificación de edad o la cuenta con la que entraste.', 'Repasar la lista siguiente antes de pagar o de pedir un reembolso.'],
            ['«Antigravity does not support higher rate limits on this Google plan»', 'Has entrado con una cuenta de trabajo o de estudios. Las suscripciones de Google Workspace no incluyen límites más altos.', 'Usar una cuenta personal o pedir a tu administrador un plan Gemini Team o el pago por uso.'],
          ],
          caption: 'Mensajes tal como los citan los usuarios en el foro de desarrolladores de Google y en sus búsquedas. Revisado el 29 de diciembre de 2026.',
        },
        {
          type: 'paragraph',
          text: 'Si pagas Pro o Ultra y sigues viendo Starter Quota, comprueba estos puntos. Salen de <a href="https://discuss.ai.google.dev/t/antigravity-starter-quota-this-account-is-ineligible-for-higher-rate-limits-through-a-google-ai-plan-at-this-time/205728" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">una respuesta del equipo de Google del 3 de diciembre de 2026</a> y de <a href="https://antigravity.google/docs/plans" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la página de planes</a>:',
        },
        {
          type: 'list',
          items: [
            '<strong>Cuenta</strong>: entra con la cuenta personal de Google que paga el plan.',
            '<strong>Prueba</strong>: una prueba gratuita de Pro tiene límites más bajos que Pro de pago.',
            '<strong>País</strong>: el país de facturación en <a href="https://pay.google.com" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">pay.google.com</a> y el que aparece en <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">las condiciones del servicio de Google</a> deben estar en <a href="https://antigravity.google/docs/faq#what-is-google-antigravitys-geographical-availability" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la lista de países admitidos</a>. Google añadió Hong Kong y Macao en diciembre de 2026.',
            '<strong>Edad</strong>: completa la <a href="https://myaccount.google.com/age-verification" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">verificación de edad</a>. Antigravity es para mayores de 18 años.',
            '<strong>Nuevo inicio de sesión</strong>: cierra la sesión en Antigravity, quita Google Antigravity de <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">los permisos de tu cuenta</a>, espera 15 minutos y vuelve a entrar.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Si todo eso está bien, escribe a <a href="https://one.google.com/support" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">la asistencia de Google One</a>. Pueden comprobar si tu plan está activo para Antigravity.',
        },
      ],
    },
    {
      id: 'nivel-gratuito',
      title: 'Qué incluye el plan gratis',
      content: [
        {
          type: 'paragraph',
          text: 'Según la <a href="https://antigravity.google/docs/models" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de modelos de Antigravity</a>, las cuentas gratuitas y las de Plus tienen <strong>Gemini Helium y Gemini Hydrogen</strong>. Pueden usar la aplicación de escritorio, la CLI y la versión web, con agentes en paralelo, subagentes, uso del navegador y tareas programadas. El autocompletado con Tab es ilimitado en Antigravity IDE.',
        },
        {
          type: 'paragraph',
          text: 'Gemini Neon, Gemini Carbon y los modelos Claude 5.5 necesitan un plan Google AI Pro o Ultra de pago. La prueba gratuita de Pro no incluye los modelos de Claude. Para saber si te encaja trabajar con un agente, el plan gratis es suficiente.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Google ha cambiado los límites gratuitos varias veces desde que Antigravity salió en noviembre de 2025. Lo que muestra hoy tu cuenta puede ser distinto el mes que viene, así que no montes el trabajo de un equipo sobre el plan gratis.',
        },
        {
          type: 'paragraph',
          text: 'El plan gratis llega para una persona con un agente. Con varios agentes a la vez, puedes gastar la semana en una sola sesión.',
        },
      ],
    },
    {
      id: 'creditos',
      title: 'El bote de créditos: qué pasa cuando se acaba la cuota incluida',
      content: [
        {
          type: 'paragraph',
          text: 'Las cuentas de pago de Pro y Ultra pueden usar créditos de IA para seguir trabajando cuando se agota la cuota incluida. Antigravity siempre gasta primero la cuota y vuelve a ella cuando se renueva. Google cobra los créditos a su tarifa estándar de Gemini Enterprise, así que el coste depende del modelo y de la tarea.',
        },
        {
          type: 'paragraph',
          text: 'Tú decides si se usan. En la CLI, abre <code>/config</code> y pon <strong>Use AI Credits</strong> en on u off. En la aplicación de escritorio, el interruptor está en Settings > Usage. <code>/credits</code> muestra tu saldo. <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a> y los planes de pago de Claude tienen una opción parecida.',
        },
        {
          type: 'paragraph',
          text: 'Si compras créditos todos los meses, compara lo que gastas con el precio del plan siguiente.',
        },
        {
          type: 'paragraph',
          text: 'Las cuentas gratuitas, las de Plus y las de prueba no pueden usar créditos. Cuando se agota su límite, esperan a la renovación.',
        },
      ],
    },
    {
      id: 'agentes-paralelos',
      title: 'Qué le hace al coste ejecutar varias sesiones de Antigravity a la vez',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity te mide por límites de frecuencia semanales y no por una factura en marcha, así que los agentes en paralelo no generan una factura mayor. Generan un muro más temprano. Todas las sesiones de agy beben de la misma asignación de la cuenta, de modo que el límite llega en proporción a cuántas estén trabajando de verdad.',
        },
        {
          type: 'paragraph',
          text: 'Lo que pasa al llegar a ese muro depende de tu plan. Las cuentas de pago de Pro y Ultra pueden seguir con créditos, con un coste que depende del modelo y de la tarea. El plan gratis no tiene créditos, así que cuando se agota el límite semanal todas las sesiones se paran y toca esperar a la renovación.',
        },
        {
          type: 'table',
          headers: ['Sesiones a la vez', 'Qué esperar', 'Qué vigilar'],
          rows: [
            ['1', 'Es más o menos para lo que está dimensionado el nivel gratuito: una persona llevando un agente con cabeza.', 'Poco. Los límites semanales solo se notan en una semana intensa.'],
            ['2 a 3', 'Los límites de frecuencia semanales llegan entre dos y tres veces antes que con una sola sesión.', 'En el nivel gratuito es donde los límites empiezan a molestar a mitad de sesión, sin créditos a los que recurrir.'],
            ['4 o más', 'El patrón de agentes en paralelo no es para lo que está dimensionado el nivel gratuito, y se nota dentro de una misma sesión.', 'En Pro y Ultra el exceso cae en créditos, con precio según modelo y complejidad, así que presupuéstalos o sube de nivel.'],
          ],
          caption: 'Es una regla aproximada, no una cuota publicada. Google describe el acceso a Antigravity de forma relativa y no como una cifra de peticiones, así que consulta el consumo que muestre tu cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Cómo repartir el trabajo entre esas sesiones está en <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">la guía del enjambre de agentes de Antigravity</a>, y el montaje en sí está en <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo ejecutar varias sesiones de Antigravity CLI</a>.',
        },
      ],
    },
    {
      id: 'visibilidad-de-cuota',
      title: 'El problema de visibilidad, y una cosa que rompe',
      content: [
        {
          type: 'paragraph',
          text: 'Antigravity te mide por límites de frecuencia y no por una factura en marcha, lo que hace que saber tu posición importe más que en un agente de pago por token. Quedarte sin cuota es una parada, no un cargo.',
        },
        {
          type: 'paragraph',
          text: 'Aquí hay una trampa concreta que merece señalarse, porque le cuesta a la gente tiempo real de depuración. Antigravity expone su estado a través de un servidor de lenguaje local, y <strong>una sesión con la sesión caducada es indistinguible desde fuera de una sesión que no está corriendo</strong>. Cualquier herramienta que lea ese estado, incluidas las integraciones del propio Antigravity, dirá "no está corriendo" cuando la respuesta verdadera es "está corriendo, pero tus credenciales han caducado".',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si tu indicador de cuota dice de repente que Antigravity está apagado mientras ves al agente trabajando delante de ti, comprueba si sigues con la sesión iniciada antes de ponerte a buscar un bug. Ese modo de fallo es con diferencia la causa más habitual, y desde fuera es invisible.',
        },
        {
          type: 'paragraph',
          text: 'La misma arquitectura hace que leer la cuota dependa de la plataforma: el mecanismo de descubrimiento que localiza el servidor local es distinto en macOS, Linux y Windows, y cualquier herramienta que asuma utilidades de proceso de Unix simplemente no informará de nada en Windows en vez de fallar de forma ruidosa. Si la cuota aparece en una de tus máquinas y en otra no, esa suele ser la razón y no un problema de cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Si el propio comando falla en Ubuntu o Fedora, revisa <a href="/es/guias/antigravity-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo instalar e iniciar agy en Linux</a> antes de cambiar de plan.',
        },
      ],
    },
    {
      id: 'comparacion',
      title: 'Cómo se compara el precio de Antigravity',
      content: [
        {
          type: 'paragraph',
          text: 'Puesto al lado de las demás CLI de la categoría, Antigravity ocupa una posición clara en la entrada y otra menos distintiva por encima.',
        },
        {
          type: 'list',
          items: [
            '<strong>Frente a Claude Code</strong>: Antigravity gana de forma rotunda a 0 $, porque Claude Code no tiene nivel gratuito. A 20 $ contra 20 $ la comparación pasa a ser sobre los modelos y el agente, no sobre el precio.',
            '<strong>Frente a Codex</strong>: estructura parecida, los dos medidos con recarga de créditos. Google AI Pro por 19,99 $ cuesta más que Codex Go por 8 $, con un acceso distinto a modelos; Antigravity también gana en el nivel gratuito.',
            '<strong>Frente a <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a></strong>: filosofías completamente distintas. Antigravity te da una asignación gratuita acotada sin factura; OpenCode te da una factura sin acotar sin muro. El trabajo a ráfagas encaja con OpenCode, el trabajo predecible con Antigravity.',
          ],
        },
        {
          type: 'paragraph',
          text: 'La conclusión útil de verdad es que <strong>Antigravity es la mejor opción gratuita y una opción de pago del montón</strong>. Usa el nivel gratuito para evaluar la programación agéntica sin comprometerte a nada, y toma la decisión de pagar por los méritos del agente y no por el precio, porque alrededor de 20 $ y 100 $ toda la categoría cobra prácticamente lo mismo.',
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
          text: 'Cada cifra de esa tabla tiene su propia página con la lista completa de niveles y la letra pequeña: <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/es/guias/planes-y-precios-de-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> y <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI</a>.',
        },
      ],
    },
    {
      id: 'vigilar-la-cuota',
      title: 'Vigilar la cuota de Antigravity mientras trabajan los agentes',
      content: [
        {
          type: 'paragraph',
          text: 'En un plan por límites de frecuencia, el muro llega sin avisar y para al agente a mitad de tarea. Con un terminal es una interrupción. Con varios significa averiguar qué sesiones se han parado, por dónde iba cada una y si alguna ha dejado un cambio aplicado a medias.',
        },
        {
          type: 'paragraph',
          text: '<a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, el espacio de trabajo de escritorio para ejecutar varios agentes de IA de terminal en paralelo, lee la cuota real de Antigravity desde su endpoint local y la muestra junto al consumo de tus otros agentes, en macOS, Linux y Windows. Ves cuánto te queda mientras los agentes trabajan.',
        },
        {
          type: 'paragraph',
          text: 'Encaja con la mitigación que sí funciona en un plan gratuito o Pro: ten un segundo agente en otro contador para el desbordamiento. Antigravity, Claude y Codex facturan de botes completamente separados, así que agotar uno rara vez detiene la sesión, que es el patrón de <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">la guía del enjambre de agentes de Antigravity</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Antigravity es gratis?',
      answer: 'Sí. El plan gratis incluye Gemini Helium y Gemini Hydrogen, agentes en paralelo y la CLI, con un límite que se renueva una vez a la semana. Los demás modelos necesitan un plan Google AI Pro o Ultra de pago.',
    },
    {
      question: '¿Cuánto cuesta Antigravity al mes?',
      answer: 'No existe una suscripción a Antigravity. El acceso viene con un plan de Google AI. En España, a 29 de diciembre de 2026: gratis, Plus por 4,99 €/mes, Pro por 21,99 €/mes y Ultra desde 99,99 €/mes. En EE. UU., Pro cuesta 19,99 $ y Ultra, desde 99,99 $. El precio cambia según el país, así que mira tu cuenta de Google antes de pagar.',
    },
    {
      question: '¿Cuántas peticiones permite el nivel gratuito de Antigravity?',
      answer: 'Google no publica una cifra. El plan gratis tiene un límite semanal, y cada mensaje gasta más o menos según el trabajo que provoca. Escribe /usage en la CLI o abre Settings > Usage en la aplicación para ver lo que te queda y cuándo se renueva.',
    },
    {
      question: '¿Qué es Antigravity Starter Quota?',
      answer: 'Es el nombre que da Antigravity al límite semanal básico de las cuentas gratuitas y de Google AI Plus. Si pagas Pro o Ultra y sigues viéndolo, Antigravity no ha reconocido tu plan. Comprueba que has entrado con la cuenta que paga, que no es una prueba gratuita y que tu país y tu verificación de edad están bien.',
    },
    {
      question: '¿Google AI Plus incluye Antigravity?',
      answer: 'Sí, con los mismos límites que una cuenta gratuita: un límite semanal, Gemini Helium y Gemini Hydrogen. Plus no sube los límites de Antigravity ni añade modelos. Para eso hace falta Google AI Pro de pago.',
    },
    {
      question: '¿Qué son los créditos de Antigravity y cuándo se usan?',
      answer: 'Las cuentas de pago de Pro y Ultra pueden usar créditos de IA para seguir trabajando cuando se agota la cuota incluida. Se activan o desactivan en los ajustes, y el coste depende del modelo y de la tarea. Las cuentas gratuitas, las de Plus y las de prueba esperan a la renovación.',
    },
    {
      question: '¿Por qué mi indicador de cuota dice que Antigravity no está corriendo si sí lo está?',
      answer: 'Casi siempre porque tu sesión ha caducado. Antigravity expone su estado a través de un servidor de lenguaje local, y una sesión sin iniciar se ve desde fuera exactamente igual que no tener ninguna sesión. Comprueba que sigues autenticado antes de dar por hecho que la herramienta está rota.',
    },
    {
      question: '¿Antigravity es más barato que Claude Code?',
      answer: 'En el nivel gratuito, rotundamente sí, porque Claude Code no tiene nivel gratuito. En los niveles de pago los dos cuestan prácticamente lo mismo (19,99 $ frente a 20 $, 99,99 $ frente a 100 $), así que la decisión debería ir sobre los modelos y el agente, no sobre la factura.',
    },
    {
      question: '¿Qué planes tiene Antigravity?',
      answer: 'Las cuentas personales usan un plan de Google AI: gratis, Plus, Pro o Ultra. Las empresas pueden elegir Gemini Team desde 20 $ por persona, el pago por uso de Google Workspace o Gemini Enterprise desde 30 $ por persona. Son precios de EE. UU. con pago anual.',
    },
    {
      question: '¿Necesito Google AI Pro para usar Antigravity CLI (agy)?',
      answer: 'No. El plan gratis funciona en la CLI con Gemini Helium y Gemini Hydrogen. Pro de pago sube los límites, añade Gemini Neon, Gemini Carbon y los modelos Claude 5.5, y permite usar créditos de IA cuando se agota la cuota.',
    },
    {
      question: '¿Qué le pasa al límite cuando ejecuto varias sesiones de agy a la vez?',
      answer: 'Todas beben de la misma asignación de la cuenta, así que los límites de frecuencia semanales llegan antes en proporción a cuántas sesiones estén realmente ocupadas. En Pro y Ultra el exceso pasa a créditos. En el nivel gratuito no hay bote de créditos, así que todas las sesiones se paran hasta que el límite se reinicie.',
    },
  ],
}

export default guide
