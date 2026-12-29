import type { Guide } from '../types'

export const guide: Guide = {
  meta: {
    slug: 'grok-build-en-windows',
    locale: 'es',
    title: 'Cómo instalar Grok Build en Windows con PowerShell o WSL',
    metaTitle: 'Grok Build en Windows con PowerShell o WSL',
    metaDescription: 'Instala la CLI unificada de Grok Build en PowerShell o WSL. Comprueba grok.exe, el orden del PATH y desde qué entorno inicias sesión.',
    intro: 'Instala Grok Build donde ejecutes el proyecto. Usa PowerShell para proyectos de Windows. Si compilas dentro de Ubuntu en WSL, utiliza el instalador de Linux desde esa distribución.',
    ctaText: 'Sigue el trabajo de tus agentes en Windows y recibe un aviso cuando necesiten una decisión.',
    ctaAgent: 'grok-build',
    highlightedWords: ['Windows', 'Grok Build'],
    publishedAt: '2026-07-28',
    updatedAt: '2026-12-29',
    alternateSlug: 'grok-build-on-windows',
    relatedSlug: 'como-usar-grok-build',
  },
  sections: [
    {
      id: 'instalar-win',
      title: 'Instala la CLI de Windows en PowerShell',
      content: [
        {
          type: 'paragraph',
          text: 'Si ya usas Grok o Cursor, revisa las <a href="/es/guias/grok-build-vs-cursor" class="text-neon-cyan hover:text-neon-purple transition-colors">opciones de migración</a>. Para una instalación nueva lee el <a href="https://x.ai/cli/unified/install.ps1" target="_blank" rel="noopener noreferrer" class="text-neon-cyan hover:text-neon-purple transition-colors">script oficial de PowerShell</a>. Este comando lo descarga y lo ejecuta con tu cuenta de Windows.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'Invoke-RestMethod https://x.ai/cli/unified/install.ps1 | Invoke-Expression',
        },
        {
          type: 'paragraph',
          text: 'Abre otra sesión de PowerShell en el directorio del proyecto. Verifica la ruta y la versión antes de iniciar sesión.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `Get-Command grok -All | Select-Object Name, Source
grok --version
grok login`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Si PowerShell no encuentra <code>grok</code>, comprueba la ruta. Si definiste <code>GROK_HOME</code>, cambia la ubicación predeterminada. Esta comprobación muestra la ruta y si existe el archivo.',
        },
        {
          type: 'code',
          language: 'powershell',
          code: `$root = if ($env:GROK_HOME) { $env:GROK_HOME } else { Join-Path $HOME '.grok' }
$exe = Join-Path $root 'bin\\grok.exe'
$exe
Test-Path -LiteralPath $exe`,
        },
        {
          type: 'paragraph',
          text: 'Si sale True y Get-Command no encontró nada, revisa el directorio bin en el PATH de usuario. Si sale False, revisa el resultado del instalador y el directorio de instalación.',
        },
      ],
    },
    {
      id: 'wsl',
      title: 'Usa el ejecutable de Linux en WSL',
      content: [
        {
          type: 'paragraph',
          text: 'Abre tu distribución de WSL y sigue la <a href="/es/guias/grok-build-en-linux" class="text-neon-cyan hover:text-neon-purple transition-colors">instalación de Linux</a>. Comprueba qué ejecutable se abre. Una ruta bajo <code>/mnt/c</code> puede corresponder a Windows.',
        },
        {
          type: 'code',
          language: 'bash',
          code: `type -a grok
grok --version
grok login --device-auth`,
        },
        {
          type: 'paragraph',
          text: 'Usa el código de dispositivo si WSL no puede abrir el navegador. Comprueba el acceso en la distribución donde vas a trabajar.',
        },
      ],
    },
    {
      id: 'cas-win',
      title: 'Comprueba qué CLI usa la app de escritorio',
      content: [
        {
          type: 'paragraph',
          text: 'CodeAgentSwarm 2.6.0 integra Grok Build y Cursor Agent por separado. Su opción de Grok usa el instalador anterior. Revisa la CLI activa en una sesión de Windows antes de probar la <a href="/es/guias/como-usar-grok-build" class="text-neon-cyan hover:text-neon-purple transition-colors">primera tarea</a>. Si tu proyecto ejecuta <code>cursor-agent.cmd</code>, consulta la <a href="/es/guias/cursor-cli-en-windows" class="text-neon-cyan hover:text-neon-purple transition-colors">instalación de Cursor Agent</a>.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Es obligatorio usar WSL?',
      answer: 'No. El instalador unificado admite PowerShell nativo. Usa WSL si allí están el repositorio y las herramientas.',
    },
    {
      question: '¿Por qué funciona grok en Ubuntu y falla en PowerShell?',
      answer: 'Linux y Windows tienen ejecutables independientes. Comprueba Get-Command grok -All desde PowerShell y type -a grok en Ubuntu.',
    },
  ],
}

export default guide
