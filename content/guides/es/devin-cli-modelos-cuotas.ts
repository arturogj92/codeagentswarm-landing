import type { Guide } from '../types'

const guide: Guide = {
  "meta": {
    "slug": "devin-cli-modelos-cuotas",
    "locale": "es",
    "title": "Devin Pro: precio, SWE-2 gratis y cuotas de la CLI",
    "metaTitle": "Devin Pro: precio, SWE-2 gratis y límites de uso",
    "metaDescription": "Devin Pro cuesta 20 USD al mes e incluye gratis SWE-2, SWE-2.1 y SWE-2 Flash en Desktop y CLI, sin fecha de fin. Consulta los límites diario y semanal.",
    "intro": "Devin Pro cuesta 20 USD al mes. SWE-2, SWE-2.1 y SWE-2 Flash son gratis sin fecha de fin en Pro, Max y Teams, tanto en Devin Desktop como en Devin CLI. Los planes de prueba pagan por token; el descuento de prueba de SWE-2 terminó el 31 de diciembre de 2026. Revisado el 1 de enero de 2027.",
    "ctaText": "El selector de modelos y el panel de cuotas de Devin están disponibles en CodeAgentSwarm 2.4.0; la descarga no incluye una suscripción a Devin.",
    "ctaAgent": "devin",
    "highlightedWords": [
      "Devin"
    ],
    "publishedAt": "2026-09-11",
    "updatedAt": "2027-01-01",
    "alternateSlug": "devin-cli-models-usage-limits",
    "socialImage": "/images/guides/devin-cli-og-es.png"
  },
  "sections": [
    {
      "id": "pro-swe-2",
      "title": "Devin Pro cuesta 20 USD al mes",
      "content": [
        {
          "type": "paragraph",
          "text": "La <a href=\"https://devin.ai/pricing\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">página oficial de precios</a> anuncia Pro por <strong>20 USD al mes</strong> con un modelo SWE gratis. Max cuesta <strong>200 USD al mes</strong> y tiene una cuota semanal mucho mayor. Teams cuesta <strong>80 USD al mes</strong> en total, para un máximo de 100 miembros."
        },
        {
          "type": "paragraph",
          "text": "La oferta empezó el 10 de septiembre, cuando <a href=\"https://x.com/devindesktop/status/2098092331140296972\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Devin Desktop anunció en X un mes de uso ilimitado</a> para Pro y Teams. Desde entonces, Devin ha quitado la fecha de fin y ha incluido SWE-2.1 y SWE-2 Flash."
        },
        {
          "type": "callout",
          "variant": "info",
          "content": "A 1 de enero de 2027, <a href=\"https://docs.devin.ai/desktop/models\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">la documentación de modelos</a> da SWE-2, SWE-2.1 y SWE-2 Flash como gratuitos <strong>sin fecha de fin</strong> en Pro, Max y Teams, en Devin Desktop y Devin CLI. La oferta deja fuera las sesiones de Devin Cloud y SWE-2.1 Ultrafast. Mira la etiqueta de precio en el selector de modelos antes de una tarea larga."
        },
        {
          "type": "paragraph",
          "text": "Según <a href=\"https://docs.devin.ai/desktop/accounts/quota\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">la documentación de cuotas</a>, un modelo que es gratis en tu plan no descuenta cuota. Todos los demás sí. Devin Cloud tiene aparte un <a href=\"https://docs.devin.ai/admin/billing/self-serve#free-mode\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">modo Free</a>: la página de precios permite 2 sesiones a la vez en Pro, 4 en Max y 2 por miembro en Teams."
        },
        {
          "type": "paragraph",
          "text": "Para valorar su rendimiento, consulta <a href=\"/es/guias/swe-2-benchmarks-comparativa\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">los benchmarks de SWE-2 y una prueba reproducible en tu proyecto</a>."
        }
      ]
    },
    {
      "id": "quick-answer",
      "title": "Elige entre los modelos que muestra tu cuenta",
      "content": [
        {
          "type": "image",
          "src": "/icons/apps/devin-icon.svg",
          "alt": "Devin CLI",
          "size": "inline"
        },
        {
          "type": "code",
          "language": "bash",
          "code": "devin models list"
        },
        {
          "type": "paragraph",
          "text": "Dentro de la CLI, usa <code>/model</code> para abrir el selector. El catálogo puede cambiar y la organización puede restringirlo. Adaptive es una opción de selección automática, no la promesa de usar siempre el mismo modelo. <a href=\"https://docs.devin.ai/cli/models\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">Documentación oficial de modelos</a>."
        }
      ]
    },
    {
      "id": "choose-swe-2",
      "title": "Cómo elegir SWE-2 sin adivinar el identificador",
      "content": [
        {
          "type": "paragraph",
          "text": "Abre <code>/model</code> en la CLI interactiva, elige una entrada de SWE-2 disponible para tu cuenta y anota su nivel de razonamiento. El alias <code>swe</code> apunta al modelo más reciente de esa familia: no fija SWE-2 para siempre. Para repetir una comparación, guarda la entrada exacta del catálogo y la versión de la CLI."
        },
        {
          "type": "paragraph",
          "text": "Adaptive y Fusion son opciones distintas de una sesión con SWE-2 fijo. Si quieres evaluar SWE-2, revisa la selección antes de cada intento en lugar de suponer que todas las respuestas de Devin utilizan ese modelo. Consulta la <a href=\"https://docs.devin.ai/cli/models\">selección de modelos de Devin</a>."
        }
      ]
    },
    {
      "id": "model-picker",
      "title": "El selector de modelos en el Chat",
      "content": [
        {
          "type": "image",
          "src": "/images/guides/devin-models-beta.webp",
          "alt": "Selector de modelos de Devin en la beta de CodeAgentSwarm",
          "caption": "Captura real de la beta. Los nombres corresponden a la cuenta y CLI de esta sesión; tu catálogo puede ser distinto.",
          "size": "full"
        },
        {
          "type": "paragraph",
          "text": "Comprueba el modelo seleccionado antes de enviar una petición. Para comparar, mantén la misma tarea y proyecto y revisa la corrección y las comprobaciones que pasan. Una respuesta rápida que menciona un archivo inexistente no es un buen resultado."
        }
      ]
    },
    {
      "id": "meters",
      "title": "El contexto no es la cuota de la cuenta",
      "content": [
        {
          "type": "table",
          "headers": [
            "Indicador",
            "Qué indica"
          ],
          "rows": [
            [
              "Tokens de contexto",
              "Cuánto contexto de conversación está usando la sesión."
            ],
            [
              "Cuota diaria / semanal",
              "Asignación de la cuenta consumida dentro del periodo indicado."
            ],
            [
              "Reinicio",
              "Cuándo se renueva la asignación indicada."
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "Una conversación puede tener mucho contexto disponible y la cuenta tener poca cuota restante. Del mismo modo, empezar otra conversación puede reducir su contexto sin renovar la asignación de la cuenta."
        }
      ]
    },
    {
      "id": "quota-panel",
      "title": "Consulta el uso diario y semanal en CodeAgentSwarm",
      "content": [
        {
          "type": "image",
          "src": "/images/guides/devin-quota-beta.webp",
          "alt": "Panel de cuota diaria y semanal de Devin en la beta de CodeAgentSwarm",
          "caption": "Interfaz real de la beta con valores de cuota de demostración: 75% diario y 20% semanal. Son valores ilustrativos, no el saldo real de una cuenta ni la asignación de un plan.",
          "size": "full"
        },
        {
          "type": "paragraph",
          "text": "CodeAgentSwarm consulta el perfil actual de Devin CLI y muestra los periodos de uso que devuelve. Los porcentajes indican cuota consumida. Una respuesta ausente o fallida no debe interpretarse como consumo cero."
        }
      ]
    },
    {
      "id": "plans",
      "title": "Comprueba el plan antes de asumir un límite",
      "content": [
        {
          "type": "paragraph",
          "text": "Devin documenta asignaciones diarias y semanales para Pro y una asignación semanal sin límite diario para Max; Teams no tiene asignación por miembro y todo el uso sale de los créditos compartidos del equipo. La cuota incluida puede compartirse entre productos de Devin; los créditos adicionales tienen reglas de facturación propias. Consulta <a href=\"https://docs.devin.ai/admin/billing/self-serve\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">la facturación de Devin</a> para conocer las condiciones actuales."
        },
        {
          "type": "paragraph",
          "text": "La suscripción a CodeAgentSwarm no se convierte en crédito de Devin. Consulta el panel de tu cuenta de Devin para verificar el plan, la facturación y cualquier consumo adicional antes de continuar una tarea grande."
        }
      ]
    },
    {
      "id": "practical-check",
      "title": "Una comprobación antes de una tarea larga",
      "content": [
        {
          "type": "list",
          "items": [
            "Confirma la cuenta de Devin en el equipo que ejecuta la sesión.",
            "Revisa el modelo y los periodos de cuota disponibles.",
            "Divide la tarea en cambios que puedas revisar y probar por separado."
          ]
        },
        {
          "type": "paragraph",
          "text": "Si falta la autenticación, vuelve a <a href=\"/es/guias/como-usar-devin-cli\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">instalación y login</a>. Para retomar una tarea, usa el <a href=\"/es/guias/devin-cli-mcp-historial\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">historial y la reanudación</a> en lugar de pegar una y otra vez el contexto del proyecto."
        }
      ]
    },
    {
      "id": "codeagentswarm-beta",
      "title": "Devin en CodeAgentSwarm: disponible en la 2.4.0",
      "content": [
        {
          "type": "paragraph",
          "text": "Devin está disponible en CodeAgentSwarm para macOS, Windows y Linux. Las capturas se tomaron durante las pruebas beta. Inicia sesión con la CLI oficial de Devin en el ordenador donde se ejecuta el agente."
        }
      ]
    },
    {
      "id": "after-promotion",
      "title": "Cuánto cuestan SWE-2 y SWE-2.1 en un plan de prueba",
      "content": [
        {
          "type": "paragraph",
          "text": "Usa esta tabla para los planes de prueba. En <a href=\"https://docs.devin.ai/desktop/models\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-neon-cyan hover:text-neon-purple transition-colors\">la documentación de modelos de Devin</a> las fechas de SWE-2 y SWE-2.1 son distintas. Comprueba el identificador de modelo antes de calcular el coste."
        },
        {
          "type": "table",
          "headers": [
            "Modelo",
            "Periodo",
            "Entrada",
            "Entrada en caché",
            "Salida"
          ],
          "rows": [
            ["SWE-2", "Hasta el 31 de diciembre de 2026", "0,50 USD", "0,05 USD", "2,50 USD"],
            ["SWE-2", "Desde el 1 de enero de 2027", "3 USD", "0,30 USD", "15 USD"],
            ["SWE-2.1", "Del 9 dic 2026 al 30 ene 2027", "0,50 USD", "0,05 USD", "2,50 USD"],
            ["SWE-2.1", "Desde el 31 de enero de 2027", "2 USD", "0,20 USD", "10 USD"],
            ["SWE-2 Flash", "Sin cambios anunciados", "0,10 USD", "0,01 USD", "0,50 USD"]
          ],
          "caption": "Tarifas de prueba por millón de tokens, en hora del Pacífico. Verificadas en la documentación de modelos de Devin el 1 de enero de 2027."
        },
        {
          "type": "paragraph",
          "text": "Una tarea de prueba con 200.000 tokens de entrada sin caché y 20.000 de salida, sin escrituras de caché, cuesta 0,15 USD con la promoción. Con el mismo consumo, SWE-2 cuesta 0,90 USD desde el 1 de enero y SWE-2.1 cuesta 0,60 USD desde el 31 de enero. El cambio afecta a las pruebas. Pro, Max y Teams tienen otras condiciones en la CLI y en Desktop. Las sesiones en la nube se cobran aparte."
        },
        {
          "type": "paragraph",
          "text": "Devin también puede retirar la oferta de los planes de pago. Guarda una tarea típica y su resultado: así podrás comparar otro modelo en poco tiempo si SWE-2 deja de ser gratis."
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "¿SWE-2 es ilimitado para siempre con Devin Pro?",
      "answer": "Devin no da fecha de fin. A 1 de enero de 2027, su página de modelos da SWE-2, SWE-2.1 y SWE-2 Flash como gratuitos en Pro, Max y Teams en Desktop y CLI, y los modelos gratuitos no descuentan cuota. Los planes de prueba pagan por token a precio de lista tras expirar el descuento el 31 de diciembre. Devin Cloud tiene aparte un modo Free con un límite de sesiones a la vez."
    },
    {
      "question": "¿Los tokens de contexto son la cuota de Devin?",
      "answer": "No. El contexto describe la conversación actual. La cuota de la cuenta describe el uso dentro de los periodos de asignación de tu plan."
    },
    {
      "question": "¿Todos los planes de Devin tienen límite diario?",
      "answer": "No. La documentación actual de Devin describe Max con cuota semanal sin límite diario. Comprueba tu plan y el panel de tu cuenta."
    },
    {
      "question": "¿CodeAgentSwarm incluye el consumo de Devin?",
      "answer": "No. El acceso y consumo de la cuenta de Devin son independientes de la suscripción a CodeAgentSwarm. La integración está disponible desde CodeAgentSwarm 2.4.0."
    }
  ]
}

export default guide
