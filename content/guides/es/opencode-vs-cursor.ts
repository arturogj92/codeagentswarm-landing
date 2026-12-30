import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'opencode-vs-cursor',
    locale: 'es',
    title: 'OpenCode frente a Cursor tras el cambio a Grok Build',
    metaTitle: 'OpenCode vs Cursor y Grok Build en editor y terminal',
    metaDescription: 'Compara OpenCode 2 con el antiguo editor Cursor y la CLI de Grok Build. Prueba el mismo fallo de envío y revisa los cambios de cada herramienta.',
    intro: `Prueba OpenCode si quieres conservar tu editor y elegir el proveedor de modelos para cada proyecto. Si ya trabajabas en el editor Cursor, empieza por la aplicación de escritorio Grok Build. Ambos productos tienen interfaces gráficas y de terminal. La decisión depende de dónde quieras ejecutar la tarea y revisar sus cambios.

<a href="#comparativa" class="text-neon-cyan hover:text-neon-purple transition-colors">Comparar funciones</a> · <a href="#cuando-usar" class="text-neon-cyan hover:text-neon-purple transition-colors">Probar el mismo fallo</a>`,
    ctaText: 'Compara dos soluciones en CodeAgentSwarm. Asigna una copia de trabajo a cada agente y revisa qué archivos modificó.',
    ctaAgent: 'opencode',
    highlightedWords: ['OpenCode', 'Cursor'],
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-30',
    alternateSlug: 'opencode-vs-cursor',
    relatedSlug: 'enjambre-de-agentes-cli-ia',
  },
  sections: [
    {
      id: 'panorama-general',
      title: 'Qué cambió en Cursor',
      content: [
        {
          type: 'paragraph',
          text: 'El 30 de noviembre de 2026, <a href="https://grok.com/news/cursor-is-now-grok-build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Cursor pasó a ser la aplicación de escritorio Grok Build</a>. También cambió la herramienta de terminal. Una instalación nueva de Grok Build y una integración que ya usa <code>cursor-agent</code> pueden necesitar comandos distintos. Comprueba <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">qué ejecutable requiere tu proyecto</a>.',
        },
        {
          type: 'paragraph',
          text: 'Para comparar las herramientas conviene separar tres tareas. Puedes escribir código en el editor, delegar un cambio en el terminal y revisar el resultado en otra vista.',
        },
      ],
    },
    {
      id: 'comparativa',
      title: 'OpenCode 2 frente a Cursor y Grok Build',
      content: [
        {
          type: 'table',
          headers: ['Decisión', 'OpenCode 2', 'Cursor / Grok Build'],
          rows: [
            ['<span id="comparativa-tipo" class="scroll-mt-24">Punto de partida</span>', 'Agente de código abierto con varios clientes', 'El antiguo editor Cursor y su CLI complementaria'],
            ['<span id="comparativa-ejecucion" class="scroll-mt-24">Dónde se ejecuta</span>', 'Terminal, escritorio o web. Comprueba qué servidor gestiona la sesión.', 'Editor de escritorio o terminal de Grok Build. Revisa si alguna herramienta aún usa Cursor Agent.'],
            ['<span id="comparativa-autocompletado" class="scroll-mt-24">Edición en línea</span>', 'Mantén el editor y el autocompletado que ya usas.', 'Prueba una sugerencia en el editor con el archivo abierto.'],
            ['<span id="comparativa-agentico" class="scroll-mt-24">Cambios delegados</span>', 'Asigna una tarea y revisa sus solicitudes de permiso.', 'Abre un agente en la app o CLI y revisa los cambios.'],
            ['<span id="comparativa-scripting" class="scroll-mt-24">Scripts de terminal</span>', '<code>opencode run --help</code>', 'Comprueba <code>grok --help</code> y el ejecutable de cada script.'],
            ['<span id="comparativa-modelos" class="scroll-mt-24">Modelos</span>', 'Elige un proveedor y un modelo configurados.', 'Comprueba qué modelos admite tu cuenta en esa interfaz.'],
            ['<span id="comparativa-open-source" class="scroll-mt-24">Código fuente</span>', '<a href="https://github.com/anomalyco/opencode" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Repositorio de OpenCode</a>', '<a href="https://docs.grok.com/build" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">Documentación de Grok Build</a>'],
            ['<span id="comparativa-mcp" class="scroll-mt-24">Herramientas MCP</span>', 'Comprueba los servidores de la configuración activa.', 'Comprueba las herramientas del editor o la CLI elegida.'],
            ['<span id="comparativa-atadura" class="scroll-mt-24">Cambio de herramienta</span>', 'Guarda las instrucciones y pruebas en el repositorio.', 'Revisa las integraciones que usan <code>cursor-agent</code> antes de cambiar comandos.'],
            ['<span id="comparativa-precios" class="scroll-mt-24">Coste</span>', '<a href="/es/guias/planes-y-precios-de-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">Facturación del proveedor o de OpenCode</a>', 'Revisa la cuenta y el consumo que muestra el modelo elegido.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Consulta los <a href="https://opencode.ai/docs/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">clientes de OpenCode</a> y los <a href="https://docs.grok.com/build/whats-new" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">cambios de la CLI de Grok Build</a> antes de seguir un tutorial antiguo. Los modelos y precios dependen de tu cuenta.',
        },
      ],
    },
    {
      id: 'cuando-usar',
      title: 'Cómo comparar ambos con un fallo en el coste de envío',
      content: [
        {
          type: 'paragraph',
          text: 'Usa el archivo inicial y las pruebas de referencia del <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio de envíos</a>. Prepara dos copias limpias del mismo commit con las pruebas en ambas. Da el mismo requisito a cada herramienta.',
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'Cambia solo shipping.cjs. El envío cuesta 490 céntimos si el pedido es inferior a 5000 céntimos y es gratis desde 5000 inclusive. Mantén intactas las pruebas. Muestra los cambios y los tres resultados.',
        },
        {
          type: 'paragraph',
          text: 'Revisa los archivos antes de ejecutar las pruebas en cada copia de confianza.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `git status --short
git diff -- shipping.cjs
node --test shipping.test.cjs`,
        },
        {
          type: 'table',
          headers: ['Pedido en céntimos', 'Envío esperado en céntimos'],
          rows: [
            ['4999', '490'],
            ['5000', '0'],
            ['5001', '0'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Anota si se tocaron archivos ajenos, cuántas aprobaciones hiciste y cuánto tardaste en verificar el resultado. Mantén el mismo modelo y ajustes cuando sea posible. Estos son los criterios para tu propia prueba. No hemos medido qué herramienta termina antes.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cuando-opencode',
          text: 'Cuándo elegir OpenCode',
        },
        {
          type: 'paragraph',
          text: 'Si ya trabajas desde la consola, mide cuánto tardas en seleccionar el modelo, inspeccionar un comando y repetir la prueba.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cuando-cursor',
          text: 'Cuándo elegir el editor',
        },
        {
          type: 'paragraph',
          text: 'Si sueles escribir la solución, edita la comparación en el archivo y revisa la sugerencia en línea. Cuenta los pasos necesarios para aceptar solo esa línea.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cuando-ambos',
          text: 'Cómo usar ambos en carpetas distintas',
        },
        {
          type: 'paragraph',
          text: 'Mantén el editor en un árbol de trabajo y OpenCode en otro. Ejecuta las pruebas desde la carpeta correcta e integra una de las soluciones revisadas.',
        },
      ],
    },
    {
      id: 'opencode',
      title: 'Qué comprobar en OpenCode',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'opencode-que-es',
          text: 'Identifica la versión activa',
        },
        {
          type: 'paragraph',
          text: 'Ejecuta <code>opencode --version</code> en la consola del proyecto. OpenCode 1 y 2 utilizan formatos de configuración distintos.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-fuertes',
          text: 'Comprueba qué puede ejecutar el agente',
        },
        {
          type: 'paragraph',
          text: 'Compara las <a href="/es/guias/modo-yolo-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">reglas de permisos</a> con las consultas necesarias. Autorizar un comando concreto puede ahorrar aprobaciones repetidas sin dar permiso a todas las solicitudes.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-limites',
          text: 'Revisa dónde se guarda la sesión',
        },
        {
          type: 'paragraph',
          text: 'OpenCode 2 suele conectarse a un servicio en segundo plano. Usa <a href="/es/guias/historial-conversaciones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">la lista de sesiones de OpenCode</a> para encontrar el chat tras cerrar una ventana.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'opencode-ideal',
          text: 'Cuándo dividir el trabajo',
        },
        {
          type: 'paragraph',
          text: 'Para una consulta concreta basta una sesión. Si la investigación requiere una segunda opinión, considera un <a href="/es/guias/enjambre-de-agentes-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">subagente de OpenCode</a>.',
        },
      ],
    },
    {
      id: 'cursor',
      title: 'Qué comprobar en Cursor y Grok Build',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'cursor-que-es',
          text: 'Identifica el editor y el comando',
        },
        {
          type: 'paragraph',
          text: 'El acceso del editor y un script de terminal pueden iniciar programas distintos. Para la CLI unificada, comprueba <code>grok --version</code>. Para una instalación previa de Cursor Agent, comprueba <code>cursor-agent --version</code>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-fuertes',
          text: 'Revisa un cambio pequeño en contexto',
        },
        {
          type: 'paragraph',
          text: 'Abre el archivo junto a la prueba que falla. Comprueba si puedes pasar fácilmente de la línea modificada a la propuesta y a los resultados.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-limites',
          text: 'Revisa las integraciones existentes',
        },
        {
          type: 'paragraph',
          text: 'Iniciar sesión en Grok Build no comprueba por sí solo la <a href="/es/guias/cursor-agent-cli-acp-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">integración ACP de Cursor Agent</a>. Revisa qué programa se ejecuta antes de cambiar un comando.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'cursor-ideal',
          text: 'Vuelve al hilo correspondiente',
        },
        {
          type: 'paragraph',
          text: 'Usa la <a href="/es/guias/historial-conversaciones-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">búsqueda de sesiones de Grok Build</a> para un chat de la CLI unificada. Si el hilo es de Cursor Agent, comprueba la <a href="/es/guias/historial-conversaciones-cursor-cli" class="text-neon-cyan hover:text-neon-purple transition-colors">compatibilidad de la sesión</a>.',
        },
      ],
    },
    {
      id: 'saltarse-la-eleccion-codeagentswarm',
      title: 'Cómo supervisar dos sesiones en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Asigna tareas distintas en dos copias de trabajo. En la vista de lista, revisa qué agente necesita atención y comprueba los cambios de cada proyecto. Para consultar el historial de OpenCode 2 en CodeAgentSwarm 2.6.0, usa <code>opencode session list</code> en su terminal.',
        },
        {
          type: 'image',
          alt: 'Vista de lista de CodeAgentSwarm con los proyectos y las tareas activas',
          src: '/images/guides/workspace-list.webp',
          caption: 'Tareas de ejemplo. Comprueba la rama en cada carpeta antes de aceptar cambios.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo usar OpenCode con mi editor actual?',
      answer: 'Sí. Ejecuta OpenCode en un terminal del proyecto. Si otro agente va a editar el mismo archivo, dale una copia de trabajo independiente.',
    },
    {
      question: '¿Se sigue llamando Cursor el editor de escritorio?',
      answer: 'La aplicación de escritorio pasó a llamarse Grok Build en noviembre de 2026. Algunas integraciones antiguas siguen utilizando el ejecutable cursor-agent. Revisa cada una por separado.',
    },
    {
      question: '¿Funcionan igual al elegir el mismo modelo?',
      answer: 'No. Pueden variar el contexto, los archivos, las herramientas y los permisos. Usa la misma prueba y revisa los cambios reales.',
    },
  ],
}

export default guide
