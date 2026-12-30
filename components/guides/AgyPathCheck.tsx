'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import CodeBlock from './CodeBlock'

const posix = 'type -a agy || echo "No match"\ntest -x "$HOME/.local/bin/agy" && echo "Found" || echo "Missing"'
const powershell = 'Get-Command -Name agy -All -ErrorAction SilentlyContinue | Select-Object CommandType, Source\nTest-Path -LiteralPath "$env:LOCALAPPDATA\\agy\\bin\\agy.exe" -PathType Leaf'

const systems = {
  linux: { label: 'Linux / WSL', shell: 'bash / zsh', code: posix, esSection: 'solucion-de-errores' },
  mac: { label: 'macOS', shell: 'zsh / bash', code: posix, esSection: 'errores-comunes' },
  windows: { label: 'Windows', shell: 'PowerShell', code: powershell, esSection: 'errores-habituales' },
}

type System = keyof typeof systems
const choices = Object.keys(systems) as System[]

export default function AgyPathCheck() {
  const es = useLocale() === 'es'
  const [ready, setReady] = useState(false)
  const [system, setSystem] = useState<System>('linux')
  const [answer, setAnswer] = useState('')
  useEffect(() => setReady(true), [])

  const selected = systems[system]
  const found = system === 'windows' ? 'True' : 'Found'
  const missing = system === 'windows' ? 'False' : 'Missing'
  const path = es
    ? '/es/guias/antigravity-cli-en-' + system + '#' + selected.esSection
    : '/en/guides/antigravity-cli-on-' + system + '#troubleshooting'
  const results = [
    {
      id: 'outside',
      label: (es ? 'Sin coincidencia y ' : 'No match and ') + found,
      note: es
        ? 'El archivo está en la ruta habitual. Abre otra terminal y repite la prueba. Si sigue sin aparecer, revisa el PATH del mismo usuario y de esa terminal.'
        : 'The file is in its usual place. Open a new terminal and repeat the check. If it still has no match, check the PATH for the same user and shell.',
    },
    {
      id: 'missing',
      label: (es ? 'Sin coincidencia y ' : 'No match and ') + missing,
      note: es
        ? 'No aparece un ejecutable en la ubicación habitual. Comprueba el usuario, el método de instalación y la salida del instalador antes de editar el PATH.'
        : 'No executable showed up at the usual location. Check the user, install method and installer output before editing PATH.',
    },
    {
      id: 'multiple',
      label: es ? 'Veo varias coincidencias' : 'Several matches',
      note: es
        ? 'Revisa la primera coincidencia. Puede ser un alias o una copia anterior. Compara la ruta con la de Ajustes → Proveedores en CodeAgentSwarm antes de actualizar nada.'
        : 'Check the first match. An alias or an older copy can take precedence. Compare it with Settings → Providers in CodeAgentSwarm before updating anything.',
    },
    {
      id: 'one',
      label: es ? 'Veo una coincidencia' : 'One match',
      note: es
        ? 'La terminal ya encuentra un comando. Comprueba que sea la copia que instalaste y ejecuta agy --version. Un fallo de inicio de sesión se investiga aparte.'
        : 'Your shell resolves a command. Check that the path is the copy you installed, then run agy --version. If sign-in fails, troubleshoot that separately.',
    },
  ]
  const result = results.find(item => item.id === answer)
  return (
    <fieldset data-agy-check disabled={!ready} className="min-w-0 rounded-xl border border-white/15 bg-neutral-950 p-4 text-sm text-white/85 [color-scheme:dark] sm:p-6">
      <legend className="px-2 text-base font-semibold text-white">
        {es ? '¿Dónde está instalado agy?' : 'Which agy does your terminal find?'}
      </legend>
      <div className="flex flex-wrap gap-2">
        {choices.map(id => (
          <button key={id} type="button" aria-pressed={system === id}
            className="min-h-11 flex-1 whitespace-nowrap rounded-lg border border-white/20 px-3 hover:border-white/50 aria-pressed:border-neon-cyan aria-pressed:bg-neon-cyan/10 aria-pressed:text-neon-cyan"
            onClick={() => {
              if (id === system) return
              setSystem(id)
              setAnswer('')
            }}>
            {systems[id].label}
          </button>
        ))}
      </div>
      <p className="mt-4 leading-relaxed">
        {es
          ? 'Ejecuta estas dos comprobaciones de solo lectura en la terminal donde falla agy. La primera busca el comando. La segunda comprueba la ruta del instalador de Google.'
          : 'Run these two read-only checks in the terminal where agy fails. The first looks up the command. The second checks the Google installer’s default location.'}
      </p>
      <CodeBlock key={system} language={selected.shell} code={selected.code} />
      <p className="-mt-2 mb-4 text-white/70">
        {system === 'mac'
          ? (es ? 'Una copia de Homebrew puede funcionar aunque la segunda línea devuelva Missing.' : 'Homebrew can work even when the second check reports Missing.')
          : (es ? 'Windows y WSL tienen instalaciones separadas. Comprueba cada entorno por su cuenta.' : 'Windows and WSL use separate installs. Check each environment on its own.')}
      </p>
      <label className="block font-medium text-white">
        {es ? '¿Qué muestra la terminal?' : 'What does the terminal show?'}
        <select className="mt-2 block min-h-11 w-full rounded-lg border border-white/20 bg-neutral-900 px-2 text-base"
          value={answer} onChange={event => setAnswer(event.currentTarget.value)}>
          <option value="">{es ? 'Elige el resultado' : 'Choose the result'}</option>
          {results.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </label>
      <output className="block" aria-live="polite">
        {result && <span className="mt-4 block border-l-2 border-neon-cyan pl-3 leading-relaxed">{result.note}</span>}
      </output>
      <a href={path} className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium text-neon-cyan hover:underline">
        {es ? 'Ver las soluciones para ' : 'See fixes for '}{selected.label}<span aria-hidden="true"> →</span>
      </a>
      <noscript>
        <p>{es ? 'Con JavaScript desactivado, consulta los pasos de tu sistema en los enlaces de instalación.' : 'With JavaScript disabled, use the install links for your system above.'}</p>
      </noscript>
    </fieldset>
  )
}
