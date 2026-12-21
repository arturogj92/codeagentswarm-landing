import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import test from 'node:test'

test('all seven pricing guides share the same dated comparison table in each language', async () => {
  for (const [locale, caption] of [
    ['en', 'Entry and top tiers per agent CLI'],
    ['es', 'Niveles de entrada y superiores de cada CLI de agente'],
  ]) {
    const directory = new URL(`./${locale}/`, import.meta.url)
    const tables = []
    for (const name of await readdir(directory)) {
      if (!name.endsWith('.ts')) continue
      const source = await readFile(new URL(name, directory), 'utf8')
      const end = source.indexOf(caption)
      if (end === -1) continue
      const start = source.lastIndexOf('rows:', end)
      const rows = [...source.slice(start, end).matchAll(/\['[^\n]+?\],?/g)]
        .map(([row]) => row.replace(/,$/, ''))
      assert.equal(rows.length, 7, name)
      const date = source.slice(end).match(/(?:verified |verificados el )([^.'\n]+)/)?.[1]
      assert.ok(date, `${name}: missing table verification date`)
      tables.push({ name, rows, date })
    }
    assert.equal(tables.length, 7, locale)
    for (const table of tables) {
      assert.deepEqual(table.rows, tables[0].rows, table.name)
      assert.equal(table.date, tables[0].date, table.name)
    }
  }
})

test('refreshing a Kimi review date preserves the historical K2 registration cutoff', async () => {
  for (const [file, historicalDate, event] of [
    ['en/kimi-code-plans-and-pricing.ts', 'October 31, 2026', /K2 series models close to new registrations on ([^<]+?) and are planned/],
    ['es/planes-y-precios-de-kimi-code.ts', '31 de octubre de 2026', /los modelos de la serie K2 dejan de admitir registros nuevos el ([^<]+?) y está previsto/],
  ]) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8')
    assert.equal(source.match(event)?.[1], historicalDate, file)
  }
})
