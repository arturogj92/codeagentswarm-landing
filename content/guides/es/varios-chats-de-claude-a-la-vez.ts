import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'varios-chats-de-claude-a-la-vez',
    locale: 'es',
    title: '¿Se pueden tener varios chats de Claude a la vez?',
    metaTitle: 'Cómo usar varios chats de Claude a la vez en web y terminal',
    metaDescription: 'Abre dos conversaciones en Claude, revisa qué memoria comparten y aprende a separar los archivos de dos sesiones de Claude Code con Git worktrees.',
    intro: `Sí. En claude.ai, abre otra pestaña e inicia un chat nuevo. Si solo duplicas la pestaña, verás la misma conversación. En Claude Code, abre otra sesión en un segundo terminal. Si ambas van a editar el repositorio, dale a cada una su propia carpeta de trabajo.

<a href="#web-app" class="text-neon-cyan hover:text-neon-purple transition-colors">Dos chats en la web</a> · <a href="#developer" class="text-neon-cyan hover:text-neon-purple transition-colors">Dos sesiones para programar</a>`,
    ctaText: 'Comprueba qué sesión de Claude Code necesita respuesta y revisa los cambios de cada proyecto en CodeAgentSwarm.',
    ctaAgent: 'claude-code',
    highlightedWords: ['varios chats de Claude', 'a la vez'],
    publishedAt: '2026-06-07',
    updatedAt: '2026-12-30',
    alternateSlug: 'run-multiple-claude-chats',
    relatedSlug: 'ejecutar-multiples-sesiones-claude-code',
  },
  sections: [
    {
      id: 'short-answer',
      title: 'Qué comparten dos conversaciones de Claude',
      content: [
        {
          type: 'table',
          headers: ['Dónde trabajas', 'Independiente', 'Pueden compartir'],
          rows: [
            ['Dos chats en la web', 'El hilo de mensajes', 'Archivos, instrucciones del proyecto y datos de la memoria según la configuración'],
            ['Dos terminales en la misma carpeta', 'Cada sesión de Claude Code', 'Archivos, rama de Git y servicios en ejecución'],
            ['Dos worktrees de Git', 'Carpetas de trabajo y ramas activas', 'Límites de la cuenta, puertos y servicios externos'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Abrir otra pestaña no aumenta el cupo de tu cuenta. Si las dos tareas consumen el mismo plan, comprueba el uso antes de empezar un trabajo largo. Prueba la <a href="/es/guias/limite-semanal-claude-code-presupuesto-diario#quota-calculator" class="text-neon-cyan hover:text-neon-purple transition-colors">calculadora de presupuesto semanal</a> con el porcentaje que te queda.',
        },
      ],
    },
    {
      id: 'web-app',
      title: 'Cómo abrir dos chats en claude.ai',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'separate-tabs',
          text: 'Inicia un chat nuevo en la segunda pestaña',
        },
        {
          type: 'list',
          items: [
            'Mantén abierto el primer chat. Pídele que redacte una nota de versión a partir de una lista de cambios.',
            'Abre <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">claude.ai</a> en otra pestaña y selecciona Nuevo chat. Pásale la misma lista y pídele las pruebas que conviene hacer.',
            'Después de enviar el primer mensaje en cada pestaña, compara las direcciones de las conversaciones. Deben ser distintas.',
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'projects',
          text: 'Comprueba la memoria y los archivos del proyecto',
        },
        {
          type: 'paragraph',
          text: 'Si repites este trabajo, añade la lista de comprobaciones al <a href="https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">conocimiento del proyecto</a>. Así, cada chat del proyecto podrá consultar el mismo documento. Incluye los requisitos que deban cumplir ambas tareas.',
        },
        {
          type: 'paragraph',
          text: 'Claude puede utilizar información de otros chats mediante la <a href="https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">búsqueda y la memoria</a>. Revisa las opciones de tu cuenta u organización. Para pedir una revisión independiente, comprueba Memoria en el menú + antes de enviar el primer mensaje y revisa los archivos e instrucciones del proyecto.',
        },
      ],
    },
    {
      id: 'developer',
      title: 'Cómo usar dos sesiones de Claude Code sin sobrescribir archivos',
      content: [
        {
          type: 'paragraph',
          text: 'En un repositorio Git de confianza, comprueba que <code>claude --help</code> incluye <code>--worktree</code>. Si es tu primera sesión en ese repositorio, ejecuta antes <code>claude</code> para revisar la solicitud de confianza. Abre ambos terminales en el repositorio original.',
        },
        {
          type: 'paragraph',
          text: 'En el primer terminal, abre una sesión para escribir una prueba que reproduzca el fallo. Elige un nombre de worktree nuevo.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'claude --worktree shipping-tests',
        },
        {
          type: 'paragraph',
          text: 'En el segundo terminal, abre otra sesión para corregir el cálculo del envío.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'claude --worktree shipping-fix',
        },
        {
          type: 'paragraph',
          text: 'Desde una consola en el repositorio original, comprueba que aparecen dos carpetas y ramas diferentes.',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'git worktree list',
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si ambos agentes siguen indicando la misma carpeta, pausa las ediciones. Aunque las carpetas sean distintas, dos servidores de desarrollo pueden competir por el mismo puerto. Asigna un puerto a cada uno y prepara las dependencias en ambas copias.',
        },
        {
          type: 'paragraph',
          text: 'Cada carpeta contiene sus propios archivos. La solución no verá la nueva prueba de la otra sesión hasta que integres ambos cambios. Sigue el <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejemplo de los envíos</a> para comprobar el coste con 4999, 5000 y 5001 céntimos. Consulta la <a href="https://code.claude.com/docs/en/worktrees" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">documentación de worktrees de Claude Code</a> antes de eliminar una carpeta.',
        },
        {
          type: 'paragraph',
          text: 'Para repetir el ejercicio con otro agente, usa los comandos de <a href="/es/guias/ejecutar-multiples-sesiones-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones paralelas de Codex</a> o de <a href="/es/guias/ejecutar-multiples-sesiones-opencode" class="text-neon-cyan hover:text-neon-purple transition-colors">sesiones separadas de OpenCode</a>. Comprueba qué carpeta abrió cada proceso antes de pedirle cambios.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'codeagentswarm',
          text: 'Cómo distinguir las dos sesiones en CodeAgentSwarm',
        },
        {
          type: 'paragraph',
          text: 'En la vista de lista, localiza la tarea que necesita respuesta. Antes de aprobar un cambio, comprueba la carpeta y las diferencias. La sesión de pruebas debe tocar <code>shipping.test.cjs</code> y la de la solución, <code>shipping.cjs</code>.',
        },
        {
          type: 'image',
          alt: 'Vista de lista de CodeAgentSwarm con los proyectos, las tareas y sus estados',
          src: '/images/guides/workspace-list.webp',
          caption: 'Tareas de ejemplo. Comprueba el proyecto y la actividad antes de responder.',
        },
        {
          type: 'paragraph',
          text: 'Si cerraste una sesión, busca un archivo reconocible en el historial local disponible. <a href="/es/guias/historial-claude-code#session-finder" class="text-neon-cyan hover:text-neon-purple transition-colors">Intenta localizar la prueba de envío</a> en un ejemplo donde Codex escribió la prueba y Claude Code corrigió el fallo. Consulta otras formas de <a href="/es/guias/ejecutar-multiples-sesiones-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">gestionar varias sesiones de Claude Code</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Al duplicar la pestaña se crea un chat nuevo?',
      answer: 'No. Normalmente se abre la misma conversación. Inicia un chat nuevo en la otra pestaña y compara las dos direcciones después de enviar un mensaje.',
    },
    {
      question: '¿Puede recordar Claude información de otro chat?',
      answer: 'Sí, según tus ajustes. Revisa las opciones de memoria y búsqueda de tu cuenta. Los archivos del proyecto también están disponibles para los chats de ese proyecto.',
    },
    {
      question: '¿Pueden usar el mismo repositorio dos sesiones de Claude Code?',
      answer: 'Sí. Si ambas pueden editar archivos, utiliza un worktree de Git distinto para cada una. Comprueba las rutas con git worktree list y ejecuta las pruebas tras integrar los cambios.',
    },
    {
      question: '¿Al abrir otra sesión aumenta el límite de uso?',
      answer: 'No. Comprueba qué cuenta y método de facturación utiliza cada sesión. Dos sesiones del mismo plan pueden consumir el mismo cupo.',
    },
  ],
}

export default guide
