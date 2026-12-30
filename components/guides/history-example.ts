// Deliberately small, fictional data. Keep the two shop folders aligned
// with the runnable shipping example in the parallel Git guide.
export function exampleSessions(locale: 'en' | 'es') {
  const es = locale === 'es'
  return [
    {
      agent: 'Codex', project: 'shop', folder: 'shipping-tests',
      title: es ? 'Prueba del importe exacto' : 'Test the exact threshold',
      message: es
        ? 'shipping.cjs aún cobra 490 céntimos en un pedido de 5000.'
        : 'shipping.cjs still charges 490 cents on a 5000-cent order.',
      note: es
        ? 'Aquí está la prueba que falla. El cambio está en otra rama. Compara los dos commits antes de repetir la prueba.'
        : 'Here is the failing test. The fix is on another branch. Compare the two commits before running the test again.',
    },
    {
      agent: 'Claude Code', project: 'shop', folder: 'shipping-fix',
      title: es ? 'Envío gratis desde el mínimo' : 'Free shipping at the threshold',
      message: es
        ? 'En shipping.cjs cambié > por >=. El envío ya es gratis desde 5000.'
        : 'I changed > to >= in shipping.cjs. Shipping is now free from 5000.',
      note: es
        ? 'Aquí está el cambio. Busca la prueba de Codex en la otra carpeta y comprueba los resultados juntos.'
        : 'This is the fix. Find the Codex test in the other folder and check them together.',
    },
    {
      agent: 'OpenCode 1', project: 'docs', folder: 'tutorial',
      title: es ? 'Revisar shipping.cjs en el tutorial' : 'Review shipping.cjs in the tutorial',
      message: es
        ? 'El tutorial enlaza a una copia anterior de shipping.cjs.'
        : 'The tutorial links to an old copy of shipping.cjs.',
      note: es
        ? 'El archivo se llama igual, pero pertenece al tutorial. Filtra por shop para volver al código de la tienda.'
        : 'Same filename, different project. Filter by shop to return to the store code.',
    },
    {
      agent: 'Antigravity', project: 'shop', folder: 'local-api',
      title: es ? 'EADDRINUSE en la API local' : 'EADDRINUSE on the local API',
      message: es
        ? 'EADDRINUSE en el puerto 3000. La otra rama ya tiene un servidor activo.'
        : 'EADDRINUSE on port 3000. The other branch already has a running server.',
      note: es
        ? 'Los dos proyectos comparten los puertos del equipo. Comprueba qué proceso está a la escucha antes de elegir otro puerto.'
        : 'Both checkouts share ports on this machine. Check which process is listening before choosing another port.',
    },
    {
      agent: 'Claude Code', project: 'docs', folder: 'release-notes',
      title: es ? 'Notas de la versión' : 'Release notes',
      message: es
        ? 'Falta describir el cambio en la tarifa de envío.'
        : 'The change to the delivery fee is missing from the release notes.',
      note: es
        ? 'Estas notas documentan el cambio. Para ver quién escribió la prueba, busca el importe en el proyecto shop.'
        : 'These notes describe the change. To see who wrote the test, search for the fee in the shop project.',
    },
  ]
}

type Sample = ReturnType<typeof exampleSessions>[number]
type Filters = { query: string; project: string; agent: string; whole: boolean }
export type Match = { start: number; end: number } | null

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const word = /[\p{L}\p{N}_]/u

// The exercise matches literal terms in a single field. Keep offsets in the
// source string so a diacritic or a code delimiter cannot shift the highlight.
export function findExampleMatch(text: string, query: string, whole: boolean): Match {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return null
  let folded = ''
  const offsets: number[] = []
  for (let i = 0; i < text.length; i++) {
    const unit = normalize(text[i])
    folded += unit
    for (let j = 0; j < unit.length; j++) offsets.push(i)
  }
  function locate(term: string) {
    let pos = folded.indexOf(term)
    while (pos !== -1) {
      const after = pos + term.length
      if (!whole || (!word.test(folded[pos - 1] ?? '') && !word.test(folded[after] ?? ''))) {
        return { start: offsets[pos], end: offsets[after - 1] + 1 }
      }
      pos = folded.indexOf(term, pos + 1)
    }
    return null
  }
  const phrase = locate(terms.join(' '))
  if (phrase || terms.length === 1) return phrase
  if (!terms.every(locate)) return null
  return locate(terms.reduce((a, b) => a.length >= b.length ? a : b))
}

export function filterSessions(samples: Sample[], { query, project, agent, whole }: Filters) {
  return samples.flatMap(row => {
    if ((project && row.project !== project) || (agent && row.agent !== agent)) return []
    const titleMatch = findExampleMatch(row.title, query, whole)
    // The 2.6.0 local history worker searches message bodies for Claude and
    // Codex. OpenCode 1 and Antigravity can appear through their titles.
    const titleOnly = row.agent === 'OpenCode 1' || row.agent === 'Antigravity'
    const messageMatch = titleOnly ? null : findExampleMatch(row.message, query, whole)
    if (query.trim() && !titleMatch && !messageMatch) return []
    return [{ ...row, titleOnly, titleMatch, messageMatch }]
  }).sort((a, b) => Number(!!b.titleMatch) - Number(!!a.titleMatch))
}
