// First-use regressions from the linked-page gallery walkthroughs.
import { strict as assert } from 'node:assert'
import { mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'

const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, firefox, webkit }[engine].launch()
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const gallery = new URL('gallery/index.html', entry).href
const tmp = await mkdtemp(join(tmpdir(), 'studio-remix-'))
const errors = []
const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
if (gallery.startsWith('file:')) await p.context().setOffline(true)
p.setDefaultTimeout(7000)
p.on('pageerror', (e) => errors.push(e.message))
const f = p.frameLocator('iframe')
const piece = (i, doc = f) => doc.locator('.piece[data-index="' + i + '"]')
const position = (el) => el.evaluate((node) => [node.style.left, node.style.top])
const tap = (selector) => p.locator(selector).tap()
const fits = (el) => el.evaluate((node) => node.scrollHeight <= node.clientHeight + 1)

async function play(path) {
  await p.goto(gallery + '#' + path)
  await p.locator('#make[href$="/' + path + '"]').waitFor()
  await f.locator('h1').waitFor()
}
async function remix() {
  await tap('#make')
  await p.locator('#remixNote').waitFor()
  assert.ok(await fits(p.locator('#writing')))
}
async function reopen(name) {
  await tap('#back')
  await p.locator('#recent').waitFor()
  await p.reload()
  const card = p.locator('#saved button').filter({ hasText: 'Continue · ' + name })
  await card.first().tap()
  assert.equal(await p.inputValue('#heading'), name)
}
async function arrangement(path, index) {
  await play(path)
  const node = piece(index)
  const before = await position(node)
  await node.tap()
  await f.locator('.paper').tap({ position: { x: 270, y: 104 } })
  const after = await position(node)
  assert.notDeepEqual(before, after)
  await p.locator('#make[href*="?placed="]').waitFor()
  await remix()
  const copy = piece(index, p)
  assert.deepEqual(await position(copy), after)
  await tap('#undo')
  assert.deepEqual(await position(copy), before)
  await tap('#redo')
  assert.deepEqual(await position(copy), after)
  await reopen(await p.inputValue('#heading'))
  assert.deepEqual(await position(copy), after)
  console.log(path, 'kept the staged scene, with Undo, Redo and recovery')
}

async function tryAgain() {
  await play('garden/fig')
  for (const i of [1, 3]) {
    const node = piece(i)
    const before = await position(node)
    await node.tap()
    await piece(0).tap()
    await f.locator('.playBar.retry').waitFor()
    assert.deepEqual(await position(node), before)
    assert.equal(await f.locator('.piece.landed').count(), 0)
    assert.match(await f.locator('.playBar span').innerText(), /different costume/)
    assert.ok(!(await p.getAttribute('#make', 'href')).includes('?placed'))
  }
  await remix()
  await piece(1, p).tap()
  await tap('#playRule')
  assert.ok(await p.isChecked('#retry'))
  await p.fill('#ruleText', 'Try a spookier costume.')
  await tap('#applyPlay')
  await tap('#preview')
  await piece(1).tap()
  await piece(0).tap()
  assert.match(await f.locator('.playBar.retry').innerText(), /spookier/)
  await piece(2).tap()
  await piece(0).tap()
  assert.equal(await f.locator('h1').innerText(), 'The Burp Buddies live!')
  console.log('Retry hints return pieces and preserve the winning link')
}

async function copyPlate() {
  await play('lift/bakery')
  await remix()
  await piece(1, p).tap()
  await tap('#duplicate')
  const copy = await piece(2, p).boundingBox()
  for (const i of [0, 1]) {
    const original = await piece(i, p).boundingBox()
    const x = original.x + original.width / 2, y = original.y + original.height / 2
    assert.ok(x < copy.x || y < copy.y || x > copy.x + copy.width || y > copy.y + copy.height)
  }
  await tap('#undo')
  assert.equal(await p.locator('#pieces .piece').count(), 2)
}

async function comic() {
  await play('lift/dawn')
  await remix()
  assert.ok(await p.locator('#editActivities button').evaluate((el) => el.getBoundingClientRect().bottom < innerHeight))
  const count = await p.locator('#pieces .piece').count()
  await piece(0, p).tap()
  await tap('#duplicate')
  assert.equal(await p.locator('#pieces .piece').count(), count + 1)
  assert.equal(await p.innerText('#remove'), 'Remove picture')
  assert.equal(await p.innerText('.sectionBar button:last-child'), 'Remove comic strip')
  await tap('#remove')
  assert.equal(await p.locator('#pieces .piece').count(), count)
  await tap('#editActivities button')
  await p.fill('#entries textarea', 'I found enough buns to feed every single rider on the midnight express!')
  assert.ok(await fits(p.locator('#entries textarea').first()))
  await tap('#entries .entry:first-child > button:first-child')
  await tap('#castList button:first-child')
  await tap('#keepSection')
  await p.locator('.comicPanel img').waitFor()
  await tap('#addToPage')
  await tap('#extraSticker')
  await tap('#iconList button[aria-label="Ghost"]')
  await reopen('Breakfast at first light')
  assert.equal(await p.locator('#pieces .piece').count(), count + 1)
  await p.locator('.comicPanel img').waitFor()
  await tap('#save')
  for (const action of ['backup', 'export']) {
    const [dl] = await Promise.all([p.waitForEvent('download'), tap('#' + action)])
    const path = join(tmp, dl.suggestedFilename())
    await dl.saveAs(path)
    if (action === 'backup') {
      const imported = await browser.newPage()
      if (entry.startsWith('file:')) await imported.context().setOffline(true)
      await imported.goto(entry)
      await imported.setInputFiles('#import', path)
      await imported.locator('#pages button').filter({ hasText: 'Breakfast at first light' }).click()
      await imported.locator('.comicPanel img').waitFor()
      await imported.close()
    } else {
      const offline = await browser.newPage()
      await offline.context().setOffline(true)
      await offline.goto(pathToFileURL(path).href)
      await offline.locator('nav summary').click()
      await offline.locator('nav button').filter({ hasText: 'Guess' }).click()
      await piece(1, offline).click()
      await piece(0, offline).click()
      await offline.locator('.answers button').nth(1).click()
      await offline.locator('.quiz .green').click()
      await piece(0, offline).dragTo(piece(1, offline))
      await offline.locator('.comicPanel img').evaluate((img) => img.decode())
      await offline.close()
    }
  }
  console.log('Copy, section shortcuts, cast, autosizing, saved project import and offline comic passed')
}

try {
  for (const [path, index] of [
    ['orbit/postcard', 1],
    ['gears/podium', 5],
    ['garden/poster', 5],
    ['hive/duet', 1],
    ['tree/bow', 2],
  ]) await arrangement(path, index)
  await tryAgain()
  await copyPlate()
  await comic()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
