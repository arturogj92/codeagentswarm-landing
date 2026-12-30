import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'enjambre-de-agentes-opencode',
    locale: 'es',
    title: 'Cómo montar un enjambre de agentes de OpenCode con un revisor',
    metaTitle: 'Agentes de OpenCode | Subagentes y sesiones en paralelo',
    metaDescription: 'Configura un revisor en OpenCode 2 con un archivo Markdown, comprueba sus permisos y decide cuándo usar sesiones independientes y worktrees de Git.',
    intro: `Para pedir una segunda opinión sobre un cambio, añade un <a href="#anadir-revisor" class="text-neon-cyan hover:text-neon-purple transition-colors">subagente revisor</a> al agente principal de OpenCode. El revisor puede comprobar el cálculo mientras el principal lee las pruebas. Si los dos tienen que editar código, usa <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones y worktrees separados</a>.

Vamos a repartir un fallo en el pago de una tienda entre quien programa y quien revisa, y a comprobar si la revisión descubre algo.`,
    ctaText: 'Con CodeAgentSwarm puedes seguir sesiones independientes de OpenCode, Codex o Claude Code. Consulta los cambios y el tablero de tareas antes de decidir qué parte conservar.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'enjambre de agentes'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-agent-swarm',
    relatedSlug: 'ejecutar-multiples-sesiones-opencode',
  },
  sections: [
    {
      id: 'respuesta-corta',
      title: 'Qué significa «OpenCode swarm» en esta guía',
      content: [
        {
          type: 'paragraph',
          text: 'Un <a href="/es/guias/enjambre-de-agentes-cli-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">enjambre de agentes</a> es una forma de organizar el trabajo. Este ejemplo usa los <a href="https://opencode.ai/docs/agents/" class="text-neon-cyan hover:text-neon-purple transition-colors" target="_blank" rel="noopener noreferrer">roles que incluye OpenCode 2</a>. Puedes probarlo sin instalar un complemento. Decide primero quién debe recibir el resultado.',
        },
        {
          type: 'table',
          headers: ['Quién revisa el resultado', 'Cómo repartir el trabajo'],
          rows: [
            [
              'El agente principal de OpenCode',
              'Delega una pregunta concreta en un subagente. Trabaja en una sesión hija e informa a la principal.',
            ],
            ['Tú, en dos sesiones de OpenCode', 'Asigna una tarea y una carpeta a cada sesión. Compara los cambios y decide qué integrar.'],
            [
              'Tú, con varias herramientas de programación',
              'Sigue las tareas en un espacio de trabajo común. Usa una copia del proyecto por agente que vaya a editar.',
            ],
          ],
        },
      ],
    },
    {
      id: 'anadir-revisor',
      title: 'Añade un revisor a OpenCode 2',
      content: [
        {
          type: 'paragraph',
          text: 'Imagina que un cliente ve descuentos distintos en el carrito y en el recibo. Pide al revisor que averigüe en qué momento se redondea el total. Reserva los cambios de código al agente principal hasta localizar el cálculo incorrecto.',
        },
        {
          type: 'paragraph',
          text: 'Crea <code>.opencode/agents/discount-review.md</code> en la raíz del repositorio. El nombre del archivo identifica al agente. Las dos reglas le impiden editar archivos y ejecutar comandos con las herramientas correspondientes de OpenCode.',
        },
        {
          type: 'code',
          language: 'markdown',
          code: `---
description: Check the order of discounts and rounding in a checkout
mode: subagent
permissions:
  - { action: edit, resource: "*", effect: deny }
  - { action: shell, resource: "*", effect: deny }
---

Trace the total from the cart to the receipt. Report each rounding
step with the file, the function and one input that exposes the issue.`,
        },
        { type: 'heading', level: 3, id: 'comprobar-revisor', text: 'Comprueba el rol antes de usarlo' },
        {
          type: 'code',
          language: 'bash',
          code: `opencode --version
opencode debug agents`,
        },
        {
          type: 'paragraph',
          text: 'Busca <code>discount-review</code> con el modo <code>subagent</code>. Comprueba que las reglas de <code>edit</code> y <code>shell</code> indiquen <code>deny</code>. Revisa también que el agente principal tenga permiso para iniciar al revisor. Si has activado otras herramientas o integraciones, comprueba sus permisos por separado.',
        },
        {
          type: 'paragraph',
          text: 'Cargamos este archivo con <code>opencode --standalone debug agents</code> en un proyecto aislado de Windows con OpenCode 2.7.0. La salida incluyó <code>discount-review</code> como subagente. Sus últimas reglas aplicables denegaban tanto la edición como la ejecución de comandos, incluso con una regla del proyecto que permitía consultar el estado de Git. Esta prueba verifica la configuración cargada. Revisa <a href="/es/guias/modo-yolo-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">el orden de las reglas</a> si obtienes otro resultado.',
        },
      ],
    },
    {
      id: 'delegar',
      title: 'Dale al revisor una pregunta que pueda resolver',
      content: [
        {
          type: 'paragraph',
          text: 'Los subagentes empiezan con su propio contexto. Incluye la diferencia que has observado, la parte del proyecto que debe revisar y las pruebas que necesitas. Prueba esta petición en la sesión principal de OpenCode.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Pide a discount-review que siga el redondeo del carrito al recibo.
Mientras trabaja, localiza las pruebas de descuentos en el pago.
Espera el informe y compara su ejemplo con el total esperado.
Enséñame una prueba mínima que falle antes de cambiar el cálculo.`,
        },
        {
          type: 'paragraph',
          text: 'Un informe útil identifica las funciones, da un ejemplo y muestra dos totales. Con tres artículos de 0,05 € y un descuento del 10 %, redondear hacia arriba el medio céntimo de cada artículo da 0,03 € de descuento. Redondear una sola vez los 0,015 € del conjunto da 0,02 €. Comprueba qué regla ofrece la tienda antes de elegir una solución.',
        },
      ],
    },
    {
      id: 'metodo-ventanas-terminal',
      title: 'Cuando dos agentes tienen que editar archivos',
      content: [
        {
          type: 'paragraph',
          text: 'Encarga a una sesión el cálculo y a otra la prueba de regresión. Haz que partan del mismo commit con <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">dos worktrees de Git</a>. Cada tarea tendrá una carpeta y una rama. Aunque hayas indicado a cada agente dónde debe trabajar, revisa los cambios al terminar.',
        },
      ],
    },
    {
      id: 'metodo-tmux',
      title: 'Quién coordina dos ventanas de terminal',
      content: [
        {
          type: 'paragraph',
          text: 'Dos pestañas o ventanas de tmux mantienen abiertas las dos sesiones. Tú pasas el ejemplo que falla al agente que corrige el cálculo. Si una sesión necesita una decisión, deja una nota con el archivo, el resultado esperado y quién se ocupa del siguiente paso.',
        },
      ],
    },
    {
      id: 'metodo-codeagentswarm',
      title: 'Sigue el trabajo de OpenCode y otros agentes',
      content: [
        {
          type: 'paragraph',
          text: 'En <a href="/es" class="text-neon-cyan hover:text-neon-purple transition-colors">CodeAgentSwarm</a>, abre un proyecto por worktree. Usa OpenCode en los dos o pide a otra CLI que revise un cambio. La <a href="/es/guias/pi-vs-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">comparativa de Pi y OpenCode</a> explica cómo gestionan los modelos y los permisos.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'La vista de lista muestra el proyecto, el agente y el estado de cada sesión. Las tareas son de ejemplo.',
        },
        { type: 'heading', level: 3, id: 'tablero-tareas', text: 'Apunta la decisión en el tablero' },
        {
          type: 'paragraph',
          text: 'Para el ejemplo del pago, deja en la tarea la regla de redondeo y los datos de la prueba. Antes de aprobar un cambio, comprueba qué proyecto lo pide. Si prefieres que un agente distribuya el trabajo entre sesiones, consulta <a href="/es/guias/coordinador-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo funciona un coordinador</a>.',
        },
        { type: 'heading', level: 3, id: 'historial-conversaciones', text: 'Conserva las pruebas junto al resultado' },
        {
          type: 'paragraph',
          text: 'Conserva el comando que falló, el resultado correcto y el identificador de la conversación principal. En la prueba con 2.7.0, la sesión del subagente quedó fuera de la lista aunque aumentamos el límite. Abre la principal para localizar el informe. <a href="/es/guias/historial-conversaciones-opencode#archivada-o-secundaria" class="text-neon-cyan hover:text-neon-purple transition-colors">Consulta los resultados de la prueba</a>.',
        },
      ],
    },
    {
      id: 'comparativa',
      title: 'Cuándo merece la pena añadir otro agente',
      content: [
        {
          type: 'paragraph',
          text: 'Para un cambio pequeño con una prueba clara suele bastar una sesión. Añade un revisor si puedes hacerle una pregunta que resuelva por su cuenta. Si los dos agentes dependen de la misma decisión de diseño para empezar a programar, resuélvela primero.',
        },
        { type: 'heading', level: 3, id: 'comparar-coste', text: 'Comprueba el coste de la revisión' },
        {
          type: 'paragraph',
          text: 'Comprueba qué modelo usa el revisor. Un modelo en la nube puede consumir cuota de tu suscripción o cobrar por los tokens de la revisión. Un modelo local usa los recursos de tu equipo. En el ejemplo del descuento, pasa al revisor el caso que falla y el cálculo. Puedes ahorrarte enviar la conversación completa. Consulta <a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo se factura el uso de OpenCode</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Admite OpenCode varios agentes sin instalar un complemento?',
      answer: 'Sí. OpenCode 2 admite agentes principales y subagentes. Un agente principal puede delegar en un subagente autorizado y recibir su informe. También puedes abrir sesiones independientes.',
    },
    {
      question: '¿Comparten los subagentes la conversación principal?',
      answer: 'El subagente arranca en una sesión hija con su propio contexto. Incluye en el encargo los antecedentes, las restricciones y el resultado esperado.',
    },
    {
      question: '¿Tiene cada agente su propia copia del código?',
      answer: 'Abrir otra conversación no crea una copia independiente del repositorio. Para editar en paralelo, crea un directorio de trabajo por tarea y revisa los cambios antes de integrarlos.',
    },
  ],
}

export default guide
