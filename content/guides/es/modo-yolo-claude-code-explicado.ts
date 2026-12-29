import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'modo-yolo-claude-code-explicado',
    locale: 'es',
    title: 'Modo YOLO de Claude Code y diferencias con Auto y Turbo',
    metaTitle: 'Modo YOLO de Claude Code frente a Auto y Turbo',
    metaDescription: 'Qué hace --dangerously-skip-permissions, qué bloqueos mantiene Claude Code y cómo revisar las reglas de Git en CodeAgentSwarm antes de aplicarlas.',
    intro: 'El modo YOLO de Claude Code es el nombre informal de <code>--dangerously-skip-permissions</code>. Omite la mayoría de las confirmaciones. El modo Auto sí evalúa las acciones antes de ejecutarlas. En una terminal de CodeAgentSwarm, Turbo inicia Claude con esa opción de omisión. Si quieres aprobar una operación en persona, comprueba el modo y las reglas aplicables.',
    ctaText: 'Revisa en CodeAgentSwarm las reglas de Claude Code y comprueba a qué proyectos afecta cada cambio.',
    ctaAgent: 'claude-code',
    highlightedWords: ['Modo YOLO', 'Claude Code'],
    publishedAt: '2026-04-15',
    updatedAt: '2026-12-29',
    alternateSlug: 'claude-code-yolo-mode-explained',
    relatedSlug: 'panel-de-control-claude-code',
  },
  sections: [
    {
      id: 'que-es-modo-yolo',
      title: 'Compara Manual, Auto, YOLO y Turbo',
      content: [
        {
          type: 'table',
          headers: ['Opción', 'Quién revisa cada acción', 'Qué comprobar'],
          rows: [
            ['Manual', 'Tú revisas las acciones que requieren aprobación.', 'Algunas herramientas ya tienen permiso.'],
            ['Auto', 'Un clasificador evalúa las solicitudes que requieren revisión.', 'Un clasificador se puede equivocar.'],
            ['YOLO', 'La mayoría de las acciones siguen sin revisión manual.', 'Las reglas de denegación aplicables siguen vigentes.'],
            ['Turbo', 'En una terminal de Claude, la aplicación solicita omitir aprobaciones.', 'Cada proveedor tiene su propio comportamiento.'],
          ],
        },
        {
          type: 'paragraph',
          text: 'El modo inicial depende del cliente, la versión, la configuración y las políticas de administración. La <a href="https://code.claude.com/docs/en/permission-modes" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de modos de permisos de Anthropic</a> explica qué ajuste prevalece. Comprueba el indicador de la sesión antes de enviar una tarea.',
        },
      ],
    },
    {
      id: 'que-hace-el-flag',
      title: '¿Qué hace --dangerously-skip-permissions?',
      content: [
        {
          type: 'paragraph',
          text: 'La opción selecciona <code>bypassPermissions</code>. Los cambios de archivos, los comandos y las herramientas conectadas pueden ejecutarse sin la confirmación esperada. Las reglas explícitas de denegación siguen bloqueando las llamadas correspondientes. Anthropic también documenta acciones con tratamiento especial. Consulta las <a href="https://code.claude.com/docs/en/permissions" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">reglas de permisos de Claude Code</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'como-ejecutarlo',
          text: 'Comprueba la versión y los modos disponibles',
        },
        {
          type: 'code',
          language: 'shell',
          code: `claude --version
claude --help`,
        },
        {
          type: 'paragraph',
          text: 'En Windows, la ayuda de Claude Code 2.1.354 incluye la opción de omitir permisos y <code>--permission-mode</code>. Estos comandos de consulta no inician un agente. La <a href="https://code.claude.com/docs/en/cli-reference" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">referencia de la CLI</a> detalla los modos de cada sesión.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'alternativa-auto-mode',
          text: 'Cuándo se inicia en modo Auto',
        },
        {
          type: 'paragraph',
          text: 'Desde la versión 2.1.283, las sesiones interactivas de terminal y VS Code parten de Auto cuando está disponible. Las políticas y la configuración explícita pueden cambiarlo. Comprueba por separado las ejecuciones sin supervisión.',
        },
      ],
    },
    {
      id: 'riesgos-reales',
      title: '¿Qué puede cambiar fuera del repositorio?',
      content: [
        {
          type: 'paragraph',
          text: 'Un worktree de Git separa archivos. Si tiene acceso, el proceso aún puede llegar a una base de datos, otra carpeta o un servicio conectado. Revertir un commit no recupera un registro remoto ni retira un mensaje enviado.',
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Anthropic recomienda limitar la omisión de permisos a entornos aislados, como contenedores desechables o máquinas virtuales. Revisa las carpetas montadas, las credenciales y la red. Mantén fuera los secretos y los sistemas de producción.',
        },
      ],
    },
    {
      id: 'activar-de-forma-segura',
      title: 'Elige la revisión que necesitas',
      content: [
        {
          type: 'heading',
          level: 3,
          id: 'metodo-flag-directo',
          text: 'Aprobación manual para un cambio delicado',
        },
        {
          type: 'paragraph',
          text: 'Si necesitas revisar un comando, usa Manual. Consulta <code>/permissions</code> por si alguna regla ya permite esa acción. Para tareas de consulta, utiliza una cuenta que solo pueda leer.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'metodo-auto-mode',
          text: 'Modo Auto para trabajo habitual',
        },
        {
          type: 'paragraph',
          text: 'Elige Auto si quieres una revisión automática de las solicitudes habituales. Empieza por un cambio local pequeño y examina el diff antes de ampliar la tarea.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'metodo-turbo-mode',
          text: 'Modo Turbo en una terminal de Claude Code',
        },
        {
          type: 'paragraph',
          text: 'El interruptor Turbo cambia cómo se inicia la CLI. Una regla Ask no garantiza revisión humana en este modo. Si necesitas aprobar en persona, deja Turbo desactivado y comprueba el modo de la nueva sesión. Si cambias de proveedor, consulta <a href="/es/guias/modo-yolo-codex" class="text-neon-cyan hover:text-neon-purple transition-colors">cómo gestiona Codex las aprobaciones y el aislamiento</a>.',
        },
      ],
    },
    {
      id: 'configurar-turbo-mode',
      title: 'Revisa las reglas de Git en CodeAgentSwarm',
      content: [
        {
          type: 'paragraph',
          text: 'En CodeAgentSwarm 2.6.0 abre Settings → Permissions. Las reglas de este panel afectan a tus proyectos de Claude Code en este equipo. Codex y los demás proveedores mantienen su configuración.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'presets-seguridad',
          text: 'Consulta la plantilla sin guardarla',
        },
        {
          type: 'paragraph',
          text: 'En Quick presets, selecciona «Block selected Git commands». La vista previa muestra cinco patrones. Puedes cancelar en este punto sin modificar nada.',
        },
        {
          type: 'table',
          headers: ['Familia de comandos', 'Qué incluye la plantilla'],
          rows: [
            ['<code>git branch</code>', 'También abarca consultas de ramas realizadas por el agente.'],
            ['<code>git push</code>', 'Un patrón para push y otro específico para push forzado.'],
            ['<code>git merge</code>, <code>git rebase</code>', 'Un patrón por operación.'],
          ],
        },
        {
          type: 'heading',
          level: 3,
          id: 'permisos-herramientas',
          text: 'Comprueba las reglas una a una',
        },
        {
          type: 'paragraph',
          text: 'La plantilla se aplica a los patrones que coinciden. Al añadirlos al borrador siguen sin guardarse. Lee los cambios en el cuadro de revisión antes de elegir «Apply changes». Para restringir la publicación de código, usa también credenciales de solo lectura o controles del repositorio.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'permisos-mcp',
          text: 'Revisa por separado las herramientas conectadas',
        },
        {
          type: 'paragraph',
          text: 'En Settings → MCP, comprueba la cuenta y las herramientas de cada servidor. Una regla de comandos de Git no cubre una escritura hecha a través de otra API. Consulta los ejemplos de la <a href="/es/guias/mejores-servidores-mcp-claude-code" class="text-neon-cyan hover:text-neon-purple transition-colors">guía de MCP</a>.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'configuracion-recomendada',
          text: 'Empieza por una revisión de solo lectura',
        },
        {
          type: 'code',
          language: 'text',
          code: 'Lee el parche que te he pasado. Enumera las rutas que cambian y las pruebas que faltan. No edites archivos, llames a herramientas conectadas ni ejecutes comandos.',
        },
        {
          type: 'paragraph',
          text: 'La petición describe la tarea. Limita el acceso también con la cuenta y las herramientas que pongas a su disposición.',
        },
        {
          type: 'heading',
          level: 3,
          id: 'trabajar-en-paralelo',
          text: 'Comprueba cada sesión antes de trabajar en paralelo',
        },
        {
          type: 'paragraph',
          text: 'Asigna las ediciones a una sesión y pasa el parche a una segunda para su revisión. Comprueba el modo y la carpeta de ambas. El <a href="/es/guias/enjambre-de-agentes-cli-ia#shipping-lab" class="text-neon-cyan hover:text-neon-purple transition-colors">ejercicio con dos agentes</a> incluye un ejemplo local que puedes probar sin cuenta de proveedor.',
        },
      ],
    },
    {
      id: 'buenas-practicas',
      title: 'Qué comprobar antes de aceptar un cambio',
      content: [
        {
          type: 'list',
          items: [
            'Compara los archivos indicados con el <a href="/es/guias/ver-cambios-claude-code-tiempo-real" class="text-neon-cyan hover:text-neon-purple transition-colors">diff del proyecto</a> y revisa los archivos sin seguimiento.',
            'Abre cada <a href="/es/guias/notificaciones-codeagentswarm" class="text-neon-cyan hover:text-neon-purple transition-colors">solicitud pendiente</a> en la sesión que la envió y lee el comando.',
            'Confirma que las pruebas corresponden al commit revisado. Comprueba aparte los servicios conectados si se utilizaron.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Qué es el modo YOLO de Claude Code?',
      answer: 'Es el nombre informal de bypassPermissions, que se suele seleccionar con --dangerously-skip-permissions. La mayoría de las acciones se ejecutan sin confirmación. Siguen vigentes las reglas de denegación aplicables y algunas protecciones específicas.',
    },
    {
      question: '¿El modo Auto equivale a omitir los permisos?',
      answer: 'No. Auto usa un clasificador para evaluar las solicitudes. El modo de omisión salta la mayoría de los avisos. Si debe aprobar el cambio una persona, revisa el modo Manual y las reglas activas.',
    },
    {
      question: '¿El modo Turbo de CodeAgentSwarm comprueba si cada comando es seguro?',
      answer: 'No. En una terminal de Claude, Turbo pide a la CLI que omita las confirmaciones. Si necesitas revisar las acciones, conserva las aprobaciones normales.',
    },
    {
      question: '¿Por qué puede estar bloqueada incluso la lista de ramas de Git?',
      answer: 'La plantilla Block selected Git commands contiene un patrón amplio para git branch. Comprueba las reglas concretas en Settings → Permissions y en la sesión activa de Claude.',
    },
    {
      question: '¿Un worktree de Git protege mis bases de datos y cuentas?',
      answer: 'No. El worktree separa archivos. Las credenciales, la red, las bases de datos y las carpetas montadas pueden seguir siendo compartidas.',
    },
  ],
}

export default guide
