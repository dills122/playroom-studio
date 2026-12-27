// Let Connected handle keyboard activation and two-tap joins. Drawing and
// dragging use pointer capture and must not also activate a button on release.
$('#sketchSurface').addEventListener('click', (e) => {
  if (e.detail && !$('#sketchTools [data-mode=join][aria-pressed=true]')) e.stopPropagation()
}, true)

// Edit a private copy. Only Use drawing makes a change to the site.
function openSketch() {
  const old = pageDrawing(project, page())
  let draft = old?.starter === 'sketch'
    ? structuredClone({ starter: 'sketch', value: old.value, buttons: old.buttons, sketch: old.sketch })
    : freshDrawing('sketch')
  const pad = $('#sketchPad')
  const surface = $('#sketchSurface')
  const root = $('#sketchScene')
  const overlay = surface.querySelector(':scope > svg')
  const path = overlay.firstChild
  const help = $('#sketchHelp')
  const name = $('#sketchName')
  const undoStack = []
  let view = matchMedia('(max-width: 560px)').matches ? 'tall' : 'wide'
  let selected = draft.sketch.nodes[0]?.key
  let mode = selected ? 'move' : 'pen'
  let drawing, gesture, joinStart, ink = 0
  let nextKey = 1
  const current = () => draft.sketch.nodes.find((n) => n.key === selected)

  function remember() {
    undoStack.push(structuredClone({ draft, selected }))
    if (undoStack.length > 30) undoStack.shift()
  }
  function paint() {
    const spec = scene({ ...draft, pages: project.pages }, sketchDrawing(draft), selected)
    if (drawing) drawing.update(spec, view)
    else drawing = Playroom.connected(root, spec, { mode: 'presentation', variant: view, activate: choose })
  }
  function show(note) {
    const { nodes, paths } = draft.sketch
    surface.classList.toggle('tall', view === 'tall')
    overlay.setAttribute('viewBox', view === 'wide' ? '0 0 1000 580' : '0 0 520 775')
    $('#sketchShape').textContent = view === 'wide' ? 'Tall view' : 'Wide view'
    $('#sketchUse').disabled = !nodes.length && !paths.length
    $('#sketchUndo').disabled = !undoStack.length
    for (const b of pad.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-pressed', b.dataset.mode === mode)
    $('#inkTray').hidden = mode !== 'pen'
    Array.from($('#inkTray').children).forEach((b, i) => {
      b.setAttribute('aria-pressed', i === ink)
      b.textContent = i === ink ? '✓' : ''
    })
    $('#sketchOptions').hidden = !nodes.length || mode === 'pen' || mode === 'erase'
    $('#sketchSelection').hidden = !current()
    name.value = draft.buttons[selected]?.name || ''
    name.placeholder = current() ? labelFor({ ...draft, pages: project.pages }, selected,
      'Button ' + (nodes.indexOf(current()) + 1)) : ''
    $('#sketchMotion').value = draft.value
    $('#sketchStart').setAttribute('aria-pressed', draft.value === 0)
    $('#sketchFinish').setAttribute('aria-pressed', draft.value === 100)
    paint()
    const overlap = drawing.report.issues.some((i) => i.code === 'overlap')
    help.textContent = note || (overlap ? 'Two buttons overlap. Try moving one away.' : {
      pen: 'Draw here. Choose ＋ Button to make a spot visitors can tap.',
      erase: 'Tap a pen mark to erase the whole stroke.',
      add: 'Tap the paper or press Enter on it to add a button. Name it below.',
      join: nodes.length < 2 ? 'Add two buttons first. Then join them with a line.'
        : joinStart ? 'Now choose the other button.' : 'Pick two buttons to join them. Pick the same pair to take the line away.',
      move: nodes.length ? 'Drag a button or use its arrow keys. The lines follow along.' : 'Choose ＋ Button to add something you can move.',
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
        if (i < 0 && joins.length >= 120) return show('All 120 lines are in use. Take one away to add another.')
        remember()
        if (i < 0) joins.push([joinStart, key])
        else joins.splice(i, 1)
        joinStart = null
      } else joinStart = key
    } else if (mode !== 'add') mode = 'move'
    show()
  }
  function add(x, y) {
    const { nodes } = draft.sketch
    if (nodes.length >= 40) return show('All 40 buttons are in use. Remove one to add another.')
    remember()
    // A deleted button's drop rules must never land on a new button.
    while (draft.buttons['dot' + nextKey] || old?.buttons['dot' + nextKey]) nextKey++
    selected = 'dot' + nextKey++
    draft.buttons[selected] = { name: '', page: '', wide: [0, 0], tall: [0, 0] }
    nodes.push({ key: selected, x, y, endX: x, endY: y })
    show()
  }
  function move(x, y) {
    const node = current()
    const fixed = node.x === node.endX && node.y === node.endY
    if (draft.value >= 50) {
      draft.value = 100
      Object.assign(node, { endX: x, endY: y })
    } else {
      draft.value = 0
      Object.assign(node, { x, y })
      if (fixed) Object.assign(node, { endX: x, endY: y })
    }
    // The main editor can nudge just one frame. A move here sets both.
    Object.assign(draft.buttons[selected], { wide: [0, 0], tall: [0, 0] })
  }
  function point(e) {
    const rect = root.getBoundingClientRect()
    return [[e.clientX - rect.left, rect.width], [e.clientY - rect.top, rect.height]]
      .map(([v, size]) => clamp(Math.round(1000 * v / size) / 10, 0, 100))
  }
  function trace(pt) {
    if (gesture.points.length >= gesture.limit) return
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
    if (mode === 'erase') return erase(e)
    if (mode === 'pen') {
      const { paths } = draft.sketch
      const limit = 20000 - paths.reduce((sum, stroke) => sum + stroke.points.length, 0)
      if (!limit || paths.length >= 200) return show('This paper is full. Erase a line to draw more.')
      gesture = { id: e.pointerId, points: [], d: '', limit }
      path.setAttribute('stroke', inks[ink])
      trace([x, y])
    } else if (key) {
      choose(key)
      const { center } = drawing.report.controls.find((c) => c.key === key)
      gesture = { id: e.pointerId, x, y, cx: center.x * 100 / drawing.report.width, cy: center.y * 100 / drawing.report.height }
    } else if (mode === 'add') return add(x, y)
    else if (current()) {
      remember()
      move(x, y)
      return show()
    } else return
    surface.setPointerCapture(e.pointerId)
  }
  surface.onpointermove = (e) => {
    if (gesture?.id !== e.pointerId) return
    const [x, y] = point(e)
    if (gesture.points) return trace([x, y])
    const dx = x - gesture.x, dy = y - gesture.y
    if (!gesture.moved && Math.hypot(dx, dy) < 0.6) return
    if (!gesture.moved) remember()
    gesture.moved = true
    move(clamp(gesture.cx + dx, 0, 100), clamp(gesture.cy + dy, 0, 100))
    paint()
  }
  surface.onpointerup = surface.onpointercancel = surface.onlostpointercapture = (e) => {
    // A touch transfers capture from the button to the paper when dragging.
    if (e.type === 'lostpointercapture' && e.target !== surface) return
    if (gesture?.id !== e.pointerId) return
    if (gesture.points) {
      remember()
      draft.sketch.paths.push({ ink, points: gesture.points })
      path.removeAttribute('d')
    }
    gesture = null
    show()
  }
  surface.onkeydown = (e) => {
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
    const { center } = drawing.report.controls.find((c) => c.key === selected)
    move(clamp(center.x * 100 / drawing.report.width + delta[0] * 2, 0, 100),
         clamp(center.y * 100 / drawing.report.height + delta[1] * 2, 0, 100))
    show()
  }
  for (const b of pad.querySelectorAll('[data-mode]')) b.onclick = () => setMode(b.dataset.mode)
  $('#inkTray').replaceChildren(...['Navy', 'Berry', 'Blue', 'Green', 'Purple', 'Orange'].map((label, i) => {
    const swatch = button('', () => { ink = i; show() })
    swatch.setAttribute('aria-label', label + ' pen')
    swatch.style.setProperty('--inkColor', inks[i])
    return swatch
  }))
  $('#sketchShape').onclick = () => {
    view = view === 'wide' ? 'tall' : 'wide'
    show()
    surface.scrollIntoView({ block: 'nearest' })
  }
  name.onfocus = () => { name.dataset.initial = name.value }
  name.oninput = () => {
    if (name.dataset.initial !== undefined) {
      remember()
      delete name.dataset.initial
    }
    draft.buttons[selected].name = name.value
    $('#sketchUndo').disabled = false
    paint()
  }
  $('#sketchDelete').onclick = () => {
    remember()
    draft.sketch.nodes = draft.sketch.nodes.filter((n) => n.key !== selected)
    draft.sketch.joins = draft.sketch.joins.filter((j) => !j.includes(selected))
    delete draft.buttons[selected]
    selected = draft.sketch.nodes[0]?.key
    setMode('add')
  }
  $('#sketchUndo').onclick = () => {
    if (!undoStack.length) return
    ;({ draft, selected } = undoStack.pop())
    joinStart = null
    show()
  }
  function pose(value) {
    draft.value = value
    setMode('move')
    surface.scrollIntoView({ block: 'nearest' })
  }
  $('#sketchStart').onclick = () => pose(0)
  $('#sketchFinish').onclick = () => pose(100)
  $('#sketchMotion').oninput = (e) => { draft.value = +e.target.value; show() }
  $('#sketchUse').onclick = () => {
    pad.close()
    applyDrawing('sketch', draft)
  }
  pad.onclose = () => {
    drawing.destroy()
    path.removeAttribute('d')
  }
  pad.showModal()
  pad.scrollTop = 0
  show()
}
