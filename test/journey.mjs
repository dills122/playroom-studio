import { choose } from './choose.mjs'
import { strict as assert } from 'node:assert'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, webkit, firefox } from 'playwright'

const browser = await { chromium, webkit, firefox }[process.env.BROWSER || 'chromium'].launch()
const url = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const tmp = await mkdtemp(join(tmpdir(), 'playroom-'))
const studioLicense = await readFile(new URL('../LICENSE', import.meta.url), 'utf8')
const errors = []
const watch = (p) => {
  p.setDefaultTimeout(15000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('request', (r) => {
    if (!/^(file:|data:|blob:|about:|http:\/\/127\.0\.0\.1:)/.test(r.url())) errors.push(r.url())
  })
  return p
}
async function download(p, id) {
  const [download] = await Promise.all([p.waitForEvent('download'), p.locator(id).click()])
  const path = join(tmp, download.suggestedFilename())
  await download.saveAs(path)
  return path
}
async function slide(p, value) {
  const slider = p.locator('input[type=range]').first()
  await slider.focus()
  await slider.press(value ? 'End' : 'Home')
  assert.equal(await slider.inputValue(), String(value))
}
async function wide(p, yes = true) {
  await p.locator('#picture').waitFor()
  const drawing = p.locator('#picture .pr-drawing')
  await drawing.evaluate(
    (el, w) =>
      new Promise((resolve, reject) => {
        const start = performance.now()
        function check() {
          if (el.style.width === w + 'px') resolve()
          else if (performance.now() - start > 2500)
            reject(Error('Frame width ' + el.style.width + ' expected ' + w))
          else requestAnimationFrame(check)
        }
        check()
      }),
    yes ? 1000 : 520
  )
}
async function checkLayout(p) {
  const errors = await p.evaluate(() => {
    const results = []
    for (const el of document.querySelectorAll(
      'main:not([hidden]),#page,#tools,.toolbar,body,dialog[open],#site,button:not(.pr-hit,.piece)'
    )) {
      if (el.scrollWidth > el.clientWidth + 1)
        results.push(el.id || el.className || el.textContent.slice(0, 20))
    }
    if (document.documentElement.scrollWidth > innerWidth) results.push('page')
    return results
  })
  assert.deepEqual(errors, [])
}
async function drag(p, el, dx, dy) {
  const r = await el.boundingBox()
  const x = r.x + r.width / 2,
    y = r.y + r.height / 2
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x + dx, y + dy, { steps: 6 })
  await p.mouse.up()
}
async function run() {
  const p = watch(await browser.newPage({ viewport: { width: 1280, height: 800 } }))
  const hit = (root, key) => root.locator('#picture [data-key="' + key + '"]')
  const at = (key) => hit(p, key)
  const preview = p.frameLocator('iframe')
  await p.goto(url)
  assert.equal(await p.locator('#starters button.pick').count(), 6)
  const scenes = ['orbit', 'lift', 'gears', 'garden', 'hive', 'tree']
  const targets = ['planet0', 'item0', 'item14', 'item0', 'item0', 'leaf0']
  let saved
  for (const [i, s] of scenes.entries()) {
    const key = targets[i]
    console.log('Testing', s)
    await p.locator('[data-starter="' + s + '"]').click()
    await wide(p)
    const name = s === 'orbit' ? 'Nova’s sketchbook' : 'Remix ' + s
    await p.fill('#heading', name)
    const greeting = 'A drawing & a story </script> <b>in space</b>'
    await p.fill('#writing', greeting)
    await p.getByRole('button', { name: 'Peach', exact: true }).click()
    await p.getByRole('button', { name: 'Add Star', exact: true }).click()
    const star = p.locator('#pieces .piece')
    const before = await star.getAttribute('style')
    await drag(p, star, 50, -20)
    assert.notEqual(await star.getAttribute('style'), before)
    await p.click('#undo')
    assert.equal(await star.getAttribute('style'), before)
    await p.click('#redo')
    assert.notEqual(await star.getAttribute('style'), before)
    await p.click('#remove')
    await slide(p, 0)
    const measure = () =>
      p
        .locator('#picture')
        .evaluate((el) =>
          [...el.querySelectorAll('[data-layer]')].map((x) => x.style.transform).join(' ')
        )
    const zero = await measure()
    await slide(p, 100)
    assert.notEqual(await measure(), zero)
    await slide(p, 0)
    await p.locator('#dial').press('ArrowRight')
    const first = await at(key).boundingBox()
    await at(key).click()
    assert.equal(await p.inputValue('#which'), key)
    await p.getByRole('button', { name: 'Move right' }).click()
    assert.ok((await at(key).boundingBox()).x > first.x + 1)
    if (i === 0) {
      await drag(p, at(key), 14, 13)
      assert.ok((await at(key).boundingBox()).y > first.y + 6)
    }
    await p.fill('#label', 'Art')
    if (i % 2 === 0) await p.click('#connect')
    else await p.getByRole('button', { name: '＋ Page' }).click()
    await p.fill('#newName', 'Drawings')
    await p.click('#newForm .green')
    await p.fill('#heading', 'My drawings')
    await p.fill('#writing', 'I drew a comet.')
    await p.getByRole('button', { name: 'Add Comet', exact: true }).click()
    await p.getByRole('button', { name: 'Move left' }).click()
    if (!i) {
      const file = await p.evaluate(() => {
        const c = document.createElement('canvas')
        c.width = 180
        c.height = 130
        const pen = c.getContext('2d')
        pen.fillStyle = 'red'
        pen.fillRect(0, 0, 180, 130)
        return c.toDataURL().split(',')[1]
      })
      await p.setInputFiles('#photo', {
        name: 'test.png',
        mimeType: 'image/png',
        buffer: Buffer.from(file, 'base64'),
      })
      await p.fill('#description', 'A red rectangle')
      assert.equal(await p.locator('#pieces img').count(), 1)
    }
    await p.locator('#pages button').first().click()
    if (i % 2) {
      await at(key).click()
      await choose(p, '#go', { label: 'My drawings' })
    }
    await p.click('#preview')
    await wide(preview)
    assert.equal(await preview.locator('#words').textContent(), greeting)
    await hit(preview, key).click()
    assert.equal(await preview.locator('h1').textContent(), 'My drawings')
    await preview.getByRole('button', { name: 'Home', exact: true }).click()
    await p.click('#phone')
    await wide(preview, false)
    if (s === 'gears') {
      assert.equal(await hit(preview, key).count(), 0)
      await preview.locator('summary').click()
      await preview.locator('#choices button').last().click()
    } else await hit(preview, key).click()
    assert.equal(await preview.locator('h1').textContent(), 'My drawings')
    await p.click('#edit')
    await p.getByText('Saved here ✓').waitFor()
    await p.reload()
    await p.locator('#saved button').filter({ hasText: name }).first().click()
    assert.equal(await p.inputValue('#heading'), name)
    assert.equal(await p.inputValue('#dial'), '1')
    assert.equal(await p.getAttribute('#page', 'data-theme'), 'Peach')
    await p.click('#save')
    const backup = await download(p, '#backup')
    const { studioNotice } = JSON.parse(await readFile(backup, 'utf8'))
    assert.ok(studioNotice.includes('Playroom Studio') && studioNotice.includes(studioLicense.trim()))
    if (!i) saved = backup
    const site = await download(p, '#export')
    const html = await readFile(site, 'utf8')
    assert.ok(html.includes(studioNotice))
    assert.ok(html.includes('SIL OPEN FONT LICENSE') && html.includes('Playroom connected layout engine'))
    assert.ok(html.includes('Playroom starter artwork') && html.includes('playroom-connected'))
    assert.ok(html.includes('Your own content is outside this license.'))
    assert.equal(html.includes('data-starter='), false)
    const visitor = watch(await browser.newPage())
    await visitor.context().setOffline(true)
    await visitor.goto(pathToFileURL(site).href)
    await wide(visitor)
    assert.equal(await visitor.locator('h1').textContent(), name)
    assert.equal(await visitor.locator('#words').textContent(), greeting)
    await hit(visitor, key).press('Enter')
    assert.equal(await visitor.locator('#words').textContent(), 'I drew a comet.')
    assert.equal(await visitor.locator('#pieces svg').count(), 1)
    if (!i)
      assert.ok(
        await visitor
          .getByAltText('A red rectangle')
          .evaluate((img) => img.complete && img.naturalWidth > 0)
      )
    await visitor.getByRole('button', { name: 'Home', exact: true }).click()
    await visitor.setViewportSize({ width: 320, height: 720 })
    await wide(visitor, false)
    await slide(visitor, 100)
    await checkLayout(visitor)
    await visitor.close()
    await p.click('#copies [data-close]')
    await p.click('#back')
    await p.locator('#recent').waitFor()
  }
  const touch = watch(await browser.newPage({ hasTouch: true, viewport: { width: 375, height: 812 } }))
  await touch.goto(url)
  await touch.setInputFiles('#import', saved)
  await wide(touch, false)
  assert.equal(await touch.inputValue('#heading'), 'Nova’s sketchbook')
  await hit(touch, 'planet0').tap()
  assert.equal(await touch.locator('#go option:checked').textContent(), 'My drawings')
  await touch.getByRole('button', { name: 'Move down' }).tap()
  for (const width of [320, 375, 414, 768]) {
    await touch.setViewportSize({ width, height: 810 })
    await wide(touch, width === 768)
    await checkLayout(touch)
  }
  await touch.locator('#preview').tap()
  await hit(touch.frameLocator('iframe'), 'planet0').tap()
  assert.equal(await touch.frameLocator('iframe').locator('h1').textContent(), 'My drawings')
  await touch.locator('#edit').tap()

  await touch.locator('#pages button').nth(1).tap()
  await touch.locator('#removePage').tap()
  assert.equal(await touch.locator('#pages button').count(), 2)
  await touch.locator('#undo').tap()
  assert.equal(await touch.locator('#pages button').count(), 3)
  await touch.locator('#back').tap()
  await touch.setInputFiles('#import', {
    name: 'broken.playroom',
    mimeType: 'application/octet-stream',
    buffer: Buffer.from('{}'),
  })
  await touch.locator('#notice').waitFor()
  await touch.locator('#notice button').click()
  assert.equal(await touch.locator('#saved button').count(), 1)

  await touch.locator('#saved button').first().tap()
  await touch.locator('#save').tap()
  await touch.locator('#forget').tap()
  await touch.locator('#confirm').tap()
  await touch.locator('#shelf').waitFor()
  assert.equal(await touch.locator('#saved button').count(), 0)
  await touch.close()

  const blocked = watch(await browser.newPage())
  await blocked.addInitScript(() => Object.defineProperty(window, 'indexedDB', { value: undefined }))
  await blocked.goto(url)
  await blocked.locator('[data-starter=orbit]').click()
  await blocked.getByText('Save a file now').waitFor()
  await blocked.locator('#save').click()
  assert.ok((await blocked.locator('#saveInfo').textContent()).includes('failed'))
  await download(blocked, '#backup')
  await blocked.close()

  const guide = watch(await browser.newPage())
  await guide.goto(new URL('research/index.html', url).href)
  for (const width of [320, 375, 414, 768, 1280]) {
    await guide.setViewportSize({ width, height: 820 })
    await guide.locator('#cards button').first().click()
    for (let i = 0; i < 9; i++) {
      await checkLayout(guide)
      assert.ok((await guide.locator('#entry a[href^="https:"]').count()) >= 2)
      await guide.keyboard.press('ArrowRight')
    }
    await guide.keyboard.press('Escape')
  }
  await guide.locator('[data-tag=Link]').click()
  assert.equal(await guide.locator('#cards button').count(), 6)
  await guide.close()
  await p.close()
  assert.deepEqual(errors, [])
  console.log('All six journeys, recovery, touch, narrow frames and offline files passed.')
}
try {
  await run()
} finally {
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
