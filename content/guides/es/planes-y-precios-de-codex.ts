import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'planes-y-precios-de-codex',
    locale: 'es',
    title: 'Precios de Codex CLI: cada plan y cuál necesitas para agentes en paralelo',
    metaTitle: 'Precios de Codex CLI, créditos y límites compartidos',
    metaDescription: 'Compara Codex en Free, Go, Plus y Pro, créditos y facturación de API. Calcula una cuota diaria orientativa antes de abrir varias sesiones.',
    intro: `Puedes usar Codex con un plan de ChatGPT o con facturación de API independiente. En EE. UU., <a href="https://learn.chatgpt.com/docs/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">los precios de OpenAI</a> incluyen Free, Go (8 USD al mes), Plus (20 USD) y Pro (100, 200 o 500 USD). En Usage puedes ver los límites de tu cuenta.

Varias sesiones de Codex pueden compartir cuota. <a href="#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">Calcula la parte de hoy</a> si tu plan muestra un periodo semanal o compara los créditos y las opciones de API.`,
    ctaText: 'Consulta la cuota de Codex junto a la de tus otros proveedores y decide si quieres pausar las tareas nuevas al alcanzar tu límite diario.',
    ctaAgent: 'codex',
    highlightedWords: ['Codex', 'Planes', 'precios'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'codex-plans-and-pricing',
    relatedSlug: 'interfaz-grafica-codex',
  },
  sections: [
    {
      id: 'planes-de-un-vistazo',
      title: 'Los planes de un vistazo',
      content: [
        {
          type: 'paragraph',
          text: 'A 21 de diciembre de 2026, el acceso a Codex se reparte así entre los planes de ChatGPT. No hay ningún plan que puedas comprar que te dé Codex y nada más.',
        },
        {
          type: 'table',
          headers: ['Plan', 'Precio', 'Acceso a Codex', 'Uso'],
          rows: [
            ['Free', '0 $', 'Limitado', 'Tareas rápidas con GPT-6 Luna'],
            ['Go', '8 $/mes', 'Sí', 'Tareas ligeras con GPT-6 Luna'],
            ['Plus', '20 $/mes', 'Sí', 'GPT-6.3 Astra, GPT-6.2 Sol y GPT-6 Luna, con límite de 5 horas y límites semanales'],
            ['Pro', '100 $/mes', 'Sí', 'Sin límite de 5 horas por ahora; puede haber límites semanales'],
            ['Pro', '200 $/mes', 'Sí', 'Sin límite de 5 horas por ahora; puede haber límites semanales'],
            ['Pro', '500 $/mes', 'Sí', 'Lo mismo, más el modo Ultrafast'],
            ['Business', '25 $/usuario/mes (20 $ anual, mín. 2 usuarios)', 'Sí', 'Espacio de equipo y administración'],
            ['Enterprise y Edu', 'Contactar con ventas', 'Sí', 'Procesamiento prioritario y controles de empresa'],
          ],
          caption: 'Planes de ChatGPT y acceso a Codex según learn.chatgpt.com/docs/pricing, verificados el 21 de diciembre de 2026.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Pro es la fuente más habitual de consejos desactualizados sobre el precio de Codex. Cualquier artículo que diga "Pro cuesta 200 $" sin matizar, o que se quede en los niveles de 100 $ y 200 $, va por detrás: la página de precios lista ahora 100, 200 y 500 $. Comprueba la oferta vigente antes de pagar, porque OpenAI ha movido esta escalera más de una vez este año.',
        },
        {
          type: 'paragraph',
          text: 'La página de precios de Codex <strong>no</strong> publica un multiplicador de uso para cada nivel Pro. Te manda al artículo de ayuda de Pro de OpenAI para comparar límites. Lo que sí dice: los planes Pro no tienen ahora límite de 5 horas, puede haber límites semanales y solo Pro de 500 $ tiene el modo Ultrafast. Si Codex es la única razón por la que pagas, empieza en 100 $ y sube solo cuando el límite semanal te pare.',
        },
        {
          type: 'paragraph',
          text: 'Go por 8 $/mes es la puerta de pago más barata, pero OpenAI lo plantea para tareas ligeras y le asigna GPT-6 Luna, no GPT-6.1 Sol. Sirve para trabajos pequeños, no para una jornada.',
        },
      ],
    },
    {
      id: 'cuota-compartida',
      title: '¿Qué sesiones de Codex comparten cuota?',
      content: [
        {
          type: 'paragraph',
          text: 'Cuando inicias sesión en Codex con ChatGPT, usas la cuota del plan en los clientes compatibles. Una cuenta puede tener actividad desde la CLI, la web y el IDE. Una sesión con clave de API se factura aparte.',
        },
        {
          type: 'paragraph',
          text: 'Para comparar dos tareas, mira Settings → Usage antes y después de cada una. Anota la cuenta, el modelo, las herramientas y el reinicio. Si trabajaste en otro cliente durante ese tiempo, trata la diferencia como consumo de toda la cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Una terminal inactiva y una tarea larga tienen un consumo distinto. Contar pestañas abiertas no permite predecir cuándo alcanzarás el límite.',
        },
      ],
    },
    {
      id: 'como-funciona-la-cuota',
      title: 'Cómo funciona la cuota de verdad: ventana de 5 horas más tope semanal',
      content: [
        {
          type: 'paragraph',
          text: 'En Plus y Business, Codex te mide en dos capas. La primera es una <strong>ventana móvil de 5 horas</strong>: una sesión intensa puede agotarla mientras tu asignación semanal está casi intacta, y el remedio es esperar a que la ventana se desplace. Los planes Pro se saltan ahora esta capa.',
        },
        {
          type: 'paragraph',
          text: 'La segunda es un <strong>tope semanal</strong> por encima, que según OpenAI "también puede aplicarse" en todos los planes. Cuando se aplican las dos, estar bloqueado no te dice por sí solo con cuál de los dos techos has chocado.',
        },
        {
          type: 'paragraph',
          text: 'Lo raro de Codex es que las cifras publicadas se dan <strong>por modelo y como rangos</strong>, no como un número único. En Plus, OpenAI calcula de 15 a 160 mensajes locales cada 5 horas con GPT-6.1 Sol, de 35 a 285 con GPT-6.1 Terra y de 350 a 3.000 con GPT-6 Luna, porque un modelo que piensa más tiempo consume más de la misma asignación. La consecuencia práctica es que tu elección de modelo cambia tu cuota efectiva más de lo que cambia tu factura, que es justo lo contrario de cómo funciona el pago por token.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si chocas con el muro a menudo, prueba a bajar a un modelo más rápido para el trabajo rutinario antes de subir de nivel. En una suscripción el modelo barato no te ahorra dinero, te compra más peticiones dentro de la misma ventana, que suele ser lo que querías en realidad.',
        },
      ],
    },
    {
      id: 'agentes-en-paralelo',
      title: '¿Cómo reparto la cuota entre sesiones de Codex?',
      content: [
        {
          type: 'paragraph',
          text: 'Antes de abrir <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varias sesiones de Codex</a>, comprueba cuánto consume cada tipo de tarea. Si <a href="/es/guias/enjambre-de-agentes-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">varios agentes trabajan en paralelo</a>, una revisión breve puede gastar mucho menos que una compilación con muchos reintentos.',
        },
        {
          type: 'table',
          headers: ['Qué observas', 'Qué hacer'],
          rows: [
            ['Queda poco del periodo corto', 'Consulta la hora de reinicio. Es posible que aún tengas cuota semanal.'],
            ['Queda poca cuota semanal', 'Calcula un reparto diario y distribuye las tareas más grandes entre los días restantes.'],
            ['La sesión usa una clave de API', 'Consulta el consumo y la facturación de API del proyecto. La calculadora requiere una cuota expresada en porcentaje.'],
          ],
        },
      ],
    },
    {
      id: 'quota-calculator',
      title: 'Calcula una parte diaria de la cuota de Codex',
      content: [
        {
          type: 'paragraph',
          text: 'Usa la primera lectura semanal del día. Si te queda un 60 % y reservas 10 puntos, con cuatro días hasta el reinicio te corresponden 12,5 puntos hoy. Es el total para todas las sesiones de Codex de la cuenta.',
        },
        {
          type: 'demo',
          demo: 'quota-calculator',
          caption: 'Puedes cambiar los valores del ejemplo. El cálculo se hace en tu navegador sin leer ni modificar tu cuenta.',
        },
        {
          type: 'paragraph',
          text: '¿Puedes repetir la revisión? Si una sesión de Codex y una revisión en paralelo reducen la cuota semanal del 60 % al 53 %, ya has gastado siete puntos. Con cuatro días hasta el reinicio y diez puntos de reserva, hoy te quedan 5,5. Otros siete superarían tu objetivo diario en 1,5 puntos. Compara la misma cuenta y el mismo periodo. Los créditos y el uso de la API se facturan aparte.',
        },
        {
          type: 'paragraph',
          text: 'La <a href="/es/guias/limite-semanal-claude-code-presupuesto-diario#set-up-a-daily-budget" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de presupuesto diario</a> explica cómo reservar cuota, recibir un aviso o pausar tareas nuevas en CodeAgentSwarm. La calculadora muestra el reparto inicial, antes del mínimo de un punto o las ampliaciones manuales. El proveedor puede aplicar otros límites.',
        },
      ],
    },
    {
      id: 'creditos',
      title: 'Créditos: la válvula de escape encima del plan',
      content: [
        {
          type: 'paragraph',
          text: 'Cuando te pasas de la asignación incluida, Codex no se para sin más si tienes créditos en la cuenta. Los créditos son un saldo de recarga que se traduce en consumo de tokens, con precios separados para tokens de entrada, entrada cacheada y salida: GPT-6.1 Sol cuesta 50 créditos por millón de tokens de entrada y 250 por millón de salida, y el modo Fast duplica la tarifa. OpenAI dice que el precio de compra de un crédito depende de tu plan o acuerdo, así que míralo en tu cuenta.',
        },
        {
          type: 'paragraph',
          text: 'Es un diseño útil: en Codex puedes comprar tu salida de una entrega urgente. Los planes de pago de Claude ya permiten algo parecido mediante créditos de uso, así que la diferencia real está en cómo mide y cobra cada proveedor el exceso. Trata los créditos como un rescate ocasional y no como capacidad normal, o una suscripción de 20 $ deja de ser un presupuesto de 20 $.',
        },
        {
          type: 'paragraph',
          text: 'La regla honesta: si compras créditos más de una o dos veces al mes, subir de nivel sale más barato que la costumbre.',
        },
      ],
    },
    {
      id: 'pago-por-token',
      title: 'La alternativa de pago por token: una clave de API de OpenAI',
      content: [
        {
          type: 'paragraph',
          text: 'Codex acepta una clave de API de OpenAI en lugar de un inicio de sesión de ChatGPT, lo que cambia todo el sistema de cuotas por facturación por token. A 21 de diciembre de 2026, <a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">los precios de la API de OpenAI</a> ponen <a href="/es/guias/gpt-6-1-sol-para-programar" class="text-neon-cyan hover:text-neon-purple transition-colors">GPT-6.1 Sol</a> a 2,00 $ por millón de tokens de entrada, 0,10 $ la entrada cacheada y 10,00 $ por millón de tokens de salida, y GPT-6 Luna a 0,10 $ de entrada y 0,50 $ de salida.',
        },
        {
          type: 'paragraph',
          text: 'Para trabajo interactivo suele ser el peor trato: los agentes de programación generan mucha salida y la salida es donde muerde el pago por token. Donde gana es en la <strong>automatización</strong>. Un trabajo de CI, una refactorización programada, un lote de migraciones de repositorio, cualquier cosa que corra sin supervisión y que no puede fallar porque a una persona se le haya agotado su cuota personal, va en una clave de API con un límite de gasto puesto en la consola de OpenAI.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Los dos caminos no se excluyen. Deja tu portátil con la suscripción y dale a tu pipeline de CI su propia clave de API, y así ninguno puede dejar sin comer al otro. Eso sí, que la clave viva en el gestor de secretos de CI y no en el perfil de shell donde programas.',
        },
      ],
    },
    {
      id: 'comparar-con-otros-agentes',
      title: 'Cómo se compara el precio de Codex con las demás CLI de agentes',
      content: [
        {
          type: 'paragraph',
          text: 'Un precio solo significa algo al lado de las alternativas. El nivel Go de 8 $ deja a Codex en la parte baja de la categoría, junto a los planes Plus de 8 $ de Cursor y xAI y Google AI Plus por 4,99 $, y su asignación se comparte con ChatGPT en la web y en tu IDE. Esta es toda la categoría, una línea por agente, revisada el mismo día.',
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
          text: 'Cada fila tiene su propia guía con la escalera completa y la mecánica de cuotas detrás: <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/es/guias/planes-y-precios-de-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/es/guias/planes-y-precios-de-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">Antigravity</a>, <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> y <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor Agent</a>.',
        },
      ],
    },
    {
      id: 'es-gratis',
      title: '¿Codex es gratis? Qué permite de verdad el nivel gratuito',
      content: [
        {
          type: 'paragraph',
          text: 'En parte. La CLI de Codex es una descarga gratuita y de código abierto, y ChatGPT Free incluye algo de acceso a Codex. A diferencia de <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, que no está en su nivel gratuito en absoluto, Codex se puede probar de verdad sin pagar.',
        },
        {
          type: 'paragraph',
          text: 'Lo que no puedes es trabajar con él. La asignación gratuita está dimensionada para que te formes una opinión, no para sacar adelante un proyecto. Cuenta con tocar techo en tu primera tarea real.',
        },
        {
          type: 'paragraph',
          text: 'El presupuesto realista: evaluar Codex cuesta 0 $, usarlo a diario como asistente de un solo agente cuesta 20 $/mes, con Go por 8 $ para trabajo ligero, y montarlo como flujo de agentes en paralelo cuesta 100 $/mes o más.',
        },
      ],
    },
    {
      id: 'vigilar-la-cuota',
      title: 'Vigilar la cuota de Codex mientras trabajan los agentes',
      content: [
        {
          type: 'paragraph',
          text: 'Una cuota compartida entre tres superficies, medida en dos ventanas y con rangos por modelo en vez de cifras fijas, no es algo que puedas llevar en la cabeza. Y el modo de fallo es el de siempre: te enteras cuando el agente se para.',
        },
        {
          type: 'paragraph',
          text: 'Abre Settings → Usage en <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a> para comparar la cuota restante de los proveedores conectados. Las sesiones de Codex de una cuenta comparten cuota. Consulta el saldo de créditos y los cargos en el proveedor.',
        },
        {
          type: 'paragraph',
          text: 'Encaja con el patrón de <a href="/es/guias/enjambre-de-agentes-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">la guía del enjambre de agentes de Codex</a>: reparte el trabajo entre agentes que van a contadores distintos, para que agotar un proveedor no detenga toda la sesión. Codex y Claude facturan de botes completamente separados, lo cual es mejor razón para usar los dos que cualquier benchmark. Si prefieres trabajar en una ventana y no en pestañas de terminal, mira <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">qué aporta una interfaz gráfica para Codex</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Codex es gratis?',
      answer: 'La CLI es gratuita y de código abierto, y ChatGPT Free incluye acceso limitado a Codex para tareas rápidas, así que se puede probar de verdad sin pagar. Está dimensionado para evaluar, no para trabajar: cuenta con tocar techo en tu primera tarea real. El acceso de pago empieza en 8 $/mes con el plan Go.',
    },
    {
      question: '¿Cuánto cuesta Codex al mes?',
      answer: 'A 21 de diciembre de 2026 depende de tu plan de ChatGPT: Go 8 $, Plus 20 $, Pro 100, 200 o 500 $, Business 25 $ por usuario (20 $ facturado anualmente, mínimo dos usuarios). No existe una suscripción independiente a Codex.',
    },
    {
      question: '¿Qué diferencia hay entre ChatGPT Pro de 100 $ y el de 200 $?',
      answer: 'Sobre todo la cantidad de uso. La página de precios de Codex lista Pro por 100, 200 y 500 $ al mes, dice que los planes Pro no tienen ahora límite de 5 horas y reserva el modo Ultrafast para Pro de 500 $. No publica un multiplicador por nivel en esa página, así que compara los límites en el artículo de ayuda de Pro de OpenAI antes de subir.',
    },
    {
      question: '¿La CLI de Codex tiene cuota propia separada de Codex en la web?',
      answer: 'No, y esto pilla a mucha gente. OpenAI dice que los mensajes locales y los chats en la nube comparten la asignación de tu plan, así que la CLI, la versión web y la extensión del IDE salen todas de tu plan de ChatGPT. Una mañana en la web reduce lo que tu terminal puede hacer esa tarde.',
    },
    {
      question: '¿Qué pasa cuando me quedo sin uso de Codex?',
      answer: 'Si tienes créditos en la cuenta, Codex sigue funcionando y factura contra ellos con una tarifa por modelo, por ejemplo 250 créditos por millón de tokens de salida con GPT-6.1 Sol. Si no los tienes, se para hasta que se reinicia la ventana. Los planes de pago de Claude también pueden activar créditos de uso, así que compara las tarifas y controles de exceso de cada proveedor.',
    },
    {
      question: '¿Uso un plan de ChatGPT o una clave de API para Codex?',
      answer: 'Suscripción para el trabajo interactivo, clave de API para la automatización. El pago por token castiga la salida y los agentes de programación producen mucha, pero un trabajo de CI no debería fallar porque una persona se haya quedado sin su cuota personal. Usar los dos a la vez es un montaje válido.',
    },
    {
      question: '¿Cuáles son los planes de Codex?',
      answer: 'No hay un plan de Codex por separado. Codex va dentro de tu plan de ChatGPT: Free con acceso limitado, Go por 8 $/mes, Plus por 20 $, Pro por 100, 200 o 500 $, Business por 25 $ por usuario y Enterprise. La alternativa de pago por token es una clave de API de OpenAI.',
    },
    {
      question: '¿Necesito una suscripción a ChatGPT para usar Codex CLI?',
      answer: 'No del todo. ChatGPT Free incluye acceso limitado a Codex, y Codex también acepta una clave de API de OpenAI y factura por token. Para el trabajo diario la suscripción sale más barata y más predecible, desde 8 $/mes con el plan Go.',
    },
    {
      question: '¿Qué plan de Codex necesito para llevar varias sesiones en paralelo?',
      answer: 'Parte del uso real. Compara una tarea local habitual y otra más larga en la nube con los límites de Settings → Usage. Influyen el tamaño, el contexto, el modelo y las herramientas. No hay un plan fijo por número de terminales.',
    },
  ],
}

export default guide
