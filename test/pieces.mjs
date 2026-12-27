import { choose } from './choose.mjs'
import { strict as assert } from 'node:assert'
import { createRequire } from 'node:module'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, webkit, firefox } from 'playwright'

const engine = process.env.BROWSER || 'chromium'
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const browser = await { chromium, webkit, firefox }[engine].launch()
const dir = await mkdtemp(join(tmpdir(), 'studio-pieces-'))
const errors = []
async function open(width, url = entry) {
  const p = await browser.newPage({
    viewport: { width, height: width < 600 ? 810 : 930 },
    hasTouch: width < 600,
  })
  p.setDefaultTimeout(15000)
  p.on('pageerror', (e) => errors.push(e.message))
  if (url.startsWith('file:')) await p.context().setOffline(true)
  await p.goto(url)
  return p
}
async function audit(p) {
  if (engine !== 'chromium') return
  if (!(await p.evaluate(() => !!window.axe)))
    await p.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
  const issues = await p.evaluate(async () =>
    (await axe.run()).violations.map((v) => [v.id, v.nodes.map((n) => n.target)])
  )
  assert.deepEqual(issues, [])
}
async function center(el) {
  const r = await el.boundingBox()
  return [r.x + r.width / 2, r.y + r.height / 2]
}
async function drag(p, from, to) {
  await p.mouse.move(...(await center(from)))
  await p.mouse.down()
  await p.mouse.move(...to, { steps: 9 })
  await p.mouse.up()
}
async function touchDrag(p, from, to) {
  const cdp = await p.context().newCDPSession(p)
  const [x, y] = await center(from),
    [tx, ty] = await center(to)
  for (let i = 0; i <= 12; i++)
    await cdp.send('Input.dispatchTouchEvent', {
      type: i ? 'touchMove' : 'touchStart',
      touchPoints: [{ x: x + ((tx - x) * i) / 12, y: y + ((ty - y) * i) / 12 }],
    })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await cdp.detach()
}
async function save(p, button) {
  await p.click('#save')
  const [file] = await Promise.all([p.waitForEvent('download'), p.click(button)])
  const path = join(dir, file.suggestedFilename())
  await file.saveAs(path)
  await p.locator('#copies [data-close]').click()
  return path
}
const piece = (p, i) => p.locator('.piece[data-index="' + i + '"]')
const mode = (p, m) => p.locator('input[name=mode][value=' + m + ']')
async function maker() {
  const p = await open(1280)
  await p.click('#blank')
  await p.fill('#heading', 'Treasure hunt')
  await p.check('#grid')
  const board = p.locator('#paper')
  const box = await board.boundingBox()
  await drag(p, p.getByLabel('Add Star', { exact: true }), [
    box.x + box.width * 0.265,
    box.y + box.height * 0.52,
  ])
  assert.equal(await p.locator('#pieces .piece').count(), 1)
  assert.equal(await piece(p, 0).evaluate((n) => n.style.left), '25%')
  assert.ok(Math.abs((await center(piece(p, 0)))[1] - (box.y + box.height / 2)) < 2)
  await p.click('#undo')
  assert.equal(await p.locator('.piece').count(), 0)
  await p.click('#redo')
  const corner = piece(p, 0).locator('.resizeGrip')
  const [right, top] = await center(corner)
  await drag(p, corner, [right + 27, top - 20])
  assert.ok(Number(await p.inputValue('#size')) > 17)
  await p.click('#undo')
  assert.equal(await p.inputValue('#size'), '17')
  await p.click('#addWords')
  await p.fill('#signText', 'Treasure!')
  assert.equal(await piece(p, 1).innerText(), 'Treasure!')
  await p.locator('#playRule').click()
  await choose(p, '#actor', '0')
  await mode(p, 'drop').check()
  await p.locator('#targetPics button').click()
  await p.fill('#ruleText', 'You found it!')
  await audit(p)
  await p.click('#applyPlay')
  await p.click('#front')
  // A copied source still points to the same word token.
  await p.click('#duplicate')
  await p.click('#remove')
  await piece(p, 0).click()
  await p.click('#remove')
  assert.equal(await piece(p, 0).getAttribute('data-play'), null)
  await p.click('#undo')
  assert.equal(await piece(p, 1).getAttribute('data-play'), 'drop')
  await p.click('#preview')
  const f = p.frameLocator('iframe')
  await f.locator('.playBar').waitFor()
  await audit(p.frames()[1])
  const initial = await center(piece(f, 1))
  await drag(p, piece(f, 1), [initial[0], initial[1] - 80])
  assert.match(await f.locator('.playBar').innerText(), /Almost/)
  assert.deepEqual(await center(piece(f, 1)), initial)
  await piece(f, 1).press('Enter')
  await piece(f, 1).press('Escape')
  assert.equal(await f.locator('.held').count(), 0)
  await piece(f, 1).press('Enter')
  await piece(f, 0).press('Enter')
  assert.match(await f.locator('.playBar').innerText(), /You found it!/)
  await f.locator('#restart').click()
  await piece(f, 1).dragTo(piece(f, 0))
  assert.match(await f.locator('.playBar').innerText(), /You found it!/)
  await p.click('#edit')
  const project = await save(p, '#backup')
  await p.reload()
  await p.locator('#saved button').first().click()
  assert.equal(await piece(p, 1).getAttribute('data-play'), 'drop')
  await p.click('#back')
  await p.setInputFiles('#import', project)
  await piece(p, 1).waitFor()
  const exported = await save(p, '#export')
  const html = await readFile(exported, 'utf8')
  assert.ok(html.includes('Playroom Studio') && html.includes('MIT License'))
  assert.ok(html.includes('SIL OPEN FONT LICENSE'))
  assert.doesNotMatch(html, /"format":"playroom-connected"|Playroom starter artwork|function flowerParts/)
  const v = await open(375, pathToFileURL(exported).href)
  await v.locator('.piece').first().waitFor()
  if (engine === 'chromium') await touchDrag(v, piece(v, 1), piece(v, 0))
  else {
    await piece(v, 1).tap()
    await piece(v, 0).tap()
  }
  assert.match(await v.locator('.playBar').innerText(), /You found it!/)
  await v.close()
  console.log(
    'Drag from tray, grid, words, rules, layering, undo, keyboard, cancellation, saved project and offline touch passed'
  )
  // Free movement and snapping are separate from the maker grid.
  for (const m of ['free', 'grid']) {
    await p.click('#playRule')
    await choose(p, '#actor', '1')
    await mode(p, m).check()
    await p.click('#applyPlay')
    await p.click('#preview')
    await piece(f, 1).waitFor()
    const r = await f.locator('.paper').boundingBox()
    await drag(p, piece(f, 1), [r.x + r.width * 0.732, r.y + r.height * 0.5])
    const x = await piece(f, 1).evaluate((el) => parseFloat(el.style.left))
    assert.ok(Math.abs(x - (m === 'free' ? 73.2 : 75)) < 0.4, m + ' at ' + x)
    await piece(f, 1).press('ArrowLeft')
    await piece(f, 1).press('Enter')
    assert.ok(await piece(f, 1).evaluate((el, x) => parseFloat(el.style.left) < x, x))
    await f.locator('#restart').click()
    assert.equal(await piece(f, 1).evaluate((n) => n.style.left), '25%')
    await p.click('#edit')
  }
  await p.click('#playRule')
  await choose(p, '#actor', '1')
  await mode(p, 'drop').check()
  await choose(p, '#afterDrop', '+')
  await p.fill('#resultName', 'Secret cave')
  await p.click('#applyPlay')
  assert.equal(await p.inputValue('#heading'), 'Secret cave')
  await p.locator('#pages button').first().click()
  await p.click('#preview')
  await piece(f, 1).dragTo(piece(f, 0))
  assert.equal(await f.locator('h1').innerText(), 'Secret cave')
  await p.click('#edit')
  await p.click('#undo')
  assert.equal(await p.locator('#pages button').count(), 2)
  assert.equal(await piece(p, 1).getAttribute('data-play'), 'grid')
  await p.click('#back')
  await p.locator('[data-starter=orbit]').click()
  await p.check('#grid')
  await p.uncheck('#showDrawing')
  assert.ok(await p.locator('#picture').isHidden())
  await p.click('#preview')
  assert.doesNotMatch(
    await p.locator('iframe').getAttribute('srcdoc'),
    /"format":"playroom-connected"|Playroom starter artwork/
  )
  await p.click('#edit')
  await p.click('#undo')
  assert.ok(await p.locator('#picture').isVisible())
  await p.goto(new URL('index.html#remix/garden', entry).href)
  await p.locator('#remixNote').waitFor()
  await p.uncheck('#showDrawing')
  await p.click('#preview')
  await piece(f, 0).waitFor()
  // Hiding Bloom Box must still leave the drum machine's Clockwork in the site.
  const packed = await p.locator('iframe').getAttribute('srcdoc')
  assert.doesNotMatch(packed, /"garden":\{"format":"playroom-connected"/)
  assert.match(packed, /"gears":\{"format":"playroom-connected"/)
  assert.match(packed, /Playroom starter artwork/)
  assert.equal(await piece(f, 0).getAttribute('data-play'), null)
  await piece(f, 0).click()
  assert.equal(await f.locator('h1').innerText(), 'Pip')
  await p.click('#edit')
  await p.click('#pickDrawing')
  await p.click('[data-scene=garden]')
  await p.click('#preview')
  await f.locator('#slider').waitFor()
  assert.match(await p.locator('iframe').getAttribute('srcdoc'), /Playroom starter artwork/)
  await piece(f, 0).press('Enter')
  await f.locator('.landing').press('Enter')
  assert.equal(await f.locator('h1').innerText(), 'Pip')
  await p.close()
  console.log('Free movement, grid movement, keyboard, reset and starter visibility passed')
}
async function phone() {
  const p = await open(320, new URL('index.html#blank', entry).href)
  await p.tap('#playRule')
  await p.tap('#tryGame')
  await p.tap('#playRule')
  await audit(p)
  assert.ok(await p.locator('#rules').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
  await p.tap('#applyPlay')
  await p.tap('#preview')
  const f = p.frameLocator('iframe')
  await piece(f, 0).tap()
  await piece(f, 1).tap()
  assert.match(await f.locator('.playBar').innerText(), /Purrrrr/)
  await p.close()
  console.log('320px cat game and touch alternative passed')
}
try {
  await maker()
  await phone()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await rm(dir, { recursive: true, force: true })
}
