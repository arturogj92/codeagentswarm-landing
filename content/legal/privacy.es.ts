import type { LegalDoc } from './types'

const privacyEs: LegalDoc = {
  slug: 'privacy',
  locale: 'es',
  title: 'Política de Privacidad',
  metaTitle: 'Política de Privacidad | CodeAgentSwarm',
  metaDescription:
    'Cómo trata CodeAgentSwarm tus datos: qué recogemos, qué no recogemos nunca, quién los procesa, cuánto los conservamos y cómo ejercer tus derechos RGPD.',
  lastUpdated: '2026-12-22',
  intro:
    'Esta Política de Privacidad explica qué datos personales recoge CodeAgentSwarm cuando usas la aplicación de escritorio, la app móvil de CodeAgentSwarm para iOS y Android y este sitio web, por qué los recogemos, con quién los compartimos y qué derechos tienes sobre ellos. La hemos redactado para que coincida exactamente con lo que hace nuestro software. Si algo no queda claro, escríbenos a hello@codeagentswarm.com.',
  sections: [
    {
      id: 'controller',
      title: 'Quién es responsable de tus datos',
      blocks: [
        {
          type: 'paragraph',
          text: 'El responsable del tratamiento es Arturo García, persona física con domicilio en Ciudad Real, España (el "Proveedor", "nosotros"). Puedes contactarnos sobre cualquier cuestión relacionada con tus datos en hello@codeagentswarm.com.',
        },
        {
          type: 'paragraph',
          text: 'Tratamos los datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).',
        },
      ],
    },
    {
      id: 'summary',
      title: 'La versión corta',
      blocks: [
        {
          type: 'callout',
          variant: 'tip',
          text: 'CodeAgentSwarm es una aplicación de escritorio que ejecuta herramientas de IA de terceros (Claude Code, OpenAI Codex, Antigravity CLI y similares) en terminales dentro de tu propio ordenador. El código, los archivos, las instrucciones y las respuestas de IA que ocurren en esas terminales viajan directamente desde la CLI de tu máquina al proveedor de IA que elijas, usando tu propia cuenta o clave de API. Nosotros no estamos en medio de esa comunicación y no recibimos ni almacenamos ese contenido.',
        },
        {
          type: 'paragraph',
          text: 'Lo que sí recogemos se limita a: información de uso y de errores que nos ayuda a mantener la app funcionando; los datos de cuenta que nos das si decides iniciar sesión; los mensajes que envías al asistente de ayuda dentro de la app o a nuestros formularios de soporte, feedback y encuestas; y el estado de facturación si algún día contratas un plan de pago. Cada uno se detalla más abajo.',
        },
      ],
    },
    {
      id: 'not-collected',
      title: 'Qué NO recogemos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para que quede explícito, no recibimos, almacenamos ni tenemos acceso a:',
        },
        {
          type: 'list',
          items: [
            'El contenido de tus terminales, tu código fuente, tus archivos ni los datos de tus proyectos.',
            'Las instrucciones que envías ni las respuestas que recibes de las CLIs de IA que ejecutas (Claude Code, Codex, Antigravity CLI, etc.). Eso se rige por la política de privacidad del proveedor que uses (Anthropic, OpenAI, Google).',
            'Tus claves de API o credenciales de los proveedores de IA. Se quedan en tu máquina.',
            'Cuando la app genera un mensaje de commit de git, ejecuta la CLI de Claude que ya tienes instalada en tu ordenador y le pasa el diff local de git. Eso ocurre en tu máquina; nosotros nunca vemos el diff.',
          ],
        },
      ],
    },
    {
      id: 'collected',
      title: 'Qué recogemos y por qué',
      blocks: [
        {
          type: 'heading',
          text: 'a) Analítica de uso (app de escritorio)',
          id: 'collected-analytics',
        },
        {
          type: 'paragraph',
          text: 'La analítica opcional de uso de la app de escritorio está desactivada hasta que eliges compartirla, cuando la app te lo pregunta una vez o después en Ajustes > Privacidad. Puedes retirar el consentimiento allí en cualquier momento; se detiene la recogida y se descartan los eventos pendientes de envío. Con consentimiento, las versiones de producción envían acciones y resultados de funciones, proveedor y modelo público elegidos (los nombres de modelos personalizados se sustituyen por "custom"), uso de worktrees y nombres de controles de ajustes utilizados, nunca sus valores de texto libre. Los eventos incluyen además versión de la app, sistema operativo, arquitectura del procesador e identificadores aleatorios de sesión e instalación. El identificador de instalación se guarda localmente tras el consentimiento para medir instalaciones que vuelven. Los eventos se envían a nuestro backend; las versiones de desarrollo y las pruebas automatizadas no envían eventos de uso de producción. La analítica no incluye nombres ni rutas de proyectos o archivos, prompts, código, comandos ni salida de terminales, capturas o credenciales. Los eventos son seudónimos: sin iniciar sesión no se asocian a una cuenta; con sesión iniciada pueden vincularse a tu cuenta. Por eso no se describen como totalmente anónimos.',
        },
        {
          type: 'heading',
          text: 'b) Informes de errores y fallos (app de escritorio)',
          id: 'collected-errors',
        },
        {
          type: 'paragraph',
          text: 'En las versiones de producción, cuando la app encuentra un error inesperado envía un informe a nuestro backend para poder corregirlo. Un informe contiene el mensaje de error y la traza técnica (que puede incluir rutas de archivo de tu sistema), la versión de la app, el sistema operativo, la arquitectura y un identificador anónimo y aleatorio de instalación. No incluye el email de tu cuenta. Estos informes los recibe nuestro backend y se reenvían a nuestro proveedor de monitorización de errores, Sentry, para ayudarnos a diagnosticar y corregir problemas.',
        },
        {
          type: 'heading',
          text: 'c) Datos de cuenta (solo si inicias sesión)',
          id: 'collected-account',
        },
        {
          type: 'paragraph',
          text: 'Iniciar sesión es opcional y se realiza mediante proveedores OAuth de terceros (GitHub, Google, Discord o Apple). Cuando inicias sesión recibimos y almacenamos los datos de perfil que comparten esos proveedores: tu dirección de email, nombre, nombre de usuario, URL de avatar, el proveedor y su identificador de usuario, y los tokens OAuth de acceso y de refresco (que sirven para mantener tu sesión). También registramos la fecha de tu último inicio de sesión y, por cada sesión, tu dirección IP e información básica del dispositivo.',
        },
        {
          type: 'paragraph',
          text: 'Mientras tienes la sesión iniciada, la app de escritorio comprueba tu cuenta y tu plan con nuestro backend al arrancar, cuando vuelves a ella y aproximadamente cada 15 minutos mientras está abierta. Por cada día que se usa la app registramos la fecha, la hora de la primera y la última comprobación, cuántas comprobaciones hubo, y la versión de la app y el sistema operativo que la app indica. Esta actividad del servicio nos dice cuántas personas usan la app cada día, semana y mes, mantiene el servicio y el soporte funcionando y nos permite enviarte emails de la cuenta. No incluye lo que haces dentro de la app y no depende de tu elección sobre la analítica de uso.',
        },
        {
          type: 'paragraph',
          text: 'Podemos enviar emails a los usuarios registrados sobre su cuenta, para pedir su opinión y sobre funciones y planes de CodeAgentSwarm. Cada email incluye un enlace para darse de baja, y también puedes pedirnos que paremos escribiendo a hello@codeagentswarm.com.',
        },
        {
          type: 'heading',
          text: 'd) Asistente de ayuda con IA dentro de la app ("Swarmi")',
          id: 'collected-swarmi',
        },
        {
          type: 'paragraph',
          text: 'Swarmi es el asistente de ayuda con IA integrado en la app que responde preguntas sobre cómo usar CodeAgentSwarm. Cuando le preguntas algo, tu pregunta y un breve historial reciente se envían a nuestro backend, que genera una respuesta. Almacenamos el texto de tus preguntas y de las respuestas del asistente para operar la función, vigilar la calidad y prevenir abusos. Para aplicar límites diarios de uso también guardamos una versión cifrada (no reversible) de tu IP y un identificador anónimo. Por favor, no pegues secretos ni datos personales sensibles en el asistente.',
        },
        {
          type: 'heading',
          text: 'e) Soporte, feedback, encuestas y alta en beta',
          id: 'collected-support',
        },
        {
          type: 'paragraph',
          text: 'Si nos contactas o envías un formulario de feedback, una encuesta o un alta en la beta, almacenamos lo que nos mandas: tu dirección de email, el mensaje, título, descripción o respuestas, las capturas que adjuntes y metadatos técnicos como tu IP, versión de la app y plataforma.',
        },
        {
          type: 'heading',
          text: 'f) Facturación (solo si contratas un plan de pago)',
          id: 'collected-billing',
        },
        {
          type: 'paragraph',
          text: 'Si ofrecemos planes de pago y los contratas, los pagos los procesa Stripe. Stripe gestiona los datos de tu tarjeta directamente; nosotros nunca recibimos ni almacenamos el número completo de tu tarjeta. Guardamos tu identificador de cliente de Stripe, el estado de la suscripción, el plan y las fechas asociadas para darte acceso a las funciones que has pagado.',
        },
        {
          type: 'heading',
          text: 'g) Comprobación de actualizaciones',
          id: 'collected-updates',
        },
        {
          type: 'paragraph',
          text: 'Para avisarte de nuevas versiones, la app pregunta periódicamente a nuestro servidor de actualizaciones si existe una actualización, enviando únicamente la versión actual, la plataforma y la arquitectura. No se envía ningún identificador personal ni de dispositivo en estas comprobaciones.',
        },
        {
          type: 'heading',
          text: 'h) App móvil (iOS y Android)',
          id: 'collected-mobile',
        },
        {
          type: 'paragraph',
          text: 'La app móvil de CodeAgentSwarm es un complemento de la app de escritorio. Funciona sin cuenta: la emparejas una vez con un código QR o con un código que muestra CodeAgentSwarm Desktop. Si lo prefieres, puedes iniciar sesión con Google, GitHub, Discord o Apple para conectar los ordenadores de tu cuenta. En ese caso la app recibe el nombre y el correo de tu cuenta para mostrar quién ha iniciado sesión, y guardamos qué dispositivos has permitido. El punto c) describe los datos de cuenta que conservamos. Tus conversaciones, mensajes, adjuntos y la salida de los agentes viajan entre tu teléfono y tu ordenador por nuestro relay con cifrado de extremo a extremo, así que ni nosotros ni el proveedor del relay podemos leerlos, y no los guardamos.',
        },
        {
          type: 'paragraph',
          text: 'Para prestar el servicio guardamos, por cada dispositivo emparejado: un identificador aleatorio del dispositivo, su nombre, su clave pública, un token de acceso cifrado con hash, cuándo se emparejó y cuándo se vio por última vez y, si permites las notificaciones, el token push que usamos para avisarte cuando un agente termina o necesita tu respuesta. La app también envía diagnósticos de conexión (cuánto tardan las reconexiones y los comandos, si funcionaron y las versiones de la app y del escritorio) para mantenerla rápida y fiable. Estos diagnósticos no contienen el contenido de las conversaciones.',
        },
        {
          type: 'paragraph',
          text: 'Si grabas un mensaje de voz, el audio se envía a nuestro backend y a nuestro proveedor de transcripción, Groq, solo para convertirlo en texto. El audio se procesa en memoria y no se guarda; solo conservamos los segundos transcritos por día para aplicar los límites de uso. La cámara se usa solo para escanear el código QR de emparejamiento y el micrófono solo mientras grabas. La app móvil no muestra anuncios ni usa un identificador de publicidad.',
        },
        {
          type: 'paragraph',
          text: 'Para eliminar estos datos, desempareja el teléfono desde CodeAgentSwarm Desktop o escribe a hello@codeagentswarm.com desde el correo de tu cuenta y borraremos tus dispositivos emparejados, los tokens push y los diagnósticos del móvil.',
        },
      ],
    },
    {
      id: 'legal-bases',
      title: 'Bases legales del tratamiento',
      blocks: [
        {
          type: 'paragraph',
          text: 'Conforme al RGPD nos basamos en las siguientes bases legales:',
        },
        {
          type: 'list',
          items: [
            'Ejecución de un contrato (art. 6.1.b): para proporcionarte tu cuenta, el asistente de ayuda y cualquier suscripción de pago que solicites, incluida la comprobación del plan que registra la actividad del servicio.',
            'Interés legítimo (art. 6.1.f): para mantener la app segura y funcional, corregir errores, prevenir abusos, medir cuántas personas usan la app a partir de la actividad del servicio y enviar a los usuarios registrados emails sobre CodeAgentSwarm con un enlace de baja en cada uno, de manera proporcionada y sin prevalecer sobre tus derechos.',
            'Consentimiento (art. 6.1.a): para la analítica opcional de escritorio, como qué funciones, proveedores y modelos usas, que eliges en la app o en Ajustes > Privacidad. Puedes retirarlo en cualquier momento.',
            'Obligación legal (art. 6.1.c): para cumplir con obligaciones contables, fiscales u otras cuando corresponda.',
          ],
        },
      ],
    },
    {
      id: 'subprocessors',
      title: 'Con quién compartimos tus datos',
      blocks: [
        {
          type: 'paragraph',
          text: 'No vendemos tus datos personales. Solo los compartimos con los proveedores de servicio ("encargados del tratamiento") que nos ayudan a operar el producto, y únicamente en lo necesario:',
        },
        {
          type: 'table',
          headers: ['Proveedor', 'Finalidad', 'Ubicación'],
          rows: [
            ['Railway', 'Alojamiento de nuestro backend y del servicio de analítica', 'Estados Unidos'],
            ['Sentry', 'Monitorización de errores y fallos (recibe los informes de error descritos arriba)', 'Estados Unidos'],
            ['Supabase', 'Base de datos y almacenamiento de archivos (cuentas, soporte, analítica)', 'Unión Europea / Estados Unidos'],
            ['Stripe', 'Procesamiento de pagos de los planes de pago', 'Estados Unidos / UE'],
            ['GitHub, Google, Discord', 'Inicio de sesión OAuth (solo si eliges iniciar sesión)', 'Estados Unidos'],
            ['Anthropic, OpenAI, Google', 'Las CLIs de IA que ejecutas se conectan directamente con tu propia cuenta', 'Estados Unidos'],
            ['Umami (auto-alojado)', 'Analítica web respetuosa con la privacidad y sin cookies', 'Alojado por nosotros en Railway'],
            ['Cloudflare', 'Relay cifrado de extremo a extremo entre la app móvil y tu ordenador', 'Global'],
            ['Expo, Apple Push Notification service, Firebase Cloud Messaging', 'Envío de notificaciones al móvil', 'Estados Unidos'],
            ['Groq', 'Transcripción de los mensajes de voz grabados en la app móvil (no se guardan)', 'Estados Unidos'],
          ],
        },
        {
          type: 'paragraph',
          text: 'También podemos revelar datos si la ley lo exige, para atender un requerimiento legal o para proteger nuestros derechos, seguridad o propiedad.',
        },
      ],
    },
    {
      id: 'transfers',
      title: 'Transferencias internacionales de datos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Algunos de nuestros proveedores están ubicados fuera del Espacio Económico Europeo, principalmente en Estados Unidos. Cuando se transfieren datos personales allí, están protegidos por garantías adecuadas como las Cláusulas Contractuales Tipo de la Comisión Europea o mecanismos equivalentes ofrecidos por esos proveedores.',
        },
      ],
    },
    {
      id: 'retention',
      title: 'Cuánto tiempo conservamos tus datos',
      blocks: [
        {
          type: 'list',
          items: [
            'Datos de cuenta: mientras tu cuenta exista, y se eliminan cuando nos pides que los borremos.',
            'Dispositivos móviles emparejados, tokens push y diagnósticos de conexión del móvil: mientras el dispositivo esté emparejado o tu cuenta exista, y se eliminan cuando desemparejas el dispositivo o nos pides que los borremos. Las grabaciones de voz no se guardan.',
            'Mensajes de soporte, feedback y encuestas: se conservan mientras sean necesarios para atender tu solicitud y durante un periodo razonable posterior.',
            'Eventos de uso de escritorio y días de actividad del servicio: se conservan hasta 14 meses y después se eliminan mediante el proceso de retención. Los informes de errores tienen su propio plazo de retención.',
            'Registros de facturación: se conservan durante el tiempo que exija la ley por motivos contables y fiscales.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Cuando ejerces tu derecho de supresión, borramos los datos personales que tengamos sobre ti, salvo que estemos legalmente obligados a conservar parte de ellos (por ejemplo, las facturas).',
        },
      ],
    },
    {
      id: 'rights',
      title: 'Tus derechos y cómo ejercerlos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tienes los siguientes derechos sobre tus datos personales conforme al RGPD:',
        },
        {
          type: 'list',
          items: [
            'Acceso: obtener una copia de los datos que tenemos sobre ti.',
            'Rectificación: corregir datos inexactos o incompletos.',
            'Supresión ("derecho al olvido"): pedirnos que borremos tus datos.',
            'Limitación: pedirnos que restrinjamos cómo usamos tus datos.',
            'Portabilidad: recibir tus datos en un formato portable.',
            'Oposición: oponerte al tratamiento basado en nuestro interés legítimo.',
            'Retirar el consentimiento: en cualquier momento, cuando el tratamiento se base en el consentimiento.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          text: 'Para ejercer cualquiera de estos derechos, incluido eliminar tu cuenta y tus datos, escribe a hello@codeagentswarm.com desde la dirección asociada a tu cuenta. Responderemos y actuaremos en el plazo de un mes. Es gratuito.',
        },
        {
          type: 'paragraph',
          text: 'Si consideras que no hemos tratado tus datos correctamente, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) o ante tu autoridad de control local.',
        },
      ],
    },
    {
      id: 'security',
      title: 'Seguridad',
      blocks: [
        {
          type: 'paragraph',
          text: 'Aplicamos medidas técnicas y organizativas razonables para proteger tus datos, como conexiones cifradas (HTTPS), el cifrado de identificadores sensibles y controles de acceso. Ningún método de transmisión o almacenamiento es completamente seguro, por lo que no podemos garantizar una seguridad absoluta.',
        },
      ],
    },
    {
      id: 'children',
      title: 'Menores',
      blocks: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm está dirigido a desarrolladores y no a menores. Debes tener al menos 16 años para crear una cuenta. Si crees que un menor nos ha facilitado datos personales, contáctanos y los eliminaremos.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'Cambios en esta política',
      blocks: [
        {
          type: 'paragraph',
          text: 'Podemos actualizar esta Política de Privacidad a medida que el producto evolucione o cambie la ley. Actualizaremos la fecha de "Última actualización" en la parte superior y, para cambios significativos, daremos un aviso más destacado. Seguir usando el servicio tras una actualización implica que aceptas la política revisada.',
        },
      ],
    },
    {
      id: 'contact',
      title: 'Contacto',
      blocks: [
        {
          type: 'paragraph',
          text: 'Para cualquier consulta o solicitud sobre privacidad, escribe a hello@codeagentswarm.com.',
        },
      ],
    },
  ],
}

export default privacyEs
