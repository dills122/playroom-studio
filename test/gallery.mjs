import { strict as assert } from 'node:assert'
import { createRequire } from 'node:module'
import { readFile, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const engine = process.env.BROWSER || 'chromium'
const entry = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const gallery = new URL('gallery/index.html', entry).href
const browser = await { chromium, firefox, webkit }[engine].launch()
const tmp = await mkdtemp(join(tmpdir(), 'studio-gallery-'))
const errors = []
const projects = {}

// A drawing key or a picture number, followed by its expected destination.
// Each trip includes a retry or alternate choice and returns to the beginning.
const trips = {
  orbit: ['0>planet0 pip', '1>0 tink', '1 pip', '1>2 boo', '1>0 lil', '1>2 fizz', '1>0 badge', '0 home'],
  lift: ['0>item0 bakery', '0>1 prints', '1>0 wool', '0 guess', '2 fig', '1 guess', '1 nori', '1 home'],
  gears: ['0>item4 toast', '2>0 toast1', '2>0 toast2', '1>0 egg2', '0 home'],
  garden: [
    '0>item0 pip',
    '1>0 oops',
    '1 pip',
    '3>0 fireworks',
    '2 ziggy',
    '1>0 sparks',
    '2 luna',
    '2>0 orbit',
    '1 home',
  ],
  hive: [
    '0>item6 dragon',
    '1 dial-07',
    'item9 snow',
    '1 dial-10',
    'item12 magma',
    '2>0 aurora',
    '1 home',
    'item12 magma',
    '1>0 puff',
    '2>0 club',
    '0 home',
  ],
  tree: ['0>root rink', '0 skates', '2>1 cafe', '0 snacks', '2>1 magic', '0 glow', '2>1 bow', '1 home'],
}

async function open(width, url, touch = false) {
  const p = await browser.newPage({
    viewport: { width, height: width < 600 ? 760 : 820 },
    hasTouch: touch,
  })
  p.setDefaultTimeout(15000)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('request', (r) => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== new URL(entry).origin)
      errors.push(r.url())
  })
  if (url.startsWith('file:')) await p.context().setOffline(true)
  await p.goto(url)
  return p
}

async function audit(p, state) {
  if (engine !== 'chromium') return
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ path: axe })
  const issues = await p.evaluate(async () => {
    const result = await window.axe.run()
    return result.violations.map((v) => [v.id, ...v.nodes.map((n) => n.target)])
  })
  assert.deepEqual(issues, [], state + ' ' + JSON.stringify(issues))
}

async function layout(p) {
  await p.evaluate(() => document.fonts.ready)
  const results = await p.evaluate(() => {
    const issues = []
    for (const el of document.querySelectorAll(
      'article,article a,article h3,section h2,section > a,.sectionHead a,header a,header h1,footer'
    )) {
      const rect = el.getBoundingClientRect()
      if (rect.left < 0 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1)
        issues.push(el.textContent.slice(0, 30))
      if (el.matches('a') && rect.height < 43) issues.push('small target')
    }
    for (const cover of document.querySelectorAll('.cover')) {
      const r = cover.getBoundingClientRect()
      if (r.bottom > innerHeight) continue
      if (!document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('.play'))
        issues.push('dead cover')
    }
    return issues
  })
  assert.deepEqual(results, [], String(p.viewportSize().width) + 'px ' + results.join(', '))
}

