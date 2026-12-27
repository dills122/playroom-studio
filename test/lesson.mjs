import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium, firefox, webkit } from 'playwright'
import { choose } from './choose.mjs'

const engine = process.env.BROWSER || 'chromium'
const base = process.env.STUDIO_URL || new URL('../index.html', import.meta.url).href
const browser = await { chromium, firefox, webkit }[engine].launch()
const p = await browser.newPage({ reducedMotion: 'reduce' })
p.setDefaultTimeout(10000)
const errors = []
p.on('pageerror', (error) => errors.push(error.message))
p.on('response', (response) => {
  if (response.status() >= 400) errors.push(response.url() + ' ' + response.status())
})
if (base.startsWith('file:')) await p.context().setOffline(true)

try {
  const sheet = await readFile(new URL('../learn/Secret-Door.pdf', import.meta.url))
  assert.equal(sheet.subarray(0, 5).toString(), '%PDF-')
  assert.ok(!sheet.includes('file:///'))
  await p.goto(base)
  await p.getByRole('link', { name: 'Classroom activity' }).click()
  const example = p.frameLocator('iframe')
  await example.locator('#pieces button').press('Enter')
  assert.equal(await example.locator('h1').innerText(), 'The attic')
  await example.getByRole('button', { name: 'Home', exact: true }).click()
  assert.equal(await example.locator('h1').innerText(), 'Where’s Miso?')
  for (const width of [320, 390, 768, 1280]) {
    await p.setViewportSize({ width, height: 880 })
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  }
  await p.getByRole('link', { name: 'Remix Miso' }).click()
  await p.locator('#pages button').nth(1).click()
  await p.fill('#heading', 'Observatory')
  await p.locator('#pages button').first().click()
  await p.click('#preview')
  const f = p.frameLocator('iframe')
  assert.equal(await f.locator('nav button').count(), 1)
  await f.locator('#pieces button').click()
  assert.equal(await f.locator('h1').innerText(), 'Observatory')

  await p.goto(new URL('learn/index.html', base).href)
  await p.getByRole('link', { name: 'Start blank' }).click()
  await p.fill('#heading', 'A hidden door')
  await p.fill('#writing', 'Find the five points.')
  for (const kind of ['Heart', 'Cat', 'Star']) await p.click('[aria-label="Add ' + kind + '"]')
  await choose(p, '#artLink', '+')
  await p.fill('#newName', 'Surprise')
  await p.check('#newSecret')
  await p.click('#newForm .green')
  await p.fill('#writing', 'You made it!')
  await p.locator('#pages button').first().click()
  await p.click('#preview')
  await p.click('#phone')
  await f.locator('#pieces button').press('Enter')
  assert.equal(await f.locator('#words').innerText(), 'You made it!')
  await f.locator('nav button').click()
  assert.equal(await f.locator('h1').innerText(), 'A hidden door')
  await p.click('#edit')
  await p.click('#save')
  const [file] = await Promise.all([p.waitForEvent('download'), p.click('#backup')])
  const data = JSON.parse(await readFile(await file.path(), 'utf8'))
  const [home, door] = data.pages
  assert.equal(home.art.find((a) => a.kind === 'Star').page, door.id)
  assert.ok(door.unlisted && home.plain)
  assert.deepEqual(errors, [])
  console.log(engine, 'lesson, remix, renamed link, phone navigation and saved page IDs passed')
} finally {
  await browser.close()
}
