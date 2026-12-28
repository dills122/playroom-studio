// The editor stores rules on their pieces. Stable IDs keep a drop target
// attached to the right drawing through layering changes, copies and undo.
function fixTargets(page) {
  for (const a of page.art) {
    if (a.play !== 'drop') continue
    const ok =
      a.target === 'links'
        ? page.art.some(canOpen)
        : a.target.startsWith('button:') || page.art.some((b) => b.id && a.target === 'art:' + b.id)
    if (!ok) {
      delete a.target
      delete a.play
      delete a.retry
      delete a.message
    }
  }
}
function minSize(piece) {
  return piece.kind === 'Words' ? 28 : 10
}
function dragFromTray(b, data) {
  let gesture,
    ghost,
    suppress = false,
    scrollFrame
  function followEdge() {
    const y = parseFloat(ghost.style.top)
    const r = paper.getBoundingClientRect()
    if (y < 70 && r.top < 0) window.scrollBy(0, -Math.min(14, -r.top))
    if (y > innerHeight - 70 && r.bottom > innerHeight)
      window.scrollBy(0, Math.min(14, r.bottom - innerHeight))
    scrollFrame = requestAnimationFrame(followEdge)
  }
  b.onpointerdown = (e) => {
    if (e.button || !e.isPrimary) return
    suppress = false
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY }
    b.setPointerCapture(e.pointerId)
  }
  b.onpointermove = (e) => {
    if (gesture?.id !== e.pointerId || !e.buttons) return
    if (!ghost) {
      if (Math.hypot(gesture.x - e.clientX, gesture.y - e.clientY) < 6) return
      suppress = true
      ghost = document.createElement('div')
      ghost.id = 'floating'
      ghost.setAttribute('aria-hidden', 'true')
      ghost.innerHTML = data.words ? 'Aa' : sticker(data.kind)
      document.body.append(ghost)
      scrollFrame = requestAnimationFrame(followEdge)
    }
    ghost.style.left = e.clientX + 'px'
    ghost.style.top = e.clientY + 'px'
    paper.classList.toggle('ready', inside(onPaper(paper, e.clientX, e.clientY)))
  }
  function inside(pos) {
    return pos.x >= 0 && pos.x <= 100 && pos.y >= 0 && pos.y <= 100
  }
  function clear() {
    cancelAnimationFrame(scrollFrame)
    gesture = null
    ghost?.remove()
    ghost = null
    paper.classList.remove('ready')
  }
  b.onpointerup = (e) => {
    if (gesture?.id !== e.pointerId) return
    const pos = onPaper(paper, e.clientX, e.clientY)
    const add = ghost && inside(pos)
    clear()
    if (add) {
      addArt(data, pos)
      if (data.words) $('#signText').select()
    }
  }
  b.onpointercancel = b.onlostpointercapture = clear
  b.addEventListener(
    'click',
    (e) => {
      if (suppress && e.detail) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
      suppress = false
    },
    true
  )
}
function ruleMode() {
  return $('#ruleForm').elements.mode.value
}
function showRuleOptions() {
  const mode = ruleMode(),
    match = mode === 'drop'
  const choice = match && $('#target').value === 'links'
  const route = mode === 'fixed' || (match && !choice)
  $('#targets').hidden = !match
  const canMark = hasDrawing() && model().starter === 'sketch'
  $('#catchSpot').hidden = !canMark
  $('#needTarget').hidden = !!$('#target').value || canMark
  $('#targetChoice').hidden = !$('#target').value
  const key = canMark && match && $('#target').value.startsWith('button:') ? $('#target').value.slice(7) : ''
  // Keep the chosen order when another field in this form changes.
  if ($('#dropOrder').dataset.key !== key) {
    $('#dropOrder').dataset.key = key
    $('#dropOrder').hidden = !key || !orderChoices($('#dropFirst'), model(), key, project.pages)
    $('#noTapLink').checked = false
  }
  $('#dropOnly').hidden = !key || !model().buttons[key].page || model().buttons[key].page !== $('#afterDrop').value
  $('#ruleDest').hidden = !route
  const creating = route && $('#afterDrop').value === '+'
  const showName = creating && $('#newResult').hidden && $('#rules').open
  $('#newResult').hidden = !creating
  $('#resultName').required = creating
  $('#applyPlay').textContent = creating ? 'Make & link page' : 'Done'
  $('#destLabel').textContent = match ? 'After a match' : 'When tapped'
  $('#reply').hidden = mode === 'fixed' || choice || (route && $('#afterDrop').value !== '')
  $('#retryOption').hidden = !match || $('#reply').hidden
  const retry = !$('#retryOption').hidden && $('#retry').checked
  $('#ruleText').placeholder = retry ? 'Try another one!' : 'You did it!'
  $('#applyPlay').disabled = match && !$('#target').value
  if (showName) {
    $('#resultName').focus({ preventScroll: true })
    $('#newResult').scrollIntoView({ block: 'nearest' })
  }
  for (const b of $('#targetPics').children)
    b.setAttribute('aria-pressed', b.value === $('#target').value)
  $('#explain').textContent = {
    fixed: 'Visitors can tap a link. Only you can move this piece.',
    free: 'Visitors can move it anywhere on the paper. Try it in Preview.',
    grid: 'Visitors can line up pieces on the grid. Try it in Preview.',
    drop: !$('#target').value
      ? canMark ? 'Choose a spot on the drawing to catch this piece.' : 'Add another piece to give it a target.'
      : !hasDrawing() && $('#target').value.startsWith('button:')
      ? 'Turn the starter drawing back on to use this target.'
      : choice
      ? 'Dropping it on a linked piece opens that piece’s page.'
      : retry
      ? 'This piece is a wrong guess. It goes back so visitors can try again.'
      : 'A miss sends the piece back. Try the match in Preview.',
  }[mode]
}
function loadRule() {
  delete $('#dropOrder').dataset.key
  const index = +$('#actor').value
  const a = page().art[index]
  $('#ruleForm').elements.mode.value = a.play || 'fixed'
  $('#ruleText').value = a.message || ''
  $('#retry').checked = !!a.retry
  const pages = project.pages
    .filter((q) => q !== page())
    .map((q) => [q.id, 'Open ' + pageName(project, q)])
  $('#resultName').value = ''
  $('#resultSecret').checked = false
  fill($('#afterDrop'), [['', 'Stay on this page'], ['+', '＋ Make a new page'], ...pages], a.page || '')
  const options = []
  const tray = $('#targetPics')
  tray.replaceChildren()
  for (const [i, b] of page().art.entries()) {
    if (index === i) continue
    const label = pieceName(b, i),
      value = 'index:' + i
    options.push([value, label])
    const pick = button('', () => {
      $('#target').value = value
      updateChoice($('#target'))
      showRuleOptions()
    })
    pick.value = value
    pick.title = label
    pick.setAttribute('aria-label', 'Target ' + label)
    if (b.kind === 'Picture') {
      const img = document.createElement('img')
      img.alt = ''
      img.src = b.src
      pick.append(img)
    } else if (b.kind === 'Words') pick.textContent = b.words || 'Aa'
    else pick.innerHTML = sticker(b.kind)
    tray.append(pick)
  }
  if (page().art.some((b) => b !== a && canOpen(b)))
    options.push(['links', 'Any piece with a page link'])
  if (hasDrawing()) {
    const labels = controls(starter())
    for (const key of sharedKeys(starter()))
      options.push(['button:' + key, (model().sketch?.nodes.find((node) => node.key === key)?.spot ? 'Spot · ' : 'Button · ') + labelFor(context(), key, labels.get(key))])
  } else if (a.target?.startsWith('button:')) {
    options.push([a.target, 'Hidden starter button'])
  }
  let selected = a.target
  if (selected?.startsWith('art:'))
    selected = 'index:' + page().art.findIndex((b) => b.id === a.target.slice(4))
  fill($('#target'), options, selected || options[0]?.[0] || '')
  showRuleOptions()
}
function openRules() {
  const handmade = hasDrawing() && model().starter === 'sketch'
  const nodes = handmade ? model().sketch.nodes : []
  const panel = page().art.length ? $('#alsoDrawings') : $('#drawingRules')
  const dialog = panel.closest('dialog')
  panel.hidden = !nodes.length
  if (nodes.length) {
    const labels = controls(starter())
    const actions = nodes.map((node) => {
      const label = labelFor(context(), node.key, labels.get(node.key))
      const option = button(label + ' · ' + sketchJob(node), () => {
        dialog.close()
        changeSketchJob(node.key)
      })
      if (tool === 'link' && chosen === node.key) option.className = 'green'
      return option
    })
    if (page().art.length) {
      const details = document.createElement('details')
      const summary = document.createElement('summary')
      summary.className = 'key'
      summary.textContent = 'Edit drawing actions (' + nodes.length + ')'
      details.open = tool === 'link'
      details.append(summary, ...actions)
      panel.replaceChildren(details)
    } else panel.replaceChildren(...actions)
  }
  if (!page().art.length) {
    $('#firstSpot').hidden = !handmade
    $('#firstSpot').textContent = nodes.length ? '＋ Add a spot' : '✦ Make part of my drawing interactive'
    $('#firstTitle').textContent = nodes.length ? 'Which action do you want to change?' : 'Give a piece a job'
    for (const id of ['catDemo', 'catHelp', 'tryGame']) $('#' + id).hidden = !!nodes.length
    $('#firstRule').showModal()
    $('#firstRule').scrollTop = 0
    return
  }
  fill(
    $('#actor'),
    page().art.map((a, i) => [i, pieceName(a, i)]),
    Math.max(0, artIndex)
  )
  loadRule()
  $('#rules').showModal()
  $('#ruleFields').scrollTop = 0
}
function saveRule(event) {
  event.preventDefault()
  const creating = !$('#newResult').hidden
  const name = $('#resultName').value.trim()
  if (creating && !name) return $('#resultName').focus()
  const i = +$('#actor').value
  const a = page().art[i]
  begin()
  delete a.target
  delete a.retry
  delete a.message
  delete a.play
  const mode = ruleMode()
  if (mode !== 'fixed') a.play = mode
  if (mode === 'drop') {
    let target = $('#target').value
    if (target.startsWith('index:')) {
      const other = page().art[Number(target.slice(6))]
      other.id ??= uid()
      target = 'art:' + other.id
    }
    a.target = target
    const key = $('#dropOrder').dataset.key
    if (key) {
      const action = model().buttons[key]
      if (!$('#dropOrder').hidden) setOrder(action, $('#dropFirst').value)
      if (!$('#dropOnly').hidden && $('#noTapLink').checked) {
        action.page = ''
        delete action.finish
      }
      refresh()
    }
  }
  a.page = $('#ruleDest').hidden ? '' : $('#afterDrop').value
  if (creating) {
    a.page = uid()
    project.pages.push({
      id: a.page,
      title: name,
      text: '',
      art: [],
      unlisted: $('#resultSecret').checked,
    })
  }
  if (!$('#reply').hidden) a.message = $('#ruleText').value.trim()
  if (!$('#retryOption').hidden && $('#retry').checked) a.retry = true
  fixTargets(page())
  $('#rules').close()
  if (creating) {
    writeNewPage(a.page)
    return
  }
  drawArt()
  selectArt(i)
  save()
  $('#hint').textContent =
    mode === 'fixed' ? 'Piece updated.' : 'Ready! Choose Preview to try moving your piece.'
  $('#preview').focus({ preventScroll: true })
}
function setupMaker() {
  $('#firstSpot').onclick = () => {
    $('#firstRule').close()
    openSketch({ spot: true })
  }
  $('#catchSpot').onclick = () => {
    const actor = +$('#actor').value
    const result = { page: $('#afterDrop').value, title: $('#resultName').value,
      unlisted: $('#resultSecret').checked, message: $('#ruleText').value, retry: $('#retry').checked }
    $('#rules').close()
    openSketch({ spot: true, actor, result })
  }
  $('#blank').onclick = () => start('sketch')
  $('#playRule').onclick = $('#changePlay').onclick = openRules
  $('#actor').onchange = loadRule
  // A text field can fire change between pointerdown and click. Replacing
  // the submit button's text during that gesture drops the click in WebKit.
  $('#ruleForm').onchange = (event) => {
    if (event.target.matches('[name="mode"], #target, #afterDrop, #retry')) showRuleOptions()
  }
  $('#ruleForm').onsubmit = saveRule
  $('#catDemo').innerHTML = sticker('Heart') + ' → ' + sticker('Cat')
  $('#tryGame').onclick = () => {
    begin()
    const id = uid()
    page().art.push(
      {
        kind: 'Heart',
        size: 18,
        x: 22,
        y: 50,
        play: 'drop',
        target: 'art:' + id,
        message: 'Purrrrr! You made a friend.',
      },
      { kind: 'Cat', id, x: 73, y: 50, size: 32 }
    )
    $('#firstRule').close()
    drawArt()
    selectArt(0)
    save()
    $('#hint').textContent =
      'Choose Preview to give the heart to the cat. Play rules changes the surprise.'
  }
  $('#grid').onchange = (e) => {
    begin()
    page().grid = e.target.checked
    paper.classList.toggle('gridOn', page().grid)
    save()
  }
  new ResizeObserver(() =>
    paper.toggleAttribute('data-tall', paper.clientHeight > paper.clientWidth)
  ).observe(paper)
  $('#showDrawing').onchange = (e) => {
    begin()
    page().plain = !e.target.checked
    turn(pageId)
    if (page().plain && page().art.some((a) => a.target?.startsWith('button:')))
      $('#hint').textContent = 'Drops on starter buttons are paused while the drawing is hidden.'
    save()
  }
  const words = { kind: 'Words', words: 'Hello!' }
  dragFromTray($('#addWords'), words)
  $('#addWords').onclick = () => {
    addArt(words)
    $('#signText').select()
  }
  input('signText', (el) => {
    item().words = el.value
    drawArt()
    tools()
  })
  $('#duplicate').onclick = () => {
    const copy = { ...item() }
    delete copy.id
    delete copy.pin
    // A big copy can completely hide its original. Try a smaller free spot.
    for (const scale of [1, 0.85, 0.7, 0.55, 0.4]) {
      const size = Math.max(minSize(copy), Math.round(copy.size * scale))
      // On a full board, use the least crowded spot for the smallest copy.
      const point = freeSpot(size, scale > 0.4)
      if (!point) continue
      addArt({ ...copy, size }, point)
      if (size < copy.size) $('#hint').textContent = 'Made the copy smaller to fit. Drag its corner to resize it.'
      return
    }
  }
  $('#front').onclick = () => {
    begin()
    page().art.push(page().art.splice(artIndex, 1)[0])
    drawArt()
    selectArt(page().art.length - 1)
    save()
  }
  paper.ondragover = (e) => {
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault()
      paper.classList.add('ready')
    }
  }
  paper.ondragleave = () => paper.classList.remove('ready')
  paper.ondrop = (e) => {
    e.preventDefault()
    paper.classList.remove('ready')
    const file = e.dataTransfer.files[0]
    if (file) addPicture(file, onPaper(paper, e.clientX, e.clientY))
  }
}
