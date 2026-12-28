// Keyboard clicks and two-tap joins go through Connected. Pointer gestures
// handled on the paper must not activate a second button on release.
$('#sketchSurface').addEventListener('click', (e) => {
  if (e.detail && !$('#sketchTools [data-mode=join][aria-pressed=true]')) e.stopPropagation()
}, true)

function openSketch(request = {}) {
  const old = pageDrawing(project, page())
  const initial = old?.starter === 'sketch'
    ? { starter: 'sketch', value: old.value, buttons: old.buttons, sketch: old.sketch }
    : freshDrawing('sketch')
  let draft = structuredClone(initial)
  let pending = { pages: [], catches: {}, release: [] }
  const pad = $('#sketchPad'), surface = $('#sketchSurface'), root = $('#sketchScene')
  const overlay = surface.querySelector(':scope > svg')
  const path = overlay.firstChild
  const name = $('#sketchName'), motionName = $('#motionName')
  const history = sketchHistory()
  let view = map ? variant() : matchMedia('(max-width: 560px)').matches ? 'tall' : 'wide'
  const empty = () => !draft.sketch.nodes.length && !draft.sketch.paths.length
  view = draft.sketch.paper || view
  let alternateSize = false
  const smallPortrait = () => view === 'tall' && matchMedia('(max-width: 500px)').matches
  let selected = draft.buttons[chosen] ? chosen : draft.sketch.nodes[0]?.key
  let mode = request.spot ? 'spot' : selected ? 'move' : 'pen'
  let drawing, gesture, joinStart, typing, preview
  let paperOnly = false
  let spotShape = 'circle'
  let ink = 0, pen = 'Pen', nextKey = 1
  const current = () => draft.sketch.nodes.find((n) => n.key === selected)
  const snapshot = () => structuredClone({ draft, selected, pending })
  const remember = () => history.push(snapshot())

  function paint() {
    preview?.stop()
    preview = null
    $('#sketchMotion').value = draft.value
    const context = { ...draft, pages: [...project.pages, ...pending.pages] }
    const spec = scene(context, sketchDrawing(draft), selected)
    if (drawing) drawing.update(spec, view)
    else drawing = Playroom.connected(root, spec, {
      mode: 'presentation', variant: view, activate: choose,
      change: () => { if (preview) markLinks(root, { ...draft, pages: project.pages }) },
    })
    markLinks(root, context)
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
    surface.classList.toggle('alternateSize', alternateSize)
    $('#sketchShape').textContent = draft.sketch.paper && !empty()
      ? smallPortrait() ? alternateSize ? 'Fit paper' : 'Bigger paper'
        : alternateSize ? 'Full view' : 'Small view'
      : view === 'wide' ? 'Switch to tall' : 'Switch to wide'
    $('#sketchUse').disabled = !nodes.length && !paths.length
    historyButtons()
    for (const b of pad.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-pressed', b.dataset.mode === mode)
    $('#toEdge').hidden = true
    $('#pens').hidden = !['pen', 'fill'].includes(mode)
    const cutouts = nodes.some((n) => n.art)
    $('#penSettings').style.visibility = mode === 'pen' ? '' : 'hidden'
    $('#paperOnly').hidden = !cutouts
    $('#paperOnly').setAttribute('aria-pressed', paperOnly)
    $('#cutTools').hidden = mode !== 'cut'
    $('#cutAll').disabled = !paths.length
    $('#spotTools').hidden = mode !== 'spot'
    mark('#spotTools', spotShape)
    $('#trails').hidden = mode !== 'join'
    mark('#penWidths', pen)
    mark('#trails', trail || 'Line')
    Array.from($('#inkTray').children).forEach((b, i) => {
      b.setAttribute('aria-pressed', i === ink)
      b.textContent = i === ink ? '✓' : ''
      b.setAttribute('aria-label', b.title + (mode === 'fill' ? ' paint' : ' pen'))
    })
    $('#sketchOptions').hidden = !node || !['move', 'join', 'add'].includes(mode)
    $('#poses').hidden = $('#sketchOptions').hidden || mode === 'join'
    $('#sketchLabel').textContent = node?.art ? 'Drawing name' : node?.spot ? 'Spot name' : 'Button words'
    $('#loopInk').hidden = $('#dragInk').hidden = $('#flattenInk').hidden = !node?.art
    $('#loopInk').setAttribute('aria-pressed', !!node?.loop)
    $('#dragInk').setAttribute('aria-pressed', !!node?.drag)
    $('#inkSpeed').hidden = !node?.loop
    mark('#inkSpeed', String(node?.loop))
    $('#spotSizeLabel').hidden = !node?.spot || !!node.trace
    $('#spotSize').value = node?.spot || 24
    $('#sketchIcon').hidden = !!node?.spot || !!node?.art
    $('#sketchDelete').textContent = node?.art ? 'Remove drawing' : node?.spot ? 'Remove spot' : 'Remove button'
    $('#sketchAction').textContent = node?.art ? 'Tap action' : node?.spot ? 'Spot actions' : 'Link to a page'
    $('#sketchIcon').textContent = node?.icon ? 'Change sticker' : '＋ Sticker'
    name.maxLength = node?.art || node?.spot ? 32 : 16
    name.value = draft.buttons[selected]?.name || ''
    countName(name, $('#sketchCount'))
    name.placeholder = node ? labelFor({ ...draft, pages: project.pages }, selected,
      (node.art ? 'Drawing ' : node.spot ? 'Spot ' : 'Button ') + (nodes.indexOf(node) + 1)) : ''
    $('#sketchStart').setAttribute('aria-pressed', draft.value === 0)
    $('#sketchFinish').setAttribute('aria-pressed', draft.value === 100)
    motionName.value = motion || ''
    $('#motionTools').hidden = !sketchMoves(draft)
    $('#motionTip').hidden = !$('#motionTools').hidden
    $('#motionTip').textContent = node?.art
      ? 'Choose Pen to draw on a piece. Animate makes it move.'
      : node?.spot
      ? 'Use Spot size to make the area easier to tap. Try it in Preview.'
      : 'Choose End pose and move a button. Slide back to see it travel.'
    $('#sketchStill').disabled = !node || (node.x === node.endX && node.y === node.endY)
    paint()
    $('#tryInk').hidden = !node?.loop
    $('#tryInk').textContent = '▶ Play'
    $('#tryInk').onclick = () => tryInk(true)
    const overlap = drawing.report.issues.some((i) => i.code === 'overlap') && !nodes.some((n) => n.art || n.trace)
    $('#sketchHelp').textContent = note || (overlap ? 'Two buttons overlap. Try moving one away.' : {
      pen: cutouts ? paperOnly ? 'Draw on the paper behind your pieces.' :
        'Start on a piece to draw on it. Start outside to draw on paper.'
        : 'Draw a picture. Fill it with Bucket or use Cut out to make it move.',
      fill: 'Pick a color and tap inside a closed shape. Fill before cutting out.',
      cut: paths.length ? 'Drag a box around the lines you want to move together.' : 'Draw something with Pen first.',
      spot: spotShape === 'trace' ? 'Draw around the area a friend can tap or drop a piece on.'
        : nodes.some((n) => n.spot) ? 'Tap a spot to edit it. Tap elsewhere or drag to add one.'
        : 'Tap to place a spot or drag across it to choose its size.',
      erase: 'Tap a pen mark to erase the whole stroke.',
      add: 'Tap the paper or press Enter to add a button.',
      join: nodes.length < 2 ? 'Add two buttons first. Then join them with a line.'
        : joinStart ? 'Now choose the other button.' : 'Pick two buttons to join them. Repeat to take the line away.',
      move: !node ? 'Use Cut out to move your ink. Or add a button.'
        : node.art && draft.value === 100 ? 'Drag your drawing to its finish. Slide back to see it move.'
        : node.art ? 'Drag your drawing. Choose End pose to change where it goes.'
        : node.spot ? 'Drag to move. Choose Spot actions to change what it does.'
        : draft.value === 100 ? 'Move a button to where its trip ends. Slide back to watch.'
        : draft.value === 0 ? 'Drag to move. Choose End pose to set where it lands.'
        : 'Slide to see it move. Choose a pose to change just one end.',
    }[mode])
  }
  function setMode(next) {
    mode = next === 'move' && !current() && draft.sketch.paths.length ? 'cut' : next
    joinStart = null
    show()
    if (next === 'spot' || next === 'cut') pad.scrollTop = 0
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
        mode = 'move'
      } else joinStart = key
    } else if (mode !== 'add' && mode !== 'spot') mode = 'move'
    show()
  }
  function editAction(before) {
    sketchAction(draft, pending, selected, before ? request : {}, (commit, made) => {
      history.push(before || snapshot())
      commit()
      tidyOrder(draft)
      const keepPlacing = mode === 'spot' && request.actor == null && !made
      request = {}
      mode = keepPlacing ? 'spot' : 'move'
      show(made ? 'Page linked! Choose Use drawing, then open your new page.' :
        keepPlacing ? 'Tap to add another spot, choose Move to adjust it, or Use drawing to finish.'
        : 'Ready! Choose Use drawing, then try Preview.')
      pad.scrollTop = 0
    }, () => {
      if (before) restore(before)
      else show()
    })
  }
  function add(x, y, art, shape) {
    if (draft.sketch.nodes.length >= sketchLimits.nodes) return show('Remove a button to add another.')
    const before = snapshot()
    if (empty()) draft.sketch.paper = view
    // Never transfer a deleted button's drop rules to its replacement.
    while (draft.buttons['dot' + nextKey] || old?.buttons['dot' + nextKey]) nextKey++
    selected = 'dot' + nextKey++
    addSketchButton(draft, selected, x, y)
    if (art) {
      current().art = art
      draft.sketch.paths = draft.sketch.paths.filter((p) => !art.includes(p))
      draft.value = 0
      history.push(before)
      mode = 'move'
      show('You made a cutout! Drag it, animate it or give it a tap action.')
    } else if (mode === 'spot') {
      current().spot = 24
      if (spotShape === 'oval') current().oval = true
      if (shape) Object.assign(current(), shape)
      show()
      editAction(before)
    } else {
      history.push(before)
      show()
    }
  }
  function clearSelectionGuide() {
    for (const stroke of root.querySelectorAll('.outsideCut')) stroke.classList.remove('outsideCut')
  }
  function cut(paths) {
    if (!paths.length) return show('Include the whole drawing. Drag a bigger box or cut out all the ink.')
    const { x, y } = inkBounds(paths)
    add(x, y, paths)
  }
  function fillAt(x, y, allowEdge = false) {
    const { paths } = draft.sketch
    const { width, height } = drawing.report
    const region = bucket(paths, width, height, x, y, ink, allowEdge)
    if (!region) return show('Tap inside your shape, away from the outline.')
    if (region === 'edge') {
      show('Close the gap with Pen, or fill all the way to the paper’s edge.')
      $('#toEdge').hidden = false
      $('#toEdge').onclick = () => fillAt(x, y, true)
      return
    }
    // Starting a flood from another pixel can rotate its first vertex.
    const same = paths.findIndex((s) => s.holes && sameContour(s.points, region.points))
    const next = paths.slice()
    if (same !== -1) next.splice(same, 1)
    next.splice(next.findLastIndex((s) => s.holes) + 1, 0, region)
    const room = inkBudget({ ...draft.sketch, paths: next })
    if (room.paths < 0 || room.points < 0) return show('This paper is full. Erase a line to make room.')
    remember()
    if (empty()) draft.sketch.paper = view
    draft.sketch.paths = next
    show()
  }
  function center(frame, key = selected) {
    const { center } = frame.controls.find((c) => c.key === key)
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
  // Cutout paths are stored in their own drawing coordinates. Rebase at
  // the visible pose, then offset both endpoints if a stroke grows the box.
  function editInk(node, edit) {
    if (!node) return edit(draft.sketch.paths)
    const [x, y] = center(drawing.report, node.key)
    const paths = layInkFlat(node, x, y)
    edit(paths)
    const box = inkBounds(paths)
    for (const key of ['x', 'endX']) node[key] = clamp(node[key] + box.x - x, 0, 100)
    for (const key of ['y', 'endY']) node[key] = clamp(node[key] + box.y - y, 0, 100)
    node.art = paths
    selected = node.key
  }
  function erase(e, node) {
    const paths = node?.art || draft.sketch.paths
    const layer = root.querySelector('[data-layer="' + (node?.key || 'ink') + '"]')
    const strokes = layer?.querySelectorAll('path[stroke-linecap],path[fill-rule]') || []
    for (let i = strokes.length - 1; i >= 0; i--) {
      const stroke = strokes[i]
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(stroke.getScreenCTM().inverse())
      stroke.style.strokeWidth = 38
      const hit = paths[i].holes ? stroke.isPointInFill(pt) : stroke.isPointInStroke(pt)
      stroke.style.removeProperty('stroke-width')
      if (!hit) continue
      if (node && paths.length === 1) return show('Choose Move and Remove drawing to erase the last mark.')
      remember()
      editInk(node, (marks) => marks.splice(i, 1))
      return show()
    }
  }
  // A touch release opens a modal over the paper. Suppress the follow-up
  // compatibility click that WebKit can deliver to a new control underneath.
  surface.ontouchstart = (event) => {
    if (mode === 'spot' && event.cancelable) event.preventDefault()
  }
  surface.onpointerdown = (e) => {
    if (mode === 'join' || gesture || !e.isPrimary || e.button !== 0) return
    e.preventDefault()
    const key = e.target.closest('button')?.dataset.key
    const [x, y] = point(e)
    if (document.activeElement.matches('#sketchName, #motionName')) document.activeElement.blur()
    const piece = draft.sketch.nodes.find((n) => n.key === key && n.art)
    if (mode === 'erase') return erase(e, piece)
    if (mode === 'fill') {
      if (piece) return show('Use Pen on this piece, or choose Move and Back to ink to fill it.')
      return fillAt(x, y)
    }
    if (mode === 'cut' || mode === 'spot' || mode === 'pen') {
      const room = inkBudget(draft.sketch)
      if (mode === 'pen' && (!room.points || !room.paths)) return show('This paper is full. Erase a line to draw more.')
      const guide = mode !== 'pen'
      gesture = { id: e.pointerId, x, y, points: [], d: '', limit: guide ? 600 : room.points, ink, pen }
      if (!guide && !paperOnly && piece) gesture.piece = piece
      if (mode === 'spot' && draft.sketch.nodes.some((n) => n.key === key && n.spot))
        gesture.existing = key
      path.setAttribute('stroke', guide ? '#1752b5' : inks[ink])
      path.setAttribute('stroke-width', guide ? 5 : penWidths[pen])
      path.setAttribute('stroke-dasharray', guide ? '12 9' : 'none')
      path.setAttribute('fill', guide ? '#60baff33' : 'none')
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
    if (mode === 'cut') {
      const marks = draft.sketch.paths
      const picked = new Set(boxSelection(marks, gesture.x, gesture.y, x, y))
      const strokes = root.querySelectorAll('[data-layer="ink"] path')
      strokes.forEach((stroke, i) => stroke.classList.toggle('outsideCut', !picked.has(marks[i])))
      $('#sketchHelp').textContent = picked.size
        ? 'Release to move ' + picked.size + (picked.size === 1 ? ' mark.' : ' marks.') + ' Faded lines will stay behind.'
        : 'Keep dragging until the whole drawing is inside the box.'
      const { width, height } = drawing.report
      path.setAttribute('d', 'M' + gesture.x * width / 100 + ' ' + gesture.y * height / 100 +
        'H' + x * width / 100 + 'V' + y * height / 100 + 'H' + gesture.x * width / 100 + 'Z')
      return
    }
    if (mode === 'spot' && spotShape !== 'trace') {
      const { shape, guide } = roundSpot(gesture, x, y, drawing.report, spotShape === 'oval')
      gesture.shape = shape
      path.setAttribute('d', guide)
      return
    }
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
      if (mode === 'cut' || mode === 'spot') {
        const { x, y, points, shape: round, existing } = gesture
        path.removeAttribute('d')
        gesture = null
        if (mode === 'cut') {
          clearSelectionGuide()
          return cut(boxSelection(draft.sketch.paths, x, y, ...point(e)))
        }
        // A tap on a star edits its rule. Drag to lay a new spot over it.
        const [u, v] = point(e)
        if (existing && Math.hypot(u - x, v - y) < 2 && spotShape !== 'trace') {
          const before = snapshot()
          selected = existing
          show()
          return editAction(before)
        }
        const shape = round || tracedSpot(points)
        if (!shape) return show('Try drawing a larger shape around your spot.')
        return add(shape.x, shape.y, null, shape)
      }
      if (gesture.points) {
        remember()
        const { ink, pen, points } = gesture
        if (empty()) draft.sketch.paper = view
        editInk(gesture.piece, (marks) => marks.push({ ink, pen, points }))
      } else if (gesture.before) history.push(gesture.before)
    } else if (gesture.before) draft = gesture.before.draft
    if (mode === 'cut') clearSelectionGuide()
    path.removeAttribute('d')
    gesture = null
    show()
  }
  surface.onkeydown = (e) => {
    if (gesture) return
    if (['add', 'spot'].includes(mode) && e.target === surface && [' ', 'Enter'].includes(e.key)) {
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
  $('#inkTray').replaceChildren(...['Navy', 'Berry', 'Blue', 'Green', 'Purple', 'Orange', 'White'].map((label, i) => {
    const swatch = button('', () => { ink = i; show() })
    swatch.title = label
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
    if (draft.sketch.paper && !empty()) alternateSize = !alternateSize
    else view = view === 'wide' ? 'tall' : 'wide'
    show()
    surface.scrollIntoView({ block: alternateSize && smallPortrait() ? 'center' : 'nearest' })
  }
  for (const input of [name, motionName]) {
    input.onblur = () => { typing = null }
    input.oninput = () => {
      if (typing !== input) remember()
      typing = input
      if (input === name) {
        draft.buttons[selected].name = input.value
        countName(name, $('#sketchCount'))
      }
      else draft.sketch.motion = input.value
      historyButtons()
      paint()
    }
  }
  $('#sketchAction').onclick = () => editAction()
  $('#paperOnly').onclick = () => { paperOnly = !paperOnly; show() }
  $('#cutAll').onclick = () => cut(draft.sketch.paths)
  for (const b of $('#spotTools').children) b.onclick = () => { spotShape = b.value; show() }
  function tryInk(explicit = false) {
    const spec = scene({ ...draft, pages: project.pages }, sketchDrawing(draft), selected)
    drawing.update(spec, view)
    markLinks(root, { ...draft, pages: project.pages })
    preview = inkPerformance(spec, draft, drawing, root, $('#tryInk'), $('#sketchMotion'), { explicit })
  }
  for (const b of $('#inkSpeed').querySelectorAll('[value]')) b.onclick = () => {
    remember()
    current().loop = +b.value
    show()
    tryInk()
  }
  $('#loopInk').onclick = () => {
    remember()
    const node = current()
    if (node.loop) {
      delete node.loop
      return show('Automatic motion is off. Hold still removes the trip too.')
    }
    draft.value = 0
    if (node.x === node.endX && node.y === node.endY) {
      const [x, y] = center(drawing.report)
      const layer = drawing.report.controls.find((c) => c.key === selected)
      const sideways = layer.width / drawing.report.width < .8
      placeSketchButton(node, drawing.report,
        sideways ? x + (x < 50 ? 32 : -32) : x, sideways ? y : y + (y < 50 ? 30 : -30), 100)
    }
    node.loop = 4
    show('Choose End pose to change its path. Pick a speed below the paper.')
    tryInk()
  }
  $('#dragInk').onclick = () => {
    remember()
    const node = current()
    if (node.drag) {
      delete node.drag
      delete node.target
      return show('Friends can tap this drawing again.')
    }
    node.drag = true
    delete draft.buttons[selected].finish
    tidyOrder(draft)
    const action = draft.buttons[selected]
    show(action.page || action.say ? 'Your tap action will now happen when a friend puts this drawing down.'
      : 'Try dragging in Preview. Add a spot to catch your drawing.')
  }
  $('#flattenInk').onclick = () => {
    remember()
    const paths = layInkFlat(current(), ...center(drawing.report))
    draft.sketch.paths.push(...paths)
    draft.sketch.paths.sort((a, b) => Number(!!b.holes) - Number(!!a.holes))
    delete pending.catches[selected]
    removeSketchButton(draft, selected)
    selected = null
    setMode('pen')
  }
  const size = $('#spotSize')
  size.oninput = () => {
    if (typing !== size) remember()
    typing = size
    current().spot = size.valueAsNumber
    paint()
  }
  size.onchange = size.onblur = () => { typing = null }
  $('#sketchIcon').onclick = () => chooseIcon((icon) => {
    if (current().icon === icon) return
    remember()
    if (icon) current().icon = icon
    else delete current().icon
    show()
  }, current(), false, !!current().icon)
  $('#sketchDelete').onclick = () => {
    remember()
    delete pending.catches[selected]
    removeSketchButton(draft, selected)
    selected = draft.sketch.nodes[0]?.key
    setMode('add')
  }
  function step(redo) {
    if (gesture) return
    typing = null
    const state = history.step(snapshot(), redo)
    restore(state)
  }
  function restore(state) {
    draft = state.draft
    pending = state.pending
    selected = state.selected
    view = draft.sketch.paper || view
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
    delete current().loop
    show('It will stay here. Choose End pose to give it a new trip.')
    $('#sketchStart').focus()
  }
  $('#sketchUse').onclick = () => {
    pad.close()
    if (!sketchMoves(draft))
      for (const b of Object.values(draft.buttons)) delete b.finish
    applyDrawing('sketch', draft, pending)
  }
  $('#sketchCancel').onclick = () => {
    if (!Object.keys(pending.catches).length && JSON.stringify(initial) === JSON.stringify(draft)) pad.close()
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
    preview?.stop()
    drawing.destroy()
    path.removeAttribute('d')
  }
  pad.showModal()
  pad.scrollTop = 0
  show()
}