async function checkShelf() {
  const p = await open(1366, entry)
  await p.locator('.shelfActions a').click()
  await p.locator('#card-tree img').waitFor()
  assert.equal(await p.locator('#shelf article').count(), 6)
  assert.equal(await p.locator('#scratchShelf article').count(), 6)
  await p.evaluate(() => Promise.all(Array.from(document.images, (img) => img.decode())))
  for (const key of Object.keys(trips)) {
    const project = JSON.parse(
      await readFile(new URL('../gallery/' + key + '.playroom', import.meta.url))
    )
    projects[key] = project
    assert.equal(
      await p.evaluate(
        ([key, expected]) => {
          const data = window.StudioCollection[key].project
          return JSON.stringify(validate(data)) === expected
        },
        [key, JSON.stringify(project)]
      ),
      true,
      'rebuild the gallery after changing ' + key
    )
    const reachable = new Set(['home'])
    for (const b of Object.values(project.buttons)) assert.ok(b.page, key + ' unused home button')
    // A bonus page can be reached through a quiz or a second drawing.
    // Walk actual destinations instead of counting shortcuts in All pages.
    const routes = new Map()
    for (const id of reachable) {
      const page = project.pages.find((q) => q.id === id)
      assert.ok(page, key + ' missing ' + id)
      const drawing = id === 'home' ? project : page.drawing
      const targets = [
        ...(page.plain ? [] : Object.values(drawing?.buttons || {})),
        ...page.art.filter((a) => !a.play || (a.play === 'drop' && a.target !== 'links')),
        ...(page.sections || []).filter((s) => s.kind === 'quiz'),
      ].map((item) => item.page).filter(Boolean)
      assert.ok(targets.length, key + ' dead end ' + id)
      for (const target of targets) reachable.add(target)
      routes.set(id, targets)
    }
    const back = new Set(['home'])
    for (const target of back)
      for (const [id, targets] of routes) if (targets.includes(target)) back.add(id)
    for (const { id } of project.pages) {
      assert.ok(reachable.has(id), key + ' unreachable ' + id)
      assert.ok(back.has(id), key + ' no route home from ' + id)
    }
  }
  await audit(p, 'gallery')
  for (const width of [1366, 1051, 921, 768, 651, 414, 375, 320]) {
    await p.setViewportSize({ width, height: 800 })
    await layout(p)
  }
  await p.locator('#card-orbit .play').press('Enter')
  const f = p.frameLocator('iframe')
  await f.locator('#slider').press('Escape')
  await p.locator('#player').waitFor({ state: 'hidden' })
  assert.equal(await p.locator('#card-orbit .play').evaluate((el) => el === document.activeElement), true)
  await p.close()
  console.log('Six starter remixes, all starter pages reachable, responsive gallery and keyboard return')
}

async function checkDrawing(f, key) {
  const covered = await f.locator('#site').evaluate((site) => {
    const dial = site.querySelector('input')
    const previous = dial.value
    function set(value) {
      dial.value = value
      dial.dispatchEvent(new Event('input'))
    }
    const blocked = []
    // Check the center of every illustrated target against the extra pictures.
    for (const value of [0, 25, 50, 75, 100]) {
      set(value)
      for (const node of site.querySelectorAll('.pr-hit')) {
        const r = node.getBoundingClientRect()
        const center = [r.left + r.width / 2, r.top + r.height / 2]
        for (const art of site.querySelectorAll('.piece[data-linked],.piece[data-play]')) {
          const a = art.getBoundingClientRect()
          if (center[0] > a.left && center[0] < a.right && center[1] > a.top && center[1] < a.bottom)
            blocked.push([value, node.dataset.key])
        }
      }
    }
    set(previous)
    return blocked
  })
  assert.deepEqual(covered, [], key + ' ' + JSON.stringify(covered))
}

async function move(f, target, touch) {
  const choose = (el) => (touch ? el.tap() : el.click())
  const [piece, goal] = target
    .split('>')
    .map((token) =>
      f.locator(
        /^\d+$/.test(token)
          ? '.piece[data-index="' + token + '"]'
          : '.pr-hit[data-key="' + token + '"]'
      )
    )
  if (goal && !touch) await piece.dragTo(goal)
  else {
    await choose(piece)
    if (goal) {
      assert.ok(await goal.evaluate((el) => el.classList.contains('landing')))
      await choose(goal)
    }
  }
}

