import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'planes-y-precios-de-antigravity',
    locale: 'es',
    title: 'Precios de Antigravity, límites de uso y Starter Quota',
    metaTitle: 'Precios de Antigravity por país, planes Pro, Ultra y límites',
    metaDescription: 'Compara los precios de Pro y Ultra en 150 regiones. Consulta el plan gratis, Starter Quota y los límites de cinco horas y semanales con un simulador de uso.',
    intro: `Antigravity tiene un plan gratis con límite semanal. En España, Google AI Pro cuesta 21,99 € al mes y Ultra empieza en 99,99 €. En México son 395 y 1.999 MXN al mes. Pro de pago y Ultra tienen un límite semanal y otro de cinco horas. Google AI Plus mantiene la cuota gratuita de Antigravity.

<a href="#precio-por-pais" class="text-neon-cyan hover:text-neon-purple transition-colors">Comparar precios por país</a> · <a href="#quota-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Simular el consumo</a> · <a href="#starter-quota" class="text-neon-cyan hover:text-neon-purple transition-colors">Revisar Starter Quota</a>`,
    ctaText: 'Consulta la cuota de Antigravity junto a las demás sesiones en CodeAgentSwarm. Si una tarea se detiene, revisa su último mensaje y los archivos modificados antes de repetirla.',
    ctaAgent: 'antigravity',
    highlightedWords: ['Precios', 'Antigravity', 'Starter Quota'],
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'antigravity-plans-and-pricing',
    relatedSlug: 'enjambre-de-agentes-antigravity',
  },
  sections: [
    {
      id: 'planes-de-un-vistazo',
      title: 'Cuánto cuesta Google Antigravity',
      content: [
        {
          type: 'paragraph',
          text: 'La <a href="https://antigravity.google/pricing/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">página de precios de Antigravity</a> muestra estas tarifas para Estados Unidos el 30 de diciembre de 2026. Las suscripciones personales se contratan a través de Google AI. Comprueba la cuenta, la moneda y los impuestos antes de pagar.',
        },
        {
          type: 'table',
          headers: ['Plan', 'Precio en EE. UU.', 'Qué cambia en Antigravity'],
          rows: [
            ['Individual', 'Gratis', 'Límite semanal'],
            ['Google AI Plus', '<a href="https://one.google.com/intl/en_us/about/google-ai-plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Ver Google One</a>', 'Misma cuota que en el plan gratuito'],
            ['Google AI Pro', '19,99 USD al mes', 'Más cuota y modelos en Pro de pago'],
            ['Google AI Ultra', 'Desde 99,99 USD al mes', 'Mayores límites de cinco horas y semanales'],
            ['Gemini Team', 'Desde 20 USD por usuario al mes', 'Con pago anual. Team Premium parte de 100 USD por usuario al mes.'],
            ['Google Workspace', 'Consumo prepago', 'Un administrador configura el pago por uso.'],
            ['Gemini Enterprise', 'Desde 30 USD por usuario al mes', 'Con pago anual. Hay opciones separadas por consumo.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Si ya pagas Google AI Plus, comprueba la <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">cuota incluida de Antigravity</a> antes de cambiar de plan. Otras ventajas de Google One, como el almacenamiento, no indican cuánta cuota de modelos tienes.',
        },
      ],
    },
    {
      id: 'precio-por-pais',
      title: 'Compara Pro y Ultra en tu país',
      content: [
        {
          type: 'paragraph',
          text: 'Elige un país o territorio y un periodo. La comparación usa las tarifas locales de Pro y de la opción más económica de Ultra en 150 regiones. La diferencia es lo que pagarías de más por la suscripción durante esos meses.',
        },
        {
          type: 'demo',
          demo: 'regional-prices',
        },
        {
          type: 'paragraph',
          text: 'Por ejemplo, en España la diferencia es de 78 € al mes o 936 € en doce mensualidades con estas tarifas. El cálculo usa los precios locales publicados, sin conversiones de divisas.',
        },
        {
          type: 'table',
          headers: ['País', 'Pro al mes', 'Ultra al mes desde'],
          rows: [
            ['España', '21,99 EUR', '99,99 EUR'],
            ['México', '395 MXN', '1.999 MXN'],
            ['Colombia', '79.000 COP', '449.000 COP'],
            ['Perú', '73,99 PEN', '359,90 PEN'],
            ['Argentina', '29.885,05 ARS', '149.485,05 ARS'],
            ['Chile', '21.700 CLP', '89.990 CLP'],
            ['Ecuador', '19,99 USD', '99,99 USD'],
            ['Venezuela', '19,99 USD', '99,99 USD'],
            ['Estados Unidos', '19,99 USD', '99,99 USD'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Tarifas del <a href="https://antigravity.google/pricing/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">selector de países de Google</a> a 30 de diciembre de 2026. La presencia de un precio no garantiza que una cuenta concreta pueda acceder al plan.',
        },
      ],
    },
    {
      id: 'limites-por-plan',
      title: 'Límites de cinco horas y semanales según el plan',
      content: [
        {
          type: 'table',
          headers: ['Cuenta personal', 'Límites incluidos', 'Acceso a modelos'],
          rows: [
            ['Gratis y Plus', 'Semanal', 'Gemini Helium, Gemini Hydrogen'],
            ['Prueba estándar de Pro', 'Cuota de prueba reducida según la capacidad', 'Una selección de modelos Gemini'],
            ['Pro de pago', 'Cinco horas y un tope semanal', 'Añade Gemini Neon, Carbon, Orchestrator y modelos externos compatibles'],
            ['Ultra', 'Límites superiores en ambos periodos', 'Modelos avanzados de Gemini y modelos externos compatibles'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Google recoge excepciones para algunas pruebas vinculadas a dispositivos en las <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">condiciones de los planes</a>. Para un modelo concreto como Claude Sonnet 5.5 u Opus 5.5, consulta la <a href="https://antigravity.google/docs/models/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">disponibilidad de modelos</a> y el selector de tu cuenta. El número de consultas depende del trabajo que requiera cada tarea.',
        },
        {
          type: 'paragraph',
          text: 'En el chat, usa <code>/usage</code>. Desde el terminal, ejecuta el comando siguiente. Anota el grupo de modelos, el porcentaje restante y la hora de cada reinicio.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'agy usage',
        },
        {
          type: 'paragraph',
          text: 'La <a href="https://antigravity.google/docs/cli/commands/usage/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de cuota de modelos</a> recoge <code>agy usage --json</code> para scripts. Comprobamos la opción con <code>agy usage --help</code> en agy 1.5.29 para Windows. Conserva el informe en privado. Para el ejemplo basta con los porcentajes.',
        },
      ],
    },
    {
      id: 'quota-windows',
      title: 'Qué cuota se agotaría primero',
      content: [
        {
          type: 'paragraph',
          text: 'Haz dos lecturas, antes y después de una tarea, sin otras sesiones que usen ese grupo ni reinicios entre ambas. Introduce solo porcentajes restantes. Si solo ves una cuota semanal, marca Solo semanal. Si ves cantidades en lugar de porcentajes, compáralas directamente en <code>/usage</code>.',
        },
        {
          type: 'demo',
          demo: 'quota-windows',
        },
        {
          type: 'paragraph',
          text: 'En el ejemplo, una tarea consumió 24 puntos de la cuota de cinco horas y 6 de la semanal. Otras dos exigirían 48 puntos en el periodo corto, donde solo quedan 44. El saldo semanal seguiría en el 44 %. Selecciona una sola tarea adicional para ver qué cambia.',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Para cada periodo, resta al último saldo la caída observada multiplicada por el número de tareas nuevas. Cada porcentaje se refiere a un límite distinto. No los sumes. Un reinicio, un redondeo o actividad de otra sesión pueden invalidar la estimación.',
        },
      ],
    },
    {
      id: 'starter-quota',
      title: 'Por qué aparece Starter Quota en Antigravity',
      content: [
        {
          type: 'paragraph',
          text: 'Starter Quota es el cupo básico que puedes ver en Gratis y Plus. También hay usuarios de pago que ven un aviso de que la cuenta no puede acceder a límites superiores. La etiqueta por sí sola no identifica la causa.',
        },
        {
          type: 'list',
          items: [
            'Compara la cuenta de Antigravity con la titular de la suscripción de Google One. Mira si es personal o está gestionada por una organización.',
            'Comprueba el plan y si sigue activa alguna prueba. Compara los datos de uso de la misma cuenta en web, escritorio y CLI.',
            'Consulta los requisitos de país, edad y cuenta en las <a href="https://antigravity.google/docs/faq/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">preguntas frecuentes de Google</a>. Si el plan pagado sigue sin aparecer, pide a <a href="https://one.google.com/support" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">asistencia de Google One</a> que compruebe el acceso antes de volver a suscribirte.',
          ],
        },
        {
          type: 'paragraph',
          text: 'El <a href="https://discuss.ai.google.dev/t/antigravity-starter-quota-this-account-is-ineligible-for-higher-rate-limits-through-a-google-ai-plan-at-this-time/205728" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">hilo sobre Starter Quota</a> recoge ejemplos del aviso. Evita publicar identificadores, datos de pago o informes de uso completos.',
        },
      ],
    },
    {
      id: 'nivel-gratuito',
      title: 'Qué puedo probar gratis',
      content: [
        {
          type: 'paragraph',
          text: 'Prueba una investigación corta en un repositorio de ejemplo con Gemini Helium o Hydrogen. Revisa la cuota semanal antes y después. Por ejemplo, pregunta qué línea decide el coste de un pedido de 5000 céntimos en el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de los envíos</a>. Compara el consumo con el de pedirle que añada y ejecute pruebas.',
        },
        {
          type: 'paragraph',
          text: 'Contar los terminales abiertos puede exagerar el trabajo si algunos están inactivos. Consulta el grupo de modelos que está trabajando.',
        },
      ],
    },
    {
      id: 'creditos',
      title: 'Qué ocurre cuando se agota la cuota',
      content: [
        {
          type: 'paragraph',
          text: 'En cuentas personales de pago Pro y Ultra compatibles, los créditos de IA pueden cubrir trabajo adicional si se ha activado ese uso y queda saldo. En caso contrario, las solicitudes que necesiten la cuota agotada tendrán que esperar al reinicio. Renovar la cuota de cinco horas no elimina un límite semanal independiente.',
        },
        {
          type: 'paragraph',
          text: 'Consulta el saldo en <code>/credits</code> y revisa Use AI Credits en <code>/config</code>. En escritorio, abre Settings &gt; Usage. Google explica cómo <a href="https://antigravity.google/docs/plans/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">se comparte la configuración de créditos entre aplicaciones</a>. Compruébala antes de iniciar una tarea larga.',
        },
        {
          type: 'paragraph',
          text: 'Los créditos de Google One son independientes de la facturación de empresas y las claves de la API de Gemini. Para el uso con clave, consulta <a href="https://aistudio.google.com/usage" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Google AI Studio</a>.',
        },
      ],
    },
    {
      id: 'agentes-paralelos',
      title: '¿Dos agentes gastan el doble de cuota?',
      content: [
        {
          type: 'paragraph',
          text: 'Solo si ambos hacen la misma cantidad de trabajo con cargo al mismo límite. Revisar una línea puede consumir mucho menos que repetir una compilación. Mide primero una tarea y después el conjunto.',
        },
        {
          type: 'table',
          headers: ['Situación', 'Qué comprobar'],
          rows: [
            ['Varias tareas con el mismo grupo de modelos', 'Mide una sola variación del saldo compartido. Evita contarla una vez por terminal.'],
            ['Grupos de modelos distintos', 'Compara el saldo y la hora de reinicio de cada grupo.'],
            ['Un agente se ha detenido por el límite', 'Tras el reinicio, comprueba el último informe y pide al coordinador que retome el trabajo detenido.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Compara <a href="/es/guias/enjambre-de-agentes-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">/swarm y su tablero compartido</a> con las <a href="/es/guias/ejecutar-multiples-sesiones-antigravity-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones independientes de agy</a> antes de repartir el trabajo.',
        },
      ],
    },
    {
      id: 'visibilidad-de-cuota',
      title: 'Qué hacer si la cuota no aparece o está desactualizada',
      content: [
        {
          type: 'list',
          items: [
            'Abre <code>/usage</code> para refrescar el informe nativo. Revisa la cuenta, el grupo y el reinicio. Si falta el comando, comprueba <code>agy --version</code> y <code>agy usage --help</code>.',
            'Comprueba si usas una API o facturación de empresa. Algunas cuentas ocultan las barras por modelo. La ausencia de datos no significa que se haya agotado el saldo.',
            'Compara el mismo equipo, usuario e instalación. Si la consola no encuentra el comando, revisa la instalación en <a href="/es/guias/antigravity-cli-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">Linux</a> o en <a href="/es/guias/antigravity-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">Windows</a>.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'CodeAgentSwarm 2.6.0 consulta el servicio local de Antigravity y puede recurrir al informe de uso de la CLI. Puede reutilizar ese informe durante tres minutos si la consulta funcionó. Una pequeña diferencia entre pantallas puede deberse al momento de la lectura.',
        },
      ],
    },
    {
      id: 'comparacion',
      title: 'Cómo comparar el coste con otros agentes',
      content: [
        {
          type: 'paragraph',
          text: 'Compara la misma tarea durante el mismo periodo. Anota la suscripción que ya pagas, los créditos adicionales consumidos y el coste aparte de las API. Dos planes de importe similar pueden incluir herramientas y modelos distintos.',
        },
        {
          type: 'paragraph',
          text: 'En Antigravity, el primer nivel de pago de esta tabla es el que aumenta la cuota de modelos incluida. Google AI Plus mantiene la cuota gratuita.',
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
          caption: 'Niveles de entrada y superiores de cada CLI de agente, verificados el 21 de diciembre de 2026. Cada guía enlazada lleva su propia fecha de revisión.',
        },
        {
          type: 'paragraph',
          text: 'Revisa las condiciones de <a href="/es/guias/planes-y-precios-de-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Claude Code</a>, <a href="/es/guias/planes-y-precios-de-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">Codex</a>, <a href="/es/guias/planes-y-precios-de-kimi-code" class="text-neon-cyan hover:text-neon-purple transition-colors">Kimi Code</a>, <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">OpenCode</a>, <a href="/es/guias/precios-y-acceso-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">Grok Build</a> y <a href="/es/guias/precios-y-uso-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor CLI</a>.',
        },
      ],
    },
    {
      id: 'vigilar-la-cuota',
      title: 'Cómo seguir la cuota durante una tarea',
      content: [
        {
          type: 'paragraph',
          text: 'En una versión compatible de agy, abre <code>/config</code> y busca Usage Indicators. Selecciona la cuota del modelo y la hora de reinicio. El indicador de contexto mide cuánta conversación cabe en la ventana de contexto.',
        },
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm, comprueba la cuota de la cuenta activa de Antigravity junto a las otras sesiones. Si se detiene una tarea, <a href="/es/guias/historial-conversaciones-antigravity" class="text-neon-cyan hover:text-neon-purple transition-colors">localiza la conversación</a>, comprueba la carpeta de trabajo y revisa los cambios antes de repetir un paso.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Es gratis Antigravity?',
      answer: 'Sí. Gratis y Google AI Plus tienen una cuota semanal de Antigravity. Pro de pago y Ultra la amplían y añaden modelos.',
    },
    {
      question: '¿Cuánto cuestan Pro y Ultra al mes?',
      answer: 'En España, Google AI Pro cuesta 21,99 € al mes y Ultra empieza en 99,99 €. En México son 395 y 1.999 MXN al mes. Comprueba el precio final en tu cuenta.',
    },
    {
      question: '¿Google AI Plus sube la cuota de Antigravity?',
      answer: 'No. Plus y Gratis tienen la misma cuota básica de Antigravity. Otras prestaciones de Google One pueden variar.',
    },
    {
      question: '¿Qué significa Starter Quota en una cuenta de pago?',
      answer: 'Indica que se muestra el cupo básico. Revisa la cuenta activa, si el plan es de prueba y si cumple los requisitos. Acude a Google One si falta la suscripción pagada.',
    },
    {
      question: '¿Cuántas consultas permite el plan gratis?',
      answer: 'No hay un número fijo para todas las tareas. Consulta la cuota del grupo de modelos antes y después de una tarea representativa.',
    },
    {
      question: '¿Por qué sigue el límite después de cinco horas?',
      answer: 'Comprueba el saldo semanal del grupo de modelos. El reinicio de la cuota corta no repone la semanal.',
    },
    {
      question: '¿Siempre se gastan créditos al terminar la cuota?',
      answer: 'No. En los planes personales compatibles depende de la opción de uso adicional y del saldo. Revisa /config y /credits en la CLI.',
    },
    {
      question: '¿Tiene cada sesión paralela su propia cuota?',
      answer: 'No. Las sesiones de la misma cuenta y grupo de modelos pueden consumir el mismo saldo. Consulta el uso del grupo, incluidas otras sesiones activas.',
    },
    {
      question: '¿Se conecta la calculadora a mi cuenta de Google?',
      answer: 'No. Calcula en tu dispositivo con los porcentajes que introduzcas. No tienes que iniciar sesión ni pegar el informe de uso.',
    },
  ],
}

export default guide
