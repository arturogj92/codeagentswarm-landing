import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'enjambre-de-agentes-codex',
    locale: 'es',
    title: 'Enjambre de agentes Codex con subagentes o sesiones independientes',
    metaTitle: 'Enjambre de agentes Codex con subagentes o sesiones',
    metaDescription: 'Reparte una revisión entre dos subagentes de Codex. Aísla las ediciones en Git y comprueba el resultado de integrar ambas ramas con tres pruebas.',
    intro: 'Usa subagentes de Codex si quieres reunir varias revisiones en una respuesta. Si dos agentes van a editar el código, da a cada sesión su propio worktree y decide quién integrará los cambios. Prueba los dos métodos con el mismo error en el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo ejecutable con Git y Node</a>.',
    ctaText: 'Compara la sesión de pruebas con la de implementación en CodeAgentSwarm. Revisa la carpeta y los cambios antes de aprobar el siguiente paso.',
    ctaAgent: 'codex',
    highlightedWords: ['Enjambre de agentes Codex', 'subagentes'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-29',
    relatedSlug: 'interfaz-grafica-codex',
    alternateSlug: 'codex-agent-swarm',
  },
  sections: [
    {
      id: 'respuesta-corta',
      title: '¿Quién va a reunir los resultados?',
      content: [
        {
          type: 'table',
          headers: ['Objetivo', 'Reparto del trabajo', 'Comprobación'],
          rows: [
            ['Una revisión', 'Un hilo de Codex con dos subagentes', 'Un informe con pruebas de cada hallazgo'],
            ['Dos commits', 'Dos sesiones con sus propios worktrees', 'Probar cada rama y después la integración'],
            ['Revisión cruzada', 'Codex implementa y Claude Code revisa', 'Comprobar el mismo commit en ambas sesiones'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Pide a Codex CLI que utilice subagentes y consulta sus hilos con <code>/subagents</code>. El hilo principal reúne los hallazgos. La <a href="https://learn.chatgpt.com/docs/agent-configuration/subagents" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de subagentes de OpenAI</a> explica dónde está disponible. Si quieres retomar cada conversación por separado, puedes <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">abrir varias sesiones de Codex</a>.',
        },
      ],
    },
    {
      id: 'review-prompt',
      title: 'Una petición de revisión para dos agentes que puedes comprobar',
      content: [
        {
          type: 'paragraph',
          text: 'Empieza en el commit inicial de <code>shipping-lab</code>, antes de integrar la corrección o las pruebas. Configura la revisión en modo de solo lectura. El envío es gratis a partir de 5000 céntimos, incluidos.',
        },
        {
          type: 'code',
          language: 'text',
          code: `Usa dos subagentes en paralelo. No editéis archivos ni ejecutéis comandos.
A. Lee shipping.cjs. Calcula el envío para 4999, 5000 y 5001 céntimos.
B. Deduce los importes esperados solo a partir de la regla.
   Por debajo de 5000 céntimos el envío cuesta 490. Desde 5000 es gratis.
Espera ambos informes. Devuelve solo las discrepancias y la prueba
mínima que reproduciría cada una. Distingue predicciones de ejecuciones.`,
        },
        {
          type: 'paragraph',
          text: 'Solo debería aparecer una discrepancia. Para <code>5000</code> la implementación original aún cobra <code>490</code> y la regla exige <code>0</code>. Si el informe habla de todos los pedidos superiores al umbral, pide que identifique la comparación exacta del código.',
        },
      ],
    },
    {
      id: 'metodo-ventanas-terminal',
      title: 'Asigna un worktree a cada agente que vaya a editar',
      content: [
        {
          type: 'paragraph',
          text: 'Sigue el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo ejecutable con Git y Node</a> hasta crear los dos worktrees. Después ejecuta un comando en cada terminal desde la carpeta original <code>shipping-lab</code>. Las dos carpetas ya existen.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../shipping-fix',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'codex -C ../shipping-tests',
        },
        {
          type: 'heading',
          level: 3,
          id: 'ventanas-terminal-ventajas',
          text: 'Separa la prueba de la corrección',
        },
        {
          type: 'list',
          items: [
            'Limita la primera sesión a <code>shipping.cjs</code>. Pide un cambio de una línea que conserve la tarifa por debajo del umbral.',
            'Asigna a la segunda solo <code>shipping.test.cjs</code>. Pídele que ejecute las tres pruebas sobre el código original y muestre la aserción que falla.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'ventanas-terminal-desventajas',
          text: 'Comprueba qué ha cambiado cada agente',
        },
        {
          type: 'code',
          language: 'shell',
          code: `git -C ../shipping-fix status --short
git -C ../shipping-tests status --short`,
        },
        {
          type: 'paragraph',
          text: 'Antes de confirmar los cambios deberías ver la implementación en una carpeta y la prueba nueva en la otra. Si ambas sesiones tocaron la implementación, para y revisa los dos diffs. Los worktrees separan las ediciones y aún puede haber conflictos al fusionar.',
        },
      ],
    },
    {
      id: 'metodo-tmux',
      title: 'Verifica las dos sesiones antes de fusionar',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'tmux-ventajas',
          text: 'Comprueba las carpetas en tmux',
        },
        {
          type: 'paragraph',
          text: 'Si usas tmux, ejecuta esto desde una consola de la misma ventana de tmux. Comprueba que cada panel apunte a una carpeta distinta.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'tmux list-panes -F \'#{pane_index} #{pane_current_path}\'',
        },
        {
          type: 'heading',
          level: 3,
          id: 'tmux-desventajas',
          text: 'Verifica el resultado de la integración',
        },
        {
          type: 'paragraph',
          text: 'En la rama de la corrección todavía falta el archivo de pruebas. Sigue los <a href="/es/guias/enjambre-de-agentes-cli-ia#verify-both-branches" class="text-neon-cyan hover:text-neon-purple transition-colors">pasos de integración</a> para confirmar y fusionar primero las pruebas. Ejecuta este comando en <code>shipping-lab</code> después de cada fusión.',
        },
        {
          type: 'code',
          language: 'shell',
          code: 'node --test shipping.test.cjs',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Al integrar las pruebas pasan dos y falla la de 5000. Tras integrar la corrección pasan las tres. Si las tres pasan antes de la corrección, comprueba en qué commit se ejecutaron.',
        },
      ],
    },
    {
      id: 'metodo-codeagentswarm',
      title: 'Revisa la entrega en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'Abre cada worktree como proyecto. Usa Codex en ambos o encarga la revisión a Claude Code. La <a href="/es/guias/interfaz-grafica-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de la interfaz de Codex</a> explica cómo comparar un commit concreto.',
        },
        {
          type: 'image',
          alt: 'CodeAgentSwarm en modo lista con agentes, estados, actividad y accesos a proyectos',
          src: '/images/guides/workspace-list.webp',
          caption: 'Vista de lista de CodeAgentSwarm: cada sesión muestra su agente, estado y actividad. Tareas de ejemplo.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'seis-terminales',
          text: 'Sigue el trabajo por responsabilidad',
        },
        {
          type: 'list',
          items: [
            '<span id="titulos-dinamicos" class="scroll-mt-24">Pon un nombre a cada tarea.</span> «Regla de envío» y «Pruebas del umbral» se distinguen mejor que dos nombres de proyecto idénticos.',
            '<span id="notificaciones-escritorio" class="scroll-mt-24">Abre la sesión que pide ayuda.</span> Si el autor de las pruebas pide modificar la implementación, comprueba por qué.',
            '<span id="historial-conversaciones" class="scroll-mt-24">Recupera el requisito inicial.</span> Busca «5000» en el historial y comprueba si el umbral estaba incluido.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'tablero-tareas',
          text: 'Reserva una tarea para integrar',
        },
        {
          type: 'paragraph',
          text: 'Encarga a una persona o a un <a href="/es/guias/coordinador-agentes-ia" class="text-neon-cyan hover:text-neon-purple transition-colors">coordinador</a> que compruebe ambos commits. Deja la tarea de revisión a la espera de los dos resultados.',
        },
        {
          type: 'paragraph',
          text: '<span id="turbo-mode" class="scroll-mt-24">Comprueba los permisos antes de empezar.</span> Mantén las aprobaciones para cambios fuera del alcance previsto. Comprueba <a href="/es/guias/modo-yolo-codex#auto-review" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo funciona la revisión automática de Codex</a> antes de cambiar el modo de permisos.',
        },
        {
          type: 'paragraph',
          text: '<span id="diffs-archivos" class="scroll-mt-24">Revisa el diff final.</span> Comprueba que nadie haya añadido una segunda regla de tarifas o eliminado una aserción para que pasen las pruebas.',
        },
      ],
    },
    {
      id: 'comparativa',
      title: '¿Cuándo compensa usar un segundo agente?',
      content: [
        {
          type: 'table',
          headers: ['Decisión', 'Qué comprobar'],
          rows: [
            ['<span id="comparar-coste" class="scroll-mt-24">Consumo</span>', 'Dos agentes del mismo plan pueden compartir cuota. Consulta el <a href="/es/guias/planes-y-precios-de-codex#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">presupuesto semanal</a> antes de una tarea larga.'],
            ['<span id="comparar-configuracion" class="scroll-mt-24">Preparación</span>', 'Para un cambio pequeño basta un hilo. Separa la revisión cuando tenga una pregunta propia.'],
            ['<span id="comparar-notificaciones" class="scroll-mt-24">Avisos</span>', 'Codex incluye <a href="https://learn.chatgpt.com/docs/config-file/config-advanced" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">avisos de terminal</a>. Comprueba de qué sesión procede cada aviso.'],
            ['<span id="comparar-historial" class="scroll-mt-24">Historial</span>', 'Usa <code>codex resume</code> para recuperar un hilo guardado. Conserva el identificador del commit con el informe.'],
            ['<span id="comparar-supervision" class="scroll-mt-24">Revisión</span>', 'Si ambos necesitan editar la misma función, asigna un único responsable.'],
            ['<span id="comparar-aprendizaje" class="scroll-mt-24">Tiempo</span>', 'Mide el tiempo hasta verificar el resultado, incluida la preparación y la integración.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Codex CLI admite subagentes?',
      answer: 'Sí. Pide a una sesión interactiva que delegue preguntas independientes. Consúltalas con /subagents. El hilo principal reúne los resultados.',
    },
    {
      question: '¿Cada subagente de Codex recibe su propia copia del repositorio?',
      answer: 'Un hilo nuevo puede compartir archivos con otros. Comprueba la carpeta de trabajo. Para mantener los cambios separados, usa worktrees de Git y revisa el diff conjunto.',
    },
    {
      question: '¿Puedo combinar Codex y Claude Code en un enjambre?',
      answer: 'Sí. Ábrelos en sesiones independientes con sus respectivas cuentas. Asigna la implementación a uno y pasa al otro el identificador exacto del commit que debe revisar.',
    },
    {
      question: '¿Cómo sé si ha compensado usar dos agentes?',
      answer: 'Compara la misma tarea con las mismas pruebas de aceptación. Incluye el tiempo de revisar ambos resultados y resolver conflictos, además del consumo total.',
    },
  ],
}

export default guide
