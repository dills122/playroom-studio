import assert from 'node:assert/strict'

// Follow the same picture buttons as a maker. Never set the form value directly.
export async function choose(page, id, value) {
  if (id === '#workSize') {
    await page.click('[data-screen="' + value + '"]')
    assert.equal(await page.inputValue(id), value)
    return
  }
  const trigger = page.locator(id + 'Choice')
  if (await trigger.isDisabled()) {
    assert.equal(await page.inputValue(id), value)
    return
  }
  await trigger.click()
  const list = page.locator('#choiceList')
  if (typeof value === 'object') {
    await list.getByRole('button', { name: value.label, exact: true }).click()
  } else {
    const branch = list.locator('[data-flower="' + value.split('petal')[0] + '"]')
    if (await branch.count()) await branch.click()
    await list.locator('[data-pick="' + value + '"]').click()
  }
  await page.locator('#choicesDialog').waitFor({ state: 'hidden' })
}
