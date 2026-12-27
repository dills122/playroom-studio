import { choose } from './choose.mjs'
// Reproduce the issues from the guided Studio walkthroughs in isolated profiles.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium, firefox, webkit } from 'playwright'
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const engine = process.env.BROWSER || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch()
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const errors = []
async function open(path = '', extra = {}) {
  const p = await browser.newPage({ viewport: { width: 1280, height: 780 }, ...extra })
  p.setDefaultTimeout(15000)
  p.on('pageerror', (error) => errors.push(error.message))
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(entry).origin)
      errors.push(r.url())
  })
  await p.goto(new URL(path || entry, entry).href)
  await p.evaluate(() => document.fonts.ready)
  return p
}
async function audit(p, screen) {
  if (engine !== 'chromium') return
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ path: axe })
  const issues = await p.evaluate(async () => {
    const r = await window.axe.run()
    return r.violations.map((v) => [v.id, v.impact, v.nodes.map((n) => n.target)])
  })
  console.log('Accessibility scan:', screen, issues.length, 'violations')
  if (issues.length) errors.push([screen, issues])
}
async function keys() {
  const p = await open()
  const press = (key) => p.keyboard.press(key)
  const focused = (selector) => p.evaluate((s) => document.activeElement.matches(s), selector)
  const tabTo = async (selector, limit, reverse = false) => {
    for (let i = 0; i <= limit; i++) {
      if (await focused(selector)) return i
      if (i === limit) break
      await press(reverse ? 'Shift+Tab' : 'Tab')
    }
    const stopped = await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120))
    throw Error('Could not reach ' + selector + ' within ' + limit + ' tabs. Stopped at ' + stopped)
  }
  await audit(p, 'starter shelf')
  await tabTo('[data-starter=gears]', 8)
  await press('Enter')
  await tabTo('#heading', 10)
  await p.keyboard.insertText('The small robot shop')
  await press('Tab')
  assert.ok(await focused('#writing'))
  for (const control of ['#grid', '#showDrawing', '#arrange', '#pickDrawing', '#playRule']) {
    await press('Tab')
    assert.ok(await focused(control))
  }
  await press('Tab')
  assert.ok(await focused('#picture [data-key=item0]'))
  await press('Enter')
  assert.ok(await focused('#label'))
  await press('Escape')
  assert.ok(await focused('#picture [data-key=item0]'))
  await press('Enter')
  const tabs = await tabTo('#connect', 2)
  console.log('Tabs from activating a gear to making a page:', tabs)
  await audit(p, 'link controls')
  await press('Enter')
  await tabTo('#newName', 1)
  const original = await p.inputValue('#linkWords')
  await audit(p, 'make page')
  await p.keyboard.insertText('My inventions')
  await press('Enter')
  await tabTo('#writing', 1)
  await p.keyboard.insertText('A robot that finds lost pencils.')
  await audit(p, 'new page')
  await tabTo('#preview', 9, true)
  await press('Enter')
  const frame = p.frameLocator('iframe')
  assert.equal(await frame.locator('h1').textContent(), 'My inventions')
  await audit(p.frames()[1], 'preview')
  await press('Enter')
  await tabTo('#save', 2, true)
  await press('Enter')
  await audit(p, 'save choices')
  await press('Escape')
  await tabTo('#back', 5, true)
  await press('Enter')
  await p.locator('#saved button').waitFor()
  await tabTo('#saved button', 4)
  await press('Enter')
  await p.locator('#heading').waitFor()
  assert.equal(await p.inputValue('#heading'), 'My inventions')
  await p.locator('#pages button').first().click()
  assert.equal(await p.inputValue('#heading'), 'The small robot shop')
  assert.equal(await p.locator('#pages button').nth(1).textContent(), 'My inventions')
  assert.equal(await p.locator('#picture [data-key=item0]').textContent(), original)
  await p.close()
}
async function visible(p, el) {
  const pos = await el.boundingBox()
  assert.ok(
    pos && pos.y >= -1 && pos.y + pos.height <= p.viewportSize().height + 1,
    'off-screen ' + JSON.stringify(pos)
  )
  return pos
}
async function touch(width, height) {
  const p = await open('', {
    viewport: { width, height },
    hasTouch: true,
    ...(engine === 'firefox' ? {} : { isMobile: true }),
  })
  const tap = (s) => p.locator(s).tap()
  await tap('[data-starter=orbit]')
  await tap('#stickers button:first-child')
  const stamp = p.locator('#pieces .piece').first()
  const pos = await visible(p, stamp)
  await visible(p, p.locator('#arrows'))
  await tap('#arrows [aria-label="Move right"]')
  await p.waitForFunction(
    (x) => document.querySelector('#pieces .piece').getBoundingClientRect().x > x + 2,
    pos.x
  )
  await visible(p, stamp)
  await tap('#picture [data-key=planet0]')
  await visible(p, p.locator('#picture [data-key=planet0]'))
  await visible(p, p.locator('#linkShortcut'))
  await audit(p, 'phone ' + width + 'px')
  await tap('#linkShortcut')
  if (!(await p.locator('#add').isVisible())) await tap('#connect')
  await p.fill('#newName', 'Shop')
  await tap('#newForm .green')
  await tap('#stickers button:nth-child(3)')
  await visible(p, stamp)
  await tap('#arrows [aria-label="Move right"]')
  await visible(p, stamp)
  await visible(p, p.locator('#nearbyChoice'))
  await choose(p, '#nearby', '+')
  await p.fill('#newName', 'Shop')
  await tap('#newForm .green')
  assert.equal(await p.locator('#pages button').nth(2).textContent(), 'Shop (2)')
  await tap('#pages button:nth-child(2)')
  await tap('#preview')
  const preview = p.frameLocator('iframe')
  await preview.locator('#pieces button').tap()
  assert.equal(await preview.locator('nav [aria-current]').textContent(), 'Shop (2)')
  await tap('#edit')
  await tap('#pages button:nth-child(3)')
  await tap('#removePage')
  await tap('#pages button:nth-child(2)')
  assert.equal(await p.locator('#artLink').inputValue(), '')
  await tap('#undo')
  await tap('#pages button:nth-child(2)')
  assert.equal(await p.locator('#artLink option:checked').textContent(), 'Shop (2)')
  await p.reload()
  await tap('#saved button:first-child')
  await tap('#pages button:nth-child(2)')
  assert.equal(await p.locator('#artLink option:checked').textContent(), 'Shop (2)')
  console.log('Touch editing, links, duplicate names, removal, undo and recovery:', width, height)
  await p.close()
}
async function story() {
  const p = await open('examples/Midnight-Garden.html')
  await p.context().setOffline(true)
  for (const [width, i, name] of [
    [375, 0, 'Comet express'],
    [1024, 1, 'Rainbow rescue'],
  ]) {
    await p.setViewportSize({ width, height: 800 })
    await p.locator('[data-key=item3]').click()
    await audit(p, 'story choices ' + width + 'px')
    await p.locator('#pieces button').nth(i).press('Enter')
    assert.equal(await p.locator('h1').textContent(), name)
    await p.goBack()
    await p.locator('h1').filter({ hasText: 'The call' }).waitFor()
    await p.goForward()
    await p.locator('h1').filter({ hasText: name }).waitFor()
    await p.locator('#pieces button').click()
    assert.equal(await p.locator('h1').textContent(), 'The Midnight Garden')
  }
  await p.close()
}
async function remix() {
  const p = await open('#remix-garden')
  await p.locator('#pages').getByText('The call', { exact: true }).click()
  await p.fill('#writing', 'Follow the comet')
  await p.click('#preview')
  const preview = p.frameLocator('iframe')
  await preview.locator('#pieces button').first().click()
  assert.equal(await preview.locator('h1').textContent(), 'Comet express')
  // The history step belongs to the frame. The editor document stays loaded.
  await p.evaluate(() => history.back())
  await preview.locator('h1').filter({ hasText: 'The call' }).waitFor()
  assert.equal(await preview.locator('#words').textContent(), 'Follow the comet')
  await preview.locator('h1').press('Escape')
  await p.locator('#editor').waitFor()
  await p.click('#back')
  await p.locator('#saved button').first().waitFor()
  await p.click('#remix')
  await p.locator('#pages').getByText('The call', { exact: true }).click()
  assert.notEqual(await p.inputValue('#writing'), 'Follow the comet')
  await p.click('#back')
  await p.locator('#saved button').nth(1).waitFor()
  // A link opened in a tab that already has Studio only changes the fragment.
  await p.goto(new URL('#remix-garden', entry).href)
  await p.locator('#pages').getByText('The call', { exact: true }).waitFor()
  await p.close()
}
async function dragTest() {
  const p = await open('', { viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true })
  await p.locator('[data-starter=lift]').tap()
  await p.getByRole('button', { name: 'Add Cat', exact: true }).tap()
  const overlapping = await p.evaluate(() => {
    const a = document.querySelector('.piece').getBoundingClientRect()
    return [...document.querySelectorAll('#picture .pr-hit')].some((hit) => {
      const b = hit.getBoundingClientRect()
      return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
    })
  })
  assert.equal(overlapping, false, 'Sticker covered a car')
  // Send a continuous gesture to exercise implicit capture on the touched child.
  const cdp = await p.context().newCDPSession(p)
  for (const target of ['#pieces .piece', '#picture [data-key=item0]']) {
    const el = p.locator(target)
    await el.scrollIntoViewIfNeeded()
    const a = await el.boundingBox()
    const x = a.x + a.width / 2,
      y = a.y + a.height / 2
    const dx = x > 170 ? -54 : 62,
      dy = y > 210 ? -60 : 60
    for (let step = 0; step <= 10; step++)
      await cdp.send('Input.dispatchTouchEvent', {
        type: step ? 'touchMove' : 'touchStart',
        touchPoints: [{ x: x + (dx * step) / 10, y: y + (dy * step) / 10 }],
      })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    const end = await el.boundingBox()
    assert.ok(
      Math.abs(end.x - a.x - dx) < 2 && Math.abs(end.y - a.y - dy) < 2,
      target + ' did not follow the finger'
    )
    console.log(target, 'moved', Math.round(end.x - a.x), Math.round(end.y - a.y))
  }
  await p.close()
}
async function collage() {
  const p = await open()
  await p.click('[data-starter=tree]')
  await p.click('#picture [data-key=leaf3]')
  await p.click('#connect')
  await p.fill('#newName', 'Rocket Cat')
  await p.click('#newForm .green')
  await p.getByRole('button', { name: 'Add Cat', exact: true }).click()
  await p.locator('#size').fill('35')
  for (const name of ['Comet', 'Saturn'])
    await p.getByRole('button', { name: 'Add ' + name, exact: true }).click()
  const pieces = await p
    .locator('#pieces button')
    .evaluateAll((list) => list.map((item) => item.getBoundingClientRect().toJSON()))
  for (let i = 0; i < pieces.length; i++)
    for (const b of pieces.slice(i + 1)) {
      const a = pieces[i]
      assert.ok(
        a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom,
        'New stickers should be separate'
      )
    }
  await p.click('#preview')
  const frame = p.frameLocator('iframe')
  await frame.locator('nav button').first().click()
  const leaf = frame.locator('[data-key=leaf3]')
  assert.equal(await leaf.textContent(), 'Sketch')
  await leaf.click()
  assert.equal(await frame.locator('h1').textContent(), 'Rocket Cat')
  await p.click('#edit')
  for (let n = 0; n < 3; n++) await p.click('#remove')
  await p.getByRole('button', { name: 'Add Flower', exact: true }).click()
  await p.locator('#artLinkChoice').press('Control+z')
  assert.ok(await p.locator('#redo').evaluate((el) => document.activeElement === el))
  await p.close()
}
try {
  await keys()
  if (engine === 'chromium') await dragTest()
  await touch(375, 667)
  await touch(320, 568)
  await story()
  await remix()
  await collage()
  assert.deepEqual(errors, [])
  console.log(engine, 'usability regression checks passed')
} finally {
  await browser.close()
}
