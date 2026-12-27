// Keyboard clicks and two-tap joins go through Connected. Pointer gestures
// handled on the paper must not activate a second button on release.
$('#sketchSurface').addEventListener('click', (e) => {
  if (e.detail && !$('#sketchTools [data-mode=join][aria-pressed=true]')) e.stopPropagation()
}, true)

function openSketch() {
  const old = pageDrawing(project, page())
  const initial = old?.starter === 'sketch'
    ? { starter: 'sketch', value: old.value, buttons: old.buttons, sketch: old.sketch }
    : freshDrawing('sketch')
  let draft = structuredClone(initial)
  const pad = $('#sketchPad'), surface = $('#sketchSurface'), root = $('#sketchScene')
  const overlay = surface.querySelector(':scope > svg')
  const path = overlay.firstChild
  const name = $('#sketchName'), motionName = $('#motionName')
  const history = sketchHistory()
  let view = map ? variant() : matchMedia('(max-width: 560px)').matches ? 'tall' : 'wide'
  let selected = draft.buttons[chosen] ? chosen : draft.sketch.nodes[0]?.key
  let mode = selected ? 'move' : 'pen'
  let drawing, gesture, joinStart, typing
  let ink = 0, pen = 'Pen', nextKey = 1
  const current = () => draft.sketch.nodes.find((n) => n.key === selected)
  const snapshot = () => structuredClone({ draft, selected })
  const remember = () => history.push(snapshot())

  function paint() {
    const spec = scene({ ...draft, pages: project.pages }, sketchDrawing(draft), selected)
    if (drawing) drawing.update(spec, view)
    else drawing = Playroom.connected(root, spec, { mode: 'presentation', variant: view, activate: choose })
  }
  function historyButtons() {
    $('#sketchUndo').disabled = !history.canUndo
    $('#sketchRedo').disabled = !history.canRedo
  }
  function mark(selector, value) {
    for (const b of $(selector).children) b.setAttribute('aria-pressed', b.value === value)
  }
  function show(note) {
    const { nodes, paths, trail, motion } = draft.sketch
    const node = current()
    surface.classList.toggle('tall', view === 'tall')
    overlay.setAttribute('viewBox', view === 'wide' ? '0 0 1000 580' : '0 0 520 775')
    $('#sketchShape').textContent = view === 'wide' ? 'Tall view' : 'Wide view'
    $('#sketchUse').disabled = !nodes.length && !paths.length
    historyButtons()
    for (const b of pad.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-pressed', b.dataset.mode === mode)
    $('#pens').hidden = mode !== 'pen'
    $('#trails').hidden = mode !== 'join'
    mark('#penWidths', pen)
    mark('#trails', trail || 'Line')
    Array.from($('#inkTray').children).forEach((b, i) => {
      b.setAttribute('aria-pressed', i === ink)
      b.textContent = i === ink ? '✓' : ''
    })
    $('#sketchOptions').hidden = !node || mode === 'pen' || mode === 'erase'
    $('#sketchIcon').textContent = node?.icon ? 'Change sticker' : '＋ Sticker'
    name.value = draft.buttons[selected]?.name || ''
    name.placeholder = node ? labelFor({ ...draft, pages: project.pages }, selected,
      'Button ' + (nodes.indexOf(node) + 1)) : ''
    $('#sketchMotion').value = draft.value
    $('#sketchStart').setAttribute('aria-pressed', draft.value === 0)
    $('#sketchFinish').setAttribute('aria-pressed', draft.value === 100)
    motionName.value = motion || ''
    $('#motionTools').hidden = !sketchMoves(draft)
    $('#motionTip').hidden = !$('#motionTools').hidden
    $('#sketchStill').disabled = !node || (node.x === node.endX && node.y === node.endY)
    paint()
    const overlap = drawing.report.issues.some((i) => i.code === 'overlap')
    $('#sketchHelp').textContent = note || (overlap ? 'Two buttons overlap. Try moving one away.' : {
      pen: 'Draw here. Add links with ＋ Button.',
      erase: 'Tap a pen mark to erase the whole stroke.',
      add: 'Tap the paper or press Enter on it to add a button. Name it below.',
      join: nodes.length < 2 ? 'Add two buttons first. Then join them with a line.'
        : joinStart ? 'Now choose the other button.' : 'Pick two buttons to join them. Repeat to take the line away.',
      move: !node ? 'Choose ＋ Button to add something you can move.'
        : draft.value === 100 ? 'Move a button to where its trip ends. Slide back to watch.'
        : draft.value === 0 ? 'Drag a button or use its arrow keys. The lines follow along.'
        : 'Move the whole trip here. Choose Start or Finish to change just one end.',
    }[mode])
  }
  function setMode(next) {
    mode = next
    joinStart = null
    show()
  }
  function choose(key) {
    selected = key
    if (mode === 'join') {
      const { joins } = draft.sketch
      if (joinStart && key !== joinStart) {
        const i = joins.findIndex((pair) => pair.includes(joinStart) && pair.includes(key))
        if (i < 0 && joins.length >= sketchLimits.joins) return show('Take a line away to add another.')
        remember()
        if (i < 0) joins.push([joinStart, key])
        else joins.splice(i, 1)
        joinStart = null
      } else joinStart = key
    } else if (mode !== 'add') mode = 'move'
    show()
  }
  function add(x, y) {
    if (draft.sketch.nodes.length >= sketchLimits.nodes) return show('Remove a button to add another.')
    remember()
    // Never transfer a deleted button's drop rules to its replacement.
    while (draft.buttons['dot' + nextKey] || old?.buttons['dot' + nextKey]) nextKey++
    selected = 'dot' + nextKey++
    addSketchButton(draft, selected, x, y)
    show()
  }
  function center(frame) {
    const { center } = frame.controls.find((c) => c.key === selected)
    return [center.x * 100 / frame.width, center.y * 100 / frame.height]
  }
  function point(e) {
    const rect = root.getBoundingClientRect()
    return [[e.clientX - rect.left, rect.width], [e.clientY - rect.top, rect.height]]
      .map(([v, size]) => clamp(Math.round(1000 * v / size) / 10, 0, 100))
  }
  function trace(pt) {
    if (gesture.points.length >= gesture.limit) return
    const last = gesture.points.at(-1)
    if (last && pt[0] === last[0] && pt[1] === last[1]) return
    gesture.points.push(pt)
    const box = overlay.viewBox.baseVal
    gesture.d += (gesture.d ? ' L' : 'M') + pt[0] * box.width / 100 + ' ' + pt[1] * box.height / 100
    path.setAttribute('d', gesture.d + ' l0.1 0')
  }
  function erase(e) {
    const paths = draft.sketch.paths
    const strokes = root.querySelectorAll('[data-layer="ink"] path')
    for (let i = strokes.length - 1; i >= 0; i--) {
      const stroke = strokes[i]
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(stroke.getScreenCTM().inverse())
      stroke.style.strokeWidth = 38
      const hit = stroke.isPointInStroke(pt)
      stroke.style.removeProperty('stroke-width')
      if (!hit) continue
      remember()
      paths.splice(i, 1)
      return show()
    }
  }
  surface.onpointerdown = (e) => {
    if (mode === 'join' || gesture || !e.isPrimary || e.button !== 0) return
    e.preventDefault()
    const key = e.target.closest('button')?.dataset.key
    const [x, y] = point(e)
    if (document.activeElement.matches('#sketchName, #motionName')) document.activeElement.blur()
    if (mode === 'erase') return erase(e)
    if (mode === 'pen') {
      const { paths } = draft.sketch
      const limit = sketchLimits.points - paths.reduce((sum, stroke) => sum + stroke.points.length, 0)
      if (!limit || paths.length >= sketchLimits.paths) return show('This paper is full. Erase a line to draw more.')
      gesture = { id: e.pointerId, points: [], d: '', limit, ink, pen }
      path.setAttribute('stroke', inks[ink])
      path.setAttribute('stroke-width', penWidths[pen])
      trace([x, y])
    } else if (key) {
      choose(key)
      const frame = drawing.report
      const [cx, cy] = center(frame)
      gesture = { id: e.pointerId, x, y, frame, cx, cy }
    } else if (mode === 'add') return add(x, y)
    else if (current()) {
      remember()
      placeSketchButton(current(), drawing.report, x, y, draft.value)
      return show()
    } else return
    surface.setPointerCapture(e.pointerId)
  }
  surface.onpointermove = (e) => {
    if (gesture?.id !== e.pointerId) return
    const [x, y] = point(e)
    if (gesture.points) return trace([x, y])
    const dx = x - gesture.x, dy = y - gesture.y
    if (!gesture.before && Math.hypot(dx, dy) < 0.6) return
    gesture.before ??= snapshot()
    placeSketchButton(current(), gesture.frame, gesture.cx + dx, gesture.cy + dy, draft.value)
    paint()
  }
  surface.onpointerup = surface.onpointercancel = surface.onlostpointercapture = (e) => {
    if (e.type === 'lostpointercapture' && e.target !== surface) return
    if (gesture?.id !== e.pointerId) return
    if (e.type === 'pointerup') {
      surface.onpointermove(e)
      if (gesture.points) {
        remember()
        const { ink, pen, points } = gesture
        draft.sketch.paths.push({ ink, pen, points })
      } else if (gesture.before) history.push(gesture.before)
    } else if (gesture.before) draft = gesture.before.draft
    path.removeAttribute('d')
    gesture = null
    show()
  }
  surface.onkeydown = (e) => {
    if (gesture) return
    if (mode === 'add' && e.target === surface && [' ', 'Enter'].includes(e.key)) {
      e.preventDefault()
      const i = draft.sketch.nodes.length
      return add(20 + 30 * (i % 3), 20 + 20 * (Math.floor(i / 3) % 4))
    }
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (!delta) return
    selected = e.target.dataset.key || selected
    if (!current()) return
    e.preventDefault()
    mode = 'move'
    if (!e.repeat) remember()
    const frame = drawing.report
    const [x, y] = center(frame)
    placeSketchButton(current(), frame, x + delta[0] * 2, y + delta[1] * 2, draft.value)
    show()
  }
  for (const b of pad.querySelectorAll('[data-mode]')) b.onclick = () => setMode(b.dataset.mode)
  $('#inkTray').replaceChildren(...['Navy', 'Berry', 'Blue', 'Green', 'Purple', 'Orange'].map((label, i) => {
    const swatch = button('', () => { ink = i; show() })
    swatch.setAttribute('aria-label', label + ' pen')
    swatch.style.setProperty('--inkColor', inks[i])
    return swatch
  }))
  $('#penWidths').replaceChildren(...Object.entries(penWidths).map(([id, width]) => {
    const b = button('', () => { pen = id; show() })
    b.title = b.value = id
    b.setAttribute('aria-label', id + ' stroke')
    b.style.setProperty('--tip', Math.max(3, width * 0.8) + 'px')
    return b
  }))
  $('#trails').replaceChildren(...Object.keys(trails).map((id) => {
    const b = button(id, () => {
      if (id === (draft.sketch.trail || 'Line')) return
      remember()
      draft.sketch.trail = id
      show()
    })
    b.value = id
    return b
  }))
  $('#sketchShape').onclick = () => {
    view = view === 'wide' ? 'tall' : 'wide'
    show()
    surface.scrollIntoView({ block: 'nearest' })
  }
  for (const input of [name, motionName]) {
    input.onblur = () => { typing = null }
    input.oninput = () => {
      if (typing !== input) remember()
      typing = input
      if (input === name) draft.buttons[selected].name = input.value
      else draft.sketch.motion = input.value
      historyButtons()
      paint()
    }
  }
  $('#sketchIcon').onclick = () => chooseIcon((icon) => {
    if (current().icon === icon) return
    remember()
    if (icon) current().icon = icon
    else delete current().icon
    show()
  }, current(), false, !!current().icon)
  $('#sketchDelete').onclick = () => {
    remember()
    removeSketchButton(draft, selected)
    selected = draft.sketch.nodes[0]?.key
    setMode('add')
  }
  function step(redo) {
    if (gesture) return
    typing = null
    const state = history.step(snapshot(), redo)
    draft = state.draft
    selected = state.selected
    joinStart = null
    show()
  }
  $('#sketchUndo').onclick = () => step(false)
  $('#sketchRedo').onclick = () => step(true)
  pad.onkeydown = (e) => {
    if (!(e.ctrlKey || e.metaKey) || !['z','y'].includes(e.key.toLowerCase())) return
    e.preventDefault()
    step(e.shiftKey || e.key.toLowerCase() === 'y')
  }
  function pose(value) {
    draft.value = value
    setMode('move')
    surface.scrollIntoView({ block: 'nearest' })
  }
  $('#sketchStart').onclick = () => pose(0)
  $('#sketchFinish').onclick = () => pose(100)
  $('#sketchMotion').oninput = (e) => { draft.value = +e.target.value; setMode('move') }
  $('#sketchStill').onclick = () => {
    remember()
    const frame = drawing.report
    placeSketchButton(current(), frame, ...center(frame), draft.value, true)
    show('That button will stay here. Choose Finish to give it a new trip.')
    $('#sketchStart').focus()
  }
  $('#sketchUse').onclick = () => {
    pad.close()
    applyDrawing('sketch', draft)
  }
  $('#sketchCancel').onclick = () => {
    if (JSON.stringify(initial) === JSON.stringify(draft)) pad.close()
    else $('#discardSketch').showModal()
  }
  pad.oncancel = (e) => {
    e.preventDefault()
    $('#sketchCancel').click()
  }
  $('#discardChanges').onclick = () => {
    $('#discardSketch').close()
    pad.close()
  }
  pad.onclose = () => {
    drawing.destroy()
    path.removeAttribute('d')
  }
  pad.showModal()
  pad.scrollTop = 0
  show()
}
