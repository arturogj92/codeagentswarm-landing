import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getLinuxDownloads, publicReleases, resolveDownloadForTarget, type Release } from './releases.ts'
import { buildDownloadLinkEmailOptions, renderDownloadLinkEmail } from './download-link-email.ts'
const asset = { fileName: 'test', fileUrl: 'https://example.invalid/test', fileSize: 17 }
const releases: Release[] = [{ version: '2.4.1', releaseDate: '', formattedDownloads: { macArm: null, macIntel: null },
  downloads: Object.fromEntries(['x64', 'arm64'].flatMap(arch => ['deb', 'appimage'].map(format => [`linux-${arch}-${format}`, asset]))),
}, { version: '2.4.0', releaseDate: '', formattedDownloads: { macArm: asset, macIntel: null }, downloads: { 'win32-x64': asset } }]
test('Linux is public by default and hidden only by an explicit false', () => {
  if (process.env.NEXT_PUBLIC_LINUX_DOWNLOADS_ENABLED !== 'false') {
    assert.equal(publicReleases(releases).length, 2)
    assert.equal(getLinuxDownloads(releases).length, 4)
    assert.ok(getLinuxDownloads(releases).every(d => d.href.endsWith(d.target)))
    assert.ok(resolveDownloadForTarget(releases, 'linux_arm64_appimage')?.href.endsWith('/2.4.1/linux-arm64-appimage'))
  } else {
    assert.deepEqual(getLinuxDownloads(releases), [])
    assert.equal(resolveDownloadForTarget(releases, 'linux_x64_deb'), null)
    assert.equal(publicReleases(releases).length, 1)
    assert.equal(publicReleases(releases)[0].version, '2.4.0')
  }
  assert.ok(resolveDownloadForTarget(releases, 'windows_x64')?.href.includes('/2.4.0/windows-x64'))
  assert.ok(resolveDownloadForTarget(releases, 'silicon')?.href.includes('/2.4.0/arm64'))
})

test('installer requests keep the button location on both redirect routes', () => {
  for (const [target, route] of [
    ['silicon', 'download-dmg/2.4.0/arm64'],
    ['windows_x64', 'download/2.4.0/windows-x64'],
    ['linux_x64_deb', 'download/2.4.1/linux-x64-deb'],
  ] as const) {
    if (target.startsWith('linux') && process.env.NEXT_PUBLIC_LINUX_DOWNLOADS_ENABLED === 'false') continue
    const installer = resolveDownloadForTarget(releases, target, 'guide_product_block')
    assert.ok(installer)
    const url = new URL(installer.href)
    assert.equal(url.pathname, `/api/releases/${route}`)
    assert.equal(url.search, '?source=guide_product_block')
  }
  assert.equal(resolveDownloadForTarget(releases, 'windows_arm64', 'guide_header'), null)
})

test('mobile emails include each published format, preserve attribution and respect the Linux switch', () => {
  const linux = process.env.NEXT_PUBLIC_LINUX_DOWNLOADS_ENABLED !== 'false'
  const all = { ...releases[0], downloads: { ...releases[0].downloads, 'darwin-arm64': asset,
    'darwin-x64': asset, 'win32-x64': asset, 'win32-arm64': asset } }
  for (const locale of ['en', 'es'] as const) {
    const options = buildDownloadLinkEmailOptions([all], locale, 'https://example.invalid', 'test-1')
    assert.ok(options)
    const { html, text } = renderDownloadLinkEmail(options)
    const platforms = ['silicon', 'intel', 'windows-x64', 'windows-arm64']
    if (linux) platforms.push('linux-x64-deb', 'linux-x64-appimage', 'linux-arm64-deb', 'linux-arm64-appimage')
    assert.equal(options.links.length, platforms.length)
    for (const platform of platforms) {
      const url = `https://example.invalid/api/releases/download/2.4.1/${platform}?source=mobile_email&rid=test-1`
      assert.ok(text.includes(url))
      assert.ok(html.includes(url.replace('&', '&amp;')))
    }
    assert.equal(options.version, '2.4.1')
    assert.equal(html.includes('Linux'), linux)
  }
  assert.equal(buildDownloadLinkEmailOptions([], 'es', '', null), null)
  assert.equal(Boolean(buildDownloadLinkEmailOptions([releases[0]], 'en', '', null)), linux)
})

test('a single-CPU update keeps the other direct installers available on guides and home', () => {
  const split = [
    { ...releases[1], version: '2.4.2', downloads: { 'win32-arm64': asset } },
    { ...releases[1], formattedDownloads: { macArm: null, macIntel: asset } },
  ]
  for (const [target, route] of [
    ['silicon', 'download-dmg/2.4.2/arm64'],
    ['intel', 'download-dmg/2.4.0/x64'],
    ['windows_x64', 'download/2.4.0/windows-x64'],
    ['windows_arm64', 'download/2.4.2/windows-arm64'],
  ] as const) {
    const installer = resolveDownloadForTarget(split, target, 'home_hero')
    assert.ok(installer?.href.endsWith(`/${route}?source=home_hero`), target)
  }
})

test('a single-CPU update keeps the other installer and labels its own version', () => {
  const options = buildDownloadLinkEmailOptions([
    { version: '2.4.2', downloads: { 'win32-arm64': asset } }, releases[1],
  ], 'es', 'https://example.invalid', null)
  assert.ok(options)
  assert.equal(options.version, null)
  const { text } = renderDownloadLinkEmail(options)
  assert.match(text, /v2\.4\.0.*2\.4\.0\/windows-x64\?source=mobile_email/)
  assert.match(text, /v2\.4\.2.*2\.4\.2\/windows-arm64\?source=mobile_email/)
  assert.doesNotMatch(text, /rid=|Versión null/)
})
