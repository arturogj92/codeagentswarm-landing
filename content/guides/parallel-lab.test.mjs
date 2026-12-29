import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

async function article(path) {
  const source = readFileSync(new URL(path + '.ts', import.meta.url), 'utf8')
  return (await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(source)))).default
}

test('the bilingual Claude and Codex example catches a real boundary bug before the branches meet', async t => {
  const examples = []
  for (const path of ['en/ai-cli-agent-swarm', 'es/enjambre-de-agentes-cli-ia']) {
    const { sections } = await article(path)
    const lab = sections.find(s => s.id === 'shipping-lab')
    assert.ok(lab, path)
    examples.push(lab.content.filter(b => b.type === 'code' && b.language !== 'text').map(b => b.code))
  }
  assert.deepEqual(examples[0], examples[1])
  const [init, seed, split, fixed, spec, inspect, commit, firstRun, combine, cleanup] = examples[0]

  // Only run the allowlisted commands below, never a prose block as a shell script.
  const root = mkdtempSync(join(tmpdir(), 'cas-shipping-'))
  t.after(() => rmSync(root, { force: true, recursive: true }))
  const main = join(root, 'shipping-lab')
  const env = {
    ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null',
    GIT_AUTHOR_NAME: 'Lab', GIT_AUTHOR_EMAIL: 'lab@example.invalid',
    GIT_COMMITTER_NAME: 'Lab', GIT_COMMITTER_EMAIL: 'lab@example.invalid',
  }
  // The example invokes its own Node test runner in a separate repository.
  delete env.NODE_TEST_CONTEXT
  // Hooks may inherit the caller's repository, index or worktree.
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_COMMON_DIR', 'GIT_OBJECT_DIRECTORY']) delete env[key]
  function run(cwd, command, status = 0) {
    const [executable, ...args] = command.split(' ')
    const result = spawnSync(executable === 'node' ? process.execPath : executable, args, {
      cwd, env, encoding: 'utf8', windowsHide: true, timeout: 10000,
    })
    assert.equal(result.status, status, command + '\n' + result.stdout + result.stderr)
    return result.stdout
  }
  function commands(actual, expected) {
    assert.equal(actual, expected.join('\n'))
    for (const command of expected) run(main, command)
  }
  assert.equal(init, 'git init -b main shipping-lab\ncd shipping-lab')
  run(root, init.split('\n')[0])
  writeFileSync(join(main, 'shipping.cjs'), seed)
  commands(split, [
    'git add shipping.cjs', 'git commit -m baseline',
    'git worktree add -b lab/fix ../shipping-fix HEAD',
    'git worktree add -b lab/tests ../shipping-tests HEAD', 'git worktree list',
  ])
  writeFileSync(join(root, 'shipping-fix', 'shipping.cjs'), fixed)
  writeFileSync(join(root, 'shipping-tests', 'shipping.test.cjs'), spec)
  commands(inspect, [
    'git -C ../shipping-fix diff -- shipping.cjs',
    'git -C ../shipping-tests add shipping.test.cjs',
    'git -C ../shipping-tests diff --cached -- shipping.test.cjs',
  ])
  commands(commit, [
    'git -C ../shipping-tests commit -m boundary-tests',
    'git -C ../shipping-fix add shipping.cjs',
    'git -C ../shipping-fix commit -m inclusive-threshold',
    'git merge --ff-only lab/tests',
  ])
  assert.equal(combine, 'git merge --no-edit lab/fix\nnode --test shipping.test.cjs')
  const [merge, check] = combine.split('\n')
  assert.equal(firstRun, check)
  const red = run(main, firstRun, 1)
  assert.match(red, /fail 1\b/)
  assert.match(red, /490 !== 0/)
  run(main, merge)
  assert.match(run(main, check), /pass 3\b/)
  commands(cleanup, ['git worktree remove ../shipping-fix', 'git worktree remove ../shipping-tests'])
  assert.equal(run(main, 'git status --porcelain'), '')
})