// Start on a linked page, follow a quiz to a new scene and remix where we stop.
// The numbers after "answer" are zero-based, just like picture indices.
const bonus = {
  orbit: ['badge', 'answer2 last-lift', '0>item2 postcard'],
  lift: ['nori', '0 night', 'answer1 glow', '0>1 dawn'],
  gears: [
    'toast0',
    'answer1 rink',
    '0>1 rink',
    '3 flight',
    '0>planet3 flight',
    '2 dive',
    '3 vault',
    'answer1 podium',
  ],
  garden: ['orbit', 'answer1 mixer', 'item1 check', '0 mixer', 'item12 fig', '2>0 poster'],
  hive: ['club', 'answer1 radio', 'item0 birds', '0 radio', 'item4 ribbit', '2>0 duet'],
  tree: ['bow', 'answer1 wire', '0>item2 jump', '0>1 icing', '0 jump', '0>2 flash'],
}
async function playBonus() {
  for (const [key, [start, ...steps]] of Object.entries(bonus)) {
    const p = await open(375, gallery + '#' + key + '/' + start, true)
    const f = p.frameLocator('iframe')
    const find = (id) => projects[key].pages.find((q) => q.id === id)
    let current = find(start)
    assert.equal(await f.locator('h1').innerText(), current.title)
    for (const step of steps) {
      const [action, id] = step.split(' ')
      if (current.drawing) await checkDrawing(f, key + '/' + current.id)
      if (action.startsWith('answer')) {
        await f.locator('.activities').tap()
        const cards = f.locator('.flipCard')
        if (await cards.count()) {
          await cards.first().tap()
          assert.equal(await cards.first().locator('.flipHint').innerText(), '↶ Flip back')
        }
        const answers = f.locator('.answers button')
        const next = f.locator('.quiz .green')
        const right = Number(action.slice(6))
        await answers.nth(right ? 0 : 1).tap()
        assert.equal(await next.isVisible(), false)
        await answers.nth(right).tap()
        await next.tap()
      } else await move(f, action, true)
      if (id === current.id) await f.locator('.piece.landed').waitFor()
      current = find(id)
      assert.equal(await f.locator('h1').innerText(), current.title, key + ' → ' + step)
      await p.locator('#make[href$="/' + key + '/' + id + '"]').waitFor()
    }
    await p.locator('#make').tap()
    await p.locator('#remixNote').waitFor()
    assert.equal(await p.inputValue('#heading'), current.title)
    assert.equal(await p.locator('#pages button').count(), projects[key].pages.length + 1)
    await p.fill('#heading', 'My ending')
    await p.locator('#preview').tap()
    assert.equal(await f.locator('h1').innerText(), 'My ending')
    await p.close()
    console.log(key, 'bonus route and remix on', current.title)
  }
}

async function play(width) {
  const touch = width < 600
  const p = await open(width, gallery, touch)
  const choose = (el) => (touch ? el.tap() : el.click())
  for (const [key, steps] of Object.entries(trips)) {
    const project = projects[key]
    const find = (id) => project.pages.find((q) => q.id === id)
    await choose(p.locator('#card-' + key + ' .play'))
    const f = p.frameLocator('iframe')
    await f.locator('#picture .pr-hit').first().waitFor()
    assert.equal(await f.locator('h1').innerText(), find('home').title)
    const dial = f.locator('#slider')
    assert.ok(await dial.evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight))
    await dial.press('ArrowRight')
    assert.equal(await f.locator('output').innerText(), String(project.value + 1))
    await checkDrawing(f, key)
    if (!touch && key === 'orbit') await audit(p, 'player')
    for (const step of steps) {
      const [target, id] = step.split(' ')
      await move(f, target, touch)
      assert.equal(await f.locator('h1').innerText(), find(id).title, key + ' → ' + step)
      assert.ok(await f.locator('body').evaluate((el) => el.scrollWidth <= innerWidth + 1))
    }
    await choose(f.locator('nav summary'))
    assert.equal(
      await f.locator('nav button').count(),
      project.pages.filter((page) => !page.unlisted).length
    )
    if (key === 'hive') {
      for (const name of ['Inside!', 'Second lock'])
        assert.equal(await f.locator('nav').getByText(name, { exact: true }).count(), 0)
    }
    await choose(p.locator('#leave'))
    console.log(width, key, '→', steps.map((s) => s.split(' ')[1]).join(' → '))
  }
  await p.locator('header a').click()
  await p.locator('#starters .pick').first().waitFor()
  assert.equal(
    await p.evaluate(async () => (await storeSite()).length),
    0,
    'playing must not save a project'
  )
  await p.close()
}

