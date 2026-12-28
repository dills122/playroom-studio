// Play each hand-drawn site, follow a surprise into Remix, and edit real ink.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium, firefox, webkit } from 'playwright'

const engine = process.env.BROWSER || 'chromium'
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const gallery = new URL('gallery/index.html', entry).href
const browser = await { chromium, firefox, webkit }[engine].launch()
const errors = []
const keys = ['cow-ride', 'boo-berry', 'agent-sushi', 'moon-rescue', 'magic-snack', 'mystery-hatch']

async function play(p, key, touch) {
  const doc = p.frameLocator('iframe')
  const hit = (id) => doc.locator('#picture [data-key=' + id + ']')
  const press = (el) => touch ? el.tap() : el.click()
  const reply = async (id, text) => {
    await press(hit(id))
    assert.match(await doc.locator('#response').innerText(), text)
  }
  if (key === 'cow-ride' || key === 'agent-sushi') {
    await reply('dot1', key === 'cow-ride' ? /picking me up/ : /CHOMP/)
    await press(hit('dot2'))
  } else if (key === 'boo-berry') {
    await press(hit('dot1'))
    await doc.getByRole('heading', { name: 'The secret ghost disco' }).waitFor()
    await reply('dot1', /BOO-gie/)
  } else if (key === 'mystery-hatch') {
    const lid = hit('dot2')
    const before = await lid.boundingBox()
    if (touch) {
      await lid.tap()
      const board = doc.locator('.paper')
      const r = await board.boundingBox()
      await board.tap({ position: { x: r.width / 2, y: r.height * .07 } })
    } else {
      await lid.press('Enter')
      for (let i = 0; i < 7; i++) await lid.press('ArrowUp')
      await lid.press('Enter')
    }
    assert.ok((await lid.boundingBox()).y < before.y - before.height * .35)
    await press(doc.locator('#restart'))
    assert.ok(Math.abs((await lid.boundingBox()).y - before.y) < 1)
  } else if (touch) {
    await hit('dot1').tap()
    await hit('dot2').tap()
  } else {
    await hit('dot1').dragTo(hit('dot2'), { steps: 16 })
  }
}

async function check(width) {
  const touch = width < 600
  const p = await browser.newPage({
    viewport: { width, height: touch ? 740 : 860 }, hasTouch: touch, reducedMotion: 'reduce',
  })
  p.setDefaultTimeout(8000)
  p.on('pageerror', (e) => errors.push(e.stack || e.message))
  if (entry.startsWith('file:')) await p.context().setOffline(true)
  const click = (el) => touch ? el.tap() : el.click()
  await p.goto(gallery)
  await click(p.locator('[href="#scratch"]'))
  await p.waitForURL(gallery + '#scratch')
  const cards = p.locator('#scratchShelf article')
  assert.equal(await cards.count(), keys.length)
  assert.equal(await cards.locator('.layout').count(), 0)
  const doc = p.frameLocator('iframe')
  for (const key of keys) {
    const project = JSON.parse(await readFile(new URL('../gallery/' + key + '.playroom', import.meta.url)))
    delete project.studioNotice
    const [home, secret] = project.pages
    const card = p.locator('#card-' + key)
    assert.equal(await card.locator('h3').innerText(), home.title)
    assert.ok(await card.locator('.inkPreview path').count())
    const packed = await p.evaluate((k) => validate(window.StudioCollection[k].project), key)
    assert.deepEqual(packed, project)
    await click(card.locator('.play'))
    await doc.getByRole('heading', { name: home.title, exact: true }).waitFor()
    assert.ok(await p.locator('.bar').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
    await play(p, key, touch)
    const dest = secret || home
    await doc.getByRole('heading', { name: dest.title, exact: true }).waitFor()
    const path = key + (secret ? '/' + secret.id : '')
    await p.locator('#make[href$="/' + path + '"]').waitFor()
    if (touch) {
      await click(p.locator('#make'))
      await p.locator('#remixNote').waitFor()
      assert.equal(await p.inputValue('#heading'), dest.title)
      await click(p.locator('#remixNote a'))
      await p.locator('#scratchShelf').waitFor()
      assert.equal(new URL(p.url()).hash, '#scratch')
    } else {
      await p.locator('#leave').click()
      await p.waitForURL(gallery + '#scratch')
      await card.locator('.remix').click()
      await p.locator('#remixNote').waitFor()
      assert.equal(await p.inputValue('#heading'), home.title)
      await p.locator('#arrange').click()
      await p.locator('[data-mode=pen]').click()
      const paper = p.locator('#sketchScene')
      const marks = paper.locator('[data-layer=ink] path')
      const count = await marks.count()
      await paper.click({ position: { x: 18, y: 16 } })
      assert.equal(await marks.count(), count + 1)
      await p.locator('#sketchUse').click()
      const custom = 'Remixed ' + home.title
      await p.fill('#heading', custom)
      await p.locator('#status').getByText(/Saved here/).waitFor()
      await p.reload()
      await p.locator('#saved button').filter({ hasText: custom }).first().click()
      assert.equal(await p.locator('#picture [data-layer=ink] path').count(), count + 1)
      await p.goto(gallery + '#scratch')
      assert.deepEqual(await p.evaluate((k) => validate(window.StudioCollection[k].project), key), project)
    }
    console.log(engine, width, key, touch ? 'played and remixed on ' + dest.title : 'played, edited ink, reopened, original preserved')
  }
  await p.close()
}

try {
  await check(1280)
  await check(320)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