async function remix() {
  const p = await open(1180, gallery)
  for (const [i, key] of Object.keys(trips).entries()) {
    const project = projects[key],
      name = project.pages[0].title
    if (i % 2 === 0) {
      await p.goto(gallery + '#' + key)
      await p.frameLocator('iframe').locator('#slider').press('Home')
      await p.locator('#make').click()
    } else await p.locator('#card-' + key + ' .remix').click()
    await p.locator('#remixNote').waitFor()
    assert.equal(await p.inputValue('#heading'), name)
    assert.equal(await p.inputValue('#dial'), String(project.value))
    assert.equal(await p.locator('#pages button').count(), project.pages.length + 1)
    const custom = 'My ' + name
    await p.fill('#heading', custom)
    await p
      .locator('#status')
      .getByText(/Saved here/)
      .waitFor()
    await p.locator('#preview').click()
    const f = p.frameLocator('iframe')
    await f.locator('#slider').waitFor()
    assert.equal(await f.locator('h1').innerText(), custom)
    await f.locator('.piece').first().click()
    await f.locator('.pr-hit.landing').click()
    const dest = project.pages.find((page) => page.id === project.pages[0].art[0].page)
    assert.equal(await f.locator('h1').innerText(), dest.title)
    await p.locator('#edit').click()
    await p.reload()
    await p.locator('#saved button').filter({ hasText: custom }).click()
    assert.equal(await p.inputValue('#heading'), custom)
    assert.equal(await p.locator('#remixNote').isVisible(), false)
    if (key === 'orbit') {
      await p.locator('#save').click()
      const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('#export').click()])
      const path = join(tmp, dl.suggestedFilename())
      await dl.saveAs(path)
      const site = await open(375, pathToFileURL(path).href, true)
      await site.locator('.pr-hit[data-key=planet0]').tap()
      await site.locator('.piece[data-index="1"]').tap()
      await site.locator('.piece[data-index="2"]').tap()
      assert.equal(await site.locator('h1').innerText(), 'Boo')
      await site.close()
      await p.locator('#copies [data-close]').click()
    }
    assert.equal(await p.evaluate(async () => (await storeSite()).length), i + 1)
    await p.locator('#back').click()
    await p.locator('.shelfActions a').click()
    await p.locator('#card-' + key).waitFor()
    assert.equal(await p.locator('#card-' + key + ' h3').innerText(), name)
    console.log(key, 'edited, previewed, reloaded and original preserved')
  }
  await p.locator('#card-orbit .remix').click()
  await p.locator('#remixNote').waitFor()
  assert.equal(await p.inputValue('#heading'), 'Moon Mail')
  await p.locator('#remixNote a').click()
  await p.locator('#card-tree').waitFor()
  assert.equal(await p.evaluate(async () => (await storeSite()).length), 7)
  await p.close()
}
try {
  await checkShelf()
  await play(1366)
  await play(375)
  await playBonus()
  await remix()
  assert.deepEqual(errors, [])
  console.log(engine, 'gallery checks passed')
} finally {
  await browser.close()
  await rm(tmp, { recursive: true, force: true })
}
