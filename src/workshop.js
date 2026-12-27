// Work on a small copy of the layout. The editor commits the result in one undo step.
const motionNames = {
  orbit: 'Tilt',
  garden: 'Grow',
  lift: 'Bend cable',
  gears: 'Spin',
  hive: 'Spread out',
  tree: 'Stretch',
}
const partHints = {
  orbit: 'Drag a small planet to move it. Drag the big one to move them all.',
  lift: 'Drag a tower to bend the cable. Pull on any car to move it.',
  gears: 'Drag the middle of a wheel or move one of its little buttons.',
  hive: 'Drag the title to move the hive. Try a single cell, the bee or the dotted trail.',
  tree: 'Move a leaf, tug a branch label or drag the bottom oval to move the tree.',
  garden: 'Drag a yellow center, tug a petal or move the planter. The stems follow.',
}
const workMoves = [
  [-1, 0],
  [0, -1],
  [0, 1],
  [1, 0],
]
const workSize = (a, axis) => (a[axis] || 0) + (a[axis === 'x' ? 'dx' : 'dy'] || 0)
// Picture buttons and game pieces sit in the layer above the drawing.
// Match the CSS size cap and edge clamping in place().
function pictureObstacles(frame, art) {
  const handles = frame.layers.filter((l) => l.type === 'art' && l.interactive).map((l) => l.key)
  const variant = frame.width === 520 ? 'tall' : 'wide'
  function obstacles(report) {
    return art.flatMap((a, i) => {
      if (!a.page && !a.play && !art.some((other) => a.id && other.target === 'art:' + a.id)) return []
      const pin = a.pin?.[variant]
      const pos = report ? picturePosition(a, report) : a
      const width = (Math.min(pos.size, 58) * frame.width) / 100
      return [
        {
          key: 'picture' + (i + 1),
          x: (frame.width * pos.x) / 100,
          y: clamp((frame.height * pos.y) / 100, width / 2, frame.height - width / 2),
          ...(pin && !report
            ? { x: pin.x, y: pin.y, parent: pin.group || undefined, upright: true }
            : {}),
          width,
          height: width,
          radius: 0,
          allowOverlap: handles,
        },
      ]
    })
  }
  if (art.some((a) => a.pin?.[variant]?.path)) return (f, v) => obstacles(Playroom.resolveConnected(f, v))
  return obstacles()
}
function gardenConstraint(frame, control, obstacles) {
  if (control.edit.petal != null) {
    const p = layoutLayer(frame, control.key),
      c = layoutLayer(frame, control.edit.flower)
    const base = Math.atan2(p.y - c.y, p.x - c.x)
    const x = workSize(p, 'x') - c.x,
      y = workSize(p, 'y') - c.y
    return (dx, dy, snap) => {
      const direction = Math.atan2(y + dy, x + dx)
      let angle = Math.atan2(Math.sin(direction - base), Math.cos(direction - base))
      let radius = Math.hypot(x + dx, y + dy)
      if (snap) {
        angle = Math.round(angle / 0.12) * 0.12
        radius = Math.round(radius / 4) * 4
      }
      // Keep the petal attached and leave a usable grip on its neighbors.
      angle = base + clamp(angle, -0.25, 0.25)
      radius = clamp(radius, 27, 42)
      return [Math.cos(angle) * radius - x, Math.sin(angle) * radius - y]
    }
  }
  const rig = layoutLayer(frame, 'gardenRig'),
    ox = rig.dx || 0,
    oy = rig.dy || 0
  const pot = layoutLayer(frame, 'pot'),
    px = workSize(pot, 'x') + ox,
    py = workSize(pot, 'y') + oy
  const heads = frame.layers
    .filter((l) => l.key.startsWith('bloom'))
    .map((l) => ({
      key: l.key,
      x: workSize(l, 'x') + ox,
      y0: l.y + l.bind.dy[0] + oy,
      y1: l.y + l.bind.dy[1] + oy,
    }))
  if (control.key === 'pot') {
    const top = Math.max(...heads.map((h) => Math.max(h.y0, h.y1))) + 128
    return (dx, dy) => [
      clamp(dx, 153 - px, frame.width - 153 - px),
      clamp(dy, top - py, frame.height - 64 - py),
    ]
  }
  const flower = heads.find((h) => h.key === control.edit.move)
  // A pair's relative Y varies linearly with Grow. If it changes sign,
  // their smallest vertical gap is zero, otherwise it's at one endpoint.
  return safeSlide((dx, dy) => {
    const x = flower.x + dx,
      start = flower.y0 + dy,
      end = flower.y1 + dy
    if (x < 64 || x > frame.width - 64 || Math.min(start, end) < 64 || Math.max(start, end) > py - 128)
      return false
    for (const a of obstacles) {
      if (a.parent === flower.key) continue
      const group = a.parent && layoutLayer(frame, a.parent)
      const ax = a.x + (group?.dx || 0) + (group && group !== rig ? ox : 0)
      const ay = a.y + (group?.dy || 0) + (group && group !== rig ? oy : 0)
      const xGap = Math.max(0, Math.abs(x - ax) - a.width / 2)
      const yGap = Math.max(
        0,
        Math.min(start, end) - ay - a.height / 2,
        ay - a.height / 2 - Math.max(start, end)
      )
      if (xGap ** 2 + yGap ** 2 < 57 ** 2) return false
    }
    return heads.every((b) => {
      if (b === flower) return true
      const a0 = start - b.y0,
        a1 = end - b.y1
      const gap = a0 * a1 <= 0 ? 0 : Math.min(Math.abs(a0), Math.abs(a1))
      return (x - b.x) ** 2 + gap ** 2 >= 128 ** 2
    })
  })
}
// Keep the last accepted motion on a blocked axis instead of jumping
// back to the start of the drag. Refine to the edge to handle fast throws.
function safeSlide(fits) {
  let last = [0, 0]
  return (x, y) => {
    if (fits(x, y)) return (last = [x, y])
    const result = last.slice()
    for (const i of Math.abs(x - last[0]) > Math.abs(y - last[1]) ? [0, 1] : [1, 0]) {
      let low = result[i],
        high = i ? y : x
      if (low === high) continue
      result[i] = high
      if (fits(...result)) continue
      // When already pressed against a stop, one subpixel probe avoids
      // searching the whole blocked distance on every pointer event.
      result[i] = low + clamp(high - low, -0.5, 0.5)
      if (!fits(...result)) {
        result[i] = low
        continue
      }
      low = result[i]
      for (let k = 0; k < 10 && Math.abs(low - high) > 0.5; k++) {
        result[i] = (low + high) / 2
        if (fits(...result)) low = result[i]
        else high = result[i]
      }
      result[i] = low
    }
    return (last = result)
  }
}

// Ask the connected engine about the current pose and both ends during
// a drag. Check intermediate poses at release, including fast throws.
function partConstraint(frame, original, source, resolved, value, obstacles, resize) {
  const baseline = structuredClone(frame)
  const slot = frame.layers.indexOf(source)
  // A petal's editing grip is smaller than the flower link in the saved site.
  // Leave room for the full link when moving the entire garden.
  function targets(f) {
    if (source.key !== 'gardenRig') return f
    return {
      ...f,
      layers: f.layers
        .filter((l) => l.edit?.petal == null)
        .map((l) => (l.type === 'control' ? { ...l, width: 114, height: 114 } : l)),
    }
  }
  const problems = (f, v) => Playroom.resolveConnected(targets(f), v, null, 1, obstacles).issues
  const usable = (issue) => issue.code !== 'under-44px'
  const known = new Map()
  const collision = (issue, v) => {
    if (!usable(issue)) return false
    // A previously saved drawing can already have collisions. Allow
    // the author to fix one at a time instead of freezing all movement.
    if (!known.has(v)) known.set(v, problems(baseline, v))
    return !known.get(v).some((i) => i.code === issue.code && i.keys.join() === issue.keys.join())
  }
  const poses = new Set([value, 0, 100])
  let first = value
  const candidate = { ...frame, layers: structuredClone(frame.layers) }
  const tower = source.key.startsWith('tower')
  function fits(x, y) {
    if (resize) resize(candidate, x, y)
    else candidate.layers[slot] = Playroom.moveLayer(source, resolved, x, y)
    const rig = layoutLayer(candidate, 'gearRig')
    if (rig) {
      for (const wheel of candidate.layers.filter((l) => l.key.startsWith('wheel'))) {
        const cx = workSize(wheel, 'x') + (rig.dx || 0),
          cy = workSize(wheel, 'y') + (rig.dy || 0)
        const r = layoutLayer(candidate, 'cog' + wheel.key.slice(-1)).width / 2
        if (cx < r || cy < r || cx > frame.width - r || cy > frame.height - r) return false
      }
    }
    if (tower) rigLift(candidate, original)
    if (problems(candidate, first).some((i) => collision(i, first))) return false
    for (const v of poses)
      if (v !== first && problems(candidate, v).some((i) => collision(i, v))) {
        first = v
        return false
      }
    return true
  }
  const slide = safeSlide(fits)
  const constrain = (x, y) => slide(x, y)
  constrain.check = () => {
    const bad = Playroom.inspectRange(targets(frame), { obstacles }).issues.find(
      (i) => usable(i) && i.values.some((v) => collision(i, v))
    )
    if (!bad) return null
    for (const v of [bad.values[0], bad.values.at(-1), bad.values[Math.floor(bad.values.length / 2)]])
      poses.add(v)
    return safeSlide(fits)
  }
  return constrain
}
function moveParts(project, starter, onApply) {
  const dialog = $('#workshop'),
    board = $('#workBoard'),
    view = $('#workView')
  const size = $('#workSize'),
    part = $('#workPart'),
    dial = $('#workDial'),
    grid = $('#workGrid')
  const controller = new AbortController()
  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: controller.signal })
  const initial = {
    buttons: project.buttons,
    value: project.value,
    layout: project.layout || { wide: {}, tall: {} },
    pins: project.pages[0].art.map((a) => a.pin || null),
  }
  const art = project.pages[0].art.map((a) => ({ ...a }))
  const wires = $('#wireCanvas'),
    picture = $('#wirePicture'),
    parent = $('#wireParent'),
    overlay = $('#workOverlay')
  const names = pinGroups[project.starter]
  let wire = false,
    plan,
    previousPart,
    previousWire
  const history = [],
    again = []
  let draft = structuredClone(initial),
    drawing,
    model,
    active,
    gesture,
    raf,
    zoom = false,
    tuning = false
  const variant = () => size.value
  const frame = () => drawing[variant()]
  const report = () => model.report
  const selected = () => (wire ? plan.parts : report().controls).find((l) => l.key === active)
  const screens = [...dialog.querySelectorAll('[data-screen]')]
  let shownPin
  function display() {
    art.forEach((a, i) => place(overlay.children[i], picturePosition(a, report())))
    if (!wire) return
    plan = wirePlan(project.starter, report())
    paintWires(wires, plan, report(), active, art, picture.selectedIndex, variant())
    parent.value = art[picture.selectedIndex]?.pin?.[variant()]?.group || ''
    const pin = picture.value + '/' + parent.value
    if (pin !== shownPin) {
      updateChoice(picture)
      updateChoice(parent)
      shownPin = pin
    }
  }
  const info = (text, warn = false) => {
    $('#workResult').textContent = text
    $('#workResult').toggleAttribute('data-warn', warn)
    $('#workResult').removeAttribute('data-good')
  }
  const picker = (key) => {
    active = key
    part.value = key
    updateChoice(part)
    const axis = selected()?.axis
    $('#workArrows').classList.toggle('resize', !!axis)
    const directions =
      axis === 'x'
        ? ['Narrower', '', '', 'Wider']
        : axis === 'y'
        ? ['', 'Shorter', 'Taller', '']
        : ['←', '↑', '↓', '→']
    for (const [i, b] of [...$('#workArrows').children].entries()) {
      b.hidden = !directions[i]
      b.textContent = directions[i]
      b.setAttribute('aria-label', axis ? directions[i] : 'Move ' + ['left', 'up', 'down', 'right'][i])
    }
    if (wire) display()
    for (const layer of board.querySelectorAll('[data-layer]'))
      layer.toggleAttribute('data-chosen', !wire && layer.dataset.layer === key)
  }
  function status() {
    $('#workUndo').disabled = !history.length
    $('#workRedo').disabled = !again.length
    if (selected()?.axis) return info('Pull the orange diamond or try the two buttons.')
    if (wire && art.length)
      return info(
        parent.value
          ? 'The green check means your picture will come along.'
          : 'Drag the + on your picture to a line to pin it there.'
      )
    info('Tap the arrows for tiny moves.')
  }
  function fitView() {
    const ratio = frame().width / frame().height
    const drawingRoom =
      Math.floor(innerHeight * 0.96) -
      $('#workGuide').offsetHeight -
      $('.workTop').offsetHeight -
      $('.workTools').offsetHeight -
      $('.workMotionRow').offsetHeight -
      108
    const room = Math.max(
      220,
      Math.min(drawingRoom, innerWidth <= 820 ? innerHeight * 0.54 : innerHeight)
    )
    view.style.maxWidth = Math.floor(room * ratio) + 4 + 'px'
    view.style.height = zoom ? Math.ceil(view.clientWidth / ratio) + 4 + 'px' : ''
    model.refresh()
  }
  function render() {
    for (const b of screens) b.setAttribute('aria-pressed', b.dataset.screen === variant())
    art.forEach((a, i) => (a.pin = draft.pins[i]))
    drawing = scene({ ...project, ...draft }, starter, null, true)
    dial.value = draft.value
    if (!model) model = Playroom.connected(board, drawing, { variant: variant(), mode: 'presentation' })
    else model.update(drawing, variant())
    fitView()
    // The part picker is a single keyboard stop for up to 57 drawing targets.
    for (const hit of board.querySelectorAll('.pr-hit')) hit.tabIndex = -1
    markLinks(board, project)
    display()
    const list = wire ? plan.parts : report().controls
    if (!wire && project.starter === 'garden') {
      const flowers = list.filter((l) => l.type === 'control')
      const groups = flowers.map((l) => {
        const group = document.createElement('optgroup')
        group.label = l.label
        group.append(new Option(l.edit.name, l.key))
        for (const petal of list.filter((a) => a.edit?.flower === l.key && a.edit?.petal != null)) {
          group.append(new Option(petal.edit.name, petal.key))
        }
        return group
      })
      part.replaceChildren(...groups, new Option('Planter', 'pot'))
    } else part.replaceChildren(...list.map((l) => new Option(l.edit?.name || l.label, l.key)))
    picker(
      list.some((l) => l.key === active)
        ? active
        : wire
        ? list[0].key
        : list.find((l) => l.edit?.move)?.key || list[0].key
    )
    status()
  }
  function centerView() {
    const l = selected()
    if (!zoom || !l) return
    view.scrollLeft = (l.center.x / frame().width) * board.clientWidth - view.clientWidth / 2
    view.scrollTop = (l.center.y / frame().height) * board.clientHeight - view.clientHeight / 2
  }
  function resetZoom() {
    view.classList.toggle('zoomed', zoom)
    $('#zoom').setAttribute('aria-pressed', zoom)
    const name = zoom ? 'Zoom out' : 'Zoom in'
    $('#zoom span').textContent = name
    $('#zoom').title = name
    $('#zoom').setAttribute('aria-label', name)
    if (!zoom) view.style.height = ''
    fitView()
    display()
    centerView()
  }
  function step(from, to) {
    if (gesture || !from.length) return
    to.push(draft)
    draft = from.pop()
    render()
  }
  function rememberMove(next) {
    history.push(draft)
    if (history.length > 50) history.shift()
    again.length = 0
    draft = next
  }
  function commit(next) {
    rememberMove(next)
    render()
  }
  function startMove() {
    const hit = selected(),
      id = hit.axis ? 'ring' : hit.edit?.move || hit.key
    const layer = layoutLayer(frame(), id),
      resolved = layoutLayer(report(), id)
    const obstacles = pictureObstacles(frame(), art)
    const base = draft.layout[variant()].ringSize || [0, 0]
    const resize = hit.axis ? (f, x, y) => setRingSize(f, [base[0] + x, base[1] + y]) : null
    const constrain =
      project.starter === 'garden' && id !== 'gardenRig'
        ? gardenConstraint(
            frame(),
            hit,
            typeof obstacles === 'function' ? obstacles(frame(), draft.value) : obstacles
          )
        : partConstraint(frame(), starter[variant()], layer, resolved, draft.value, obstacles, resize)
    return { id: resize ? 'ringSize' : id, hit, layer, resolved, constrain, resize, delta: [0, 0] }
  }
  function move(start, dx, dy, constrain = start.constrain) {
    const snap = grid.checked
    if (snap && start.hit.edit?.petal == null) {
      dx = Math.round(dx / 10) * 10
      dy = Math.round(dy / 10) * 10
    }
    const [x, y] = constrain(dx, dy, snap)
    start.accepted = [x, y]
    const blocked = Math.hypot(dx - x, dy - y) > 1
    board.toggleAttribute('data-edge', blocked)
    const petal = start.hit.edit?.petal != null
    if (blocked)
      info(
        petal
          ? 'Petals stay attached. Drag the center to move the flower.'
          : 'That’s the edge. Leave room for the drawing to move.',
        true
      )
    else
      info((start.hit.edit?.name || start.hit.label) + ' · ' + (snap ? 'Snapping on' : 'Moving freely'))
    if (start.resize) {
      start.resize(frame(), x, y)
      start.delta = [x, y]
    } else {
      const shifted = Playroom.moveLayer(start.layer, start.resolved, x, y)
      const shift = (l, k) => l.bind?.[k]?.[0] ?? l[k] ?? 0
      start.delta = ['dx', 'dy'].map((k) => shift(shifted, k) - shift(start.layer, k))
      frame().layers[frame().layers.indexOf(layoutLayer(frame(), start.id))] = shifted
    }
    if (project.starter === 'lift') rigLift(frame(), starter[variant()])
    model.update(drawing, variant())
    display()
  }
  function settle(start) {
    let trimmed = false
    for (let pass = 0; pass < 3; pass++) {
      const correction = start.constrain.check?.()
      if (!correction) break
      if (pass === 2) {
        render()
        info('That would cover another part as it moves. Try a smaller move.', true)
        return
      }
      move(start, ...start.accepted, correction)
      trimmed = true
    }
    const [x, y] = start.delta
    if (Math.hypot(x, y) < 0.1) {
      render()
      info('At the edge. Try a different direction.', true)
      return
    }
    const next = structuredClone(draft),
      hit = start.hit
    const frames = hit.edit?.petal != null ? ['wide', 'tall'] : [variant()]
    for (const v of frames) {
      const button =
        hit.type === 'control' && (!hit.edit?.move || hit.edit.flower) ? next.buttons[hit.key] : null
      const deltas = button ? button : next.layout[v]
      const name = button ? v : start.id
      const [a, b] = deltas[name] || [0, 0]
      deltas[name] = [a + x, b + y].map((n) => Math.round(n * 1e6) / 1e6)
    }
    commit(next)
    if (trimmed) info('Stopped here so the parts have room to move.', true)
  }
  function point(e) {
    return Playroom.screenToScene(board.querySelector('.pr-drawing'), frame(), e.clientX, e.clientY)
  }
  function nearest(e, p) {
    const actual = e.target.closest('.pr-hit')?.dataset.key
    const halo = ((e.pointerType === 'touch' ? 12 : 6) * frame().width) / board.clientWidth
    let best = Infinity,
      key,
      support
    for (const l of report().controls) {
      const dx = Math.abs(p.x - l.center.x),
        dy = Math.abs(p.y - l.center.y)
      const dist = Math.hypot(dx, dy)
      if (dist <= l.edit?.reach) support = l.key
      if (l.key.startsWith('tower') && dx <= 20 + halo && p.y >= l.center.y && p.y <= frame().height - 36)
        support = l.key
      if (l.edit?.flower && l.type === 'control' && dist <= 25) return l.key
      const gap = Math.hypot(
        Math.max(0, l.box.left - p.x, p.x - l.box.right),
        Math.max(0, l.box.top - p.y, p.y - l.box.bottom)
      )
      if (l.key !== actual && gap > halo) continue
      const score = l.edit?.flower ? dist : gap + (l.key === actual ? -2 : 0) + dist / 2000
      if (score < best) {
        best = score
        key = l.key
      }
    }
    return key || support
  }
  function updateDrag() {
    raf = null
    if (!gesture?.started) return
    const { p, q } = gesture
    if (gesture.last?.x === q.x && gesture.last?.y === q.y) return
    const { start } = gesture
    const dx = q.x - p.x,
      dy = q.y - p.y
    if (start.pin != null) movePin(start, dx, dy)
    else if (start.resize) {
      const local = start.resolved.space.inverse().transformPoint({ x: dx, y: dy, w: 0 })
      move(start, start.hit.axis === 'x' ? local.x * 2 : 0, start.hit.axis === 'y' ? local.y * 2 : 0)
    } else move(start, dx, dy)
    gesture.last = q
  }
  function finish(cancel = false) {
    if (!gesture) return
    cancelAnimationFrame(raf)
    if (!cancel && gesture.started) updateDrag()
    const last = gesture
    gesture = raf = null
    board.classList.remove('grabbing')
    if (board.hasPointerCapture(last.id)) board.releasePointerCapture(last.id)
    if (!last.started) return
    if (cancel) render()
    else if (last.start.pin != null) savePin(last.start.pin, last.start.next)
    else settle(last.start)
    board.removeAttribute('data-edge')
  }
  function nudge(i) {
    if (gesture) return
    const m = startMove(),
      [x, y] = workMoves[i]
    const amount = grid.checked ? 10 : m.hit.edit?.petal != null ? 3 : 6
    if (m.resize)
      move(m, m.hit.axis === 'x' ? (x || y) * amount : 0, m.hit.axis === 'y' ? (y || x) * amount : 0)
    else move(m, x * amount, y * amount)
    settle(m)
    board.removeAttribute('data-edge')
  }
  function check() {
    const issues = []
    const site = scene({ ...project, ...draft }, starter, null)
    for (const v of ['wide', 'tall']) {
      const sweep = Playroom.inspectRange(site[v], { obstacles: pictureObstacles(site[v], art) })
      for (const issue of sweep.issues) if (issue.code !== 'under-44px') issues.push({ v, ...issue })
    }
    const { wideOnly, tallOnly } = Playroom.compareFrames(site)
    const n = wideOnly.length + tallOnly.length
    if (issues.length) {
      const { v, keys, code } = issues[0]
      const names = keys
        .map((k) => layoutLayer(site[v], k)?.label || k.replace('picture', 'picture '))
        .join(' and ')
      const screen = v === 'wide' ? 'Wide' : 'Tall'
      info(
        'On ' +
          screen +
          ', ' +
          (['overlap', 'obstructed'].includes(code)
            ? 'move ' + names + ' apart.'
            : 'move ' + names + ' closer to the middle.'),
        true
      )
    } else {
      info(
        '✓ Your buttons fit on both screens!' +
          (n
            ? ' ' +
              n +
              (n === 1 ? ' extra button is' : ' extra buttons are') +
              ' on ' +
              (wideOnly.length ? 'Wide' : 'Tall') +
              '.'
            : '')
      )
      $('#workResult').setAttribute('data-good', '')
    }
  }
  function savePin(i, pin) {
    const next = structuredClone(draft)
    next.pins[i] = { ...next.pins[i], [variant()]: pin }
    commit(next)
    info(
      pin.group
        ? 'Pinned! Drag the drawing to see your picture move.'
        : 'Your picture stays here when the drawing moves.'
    )
  }
  function movePin(start, dx, dy) {
    const i = start.pin,
      a = art[i]
    const x = clamp(start.pos.x + (dx * 100) / frame().width, a.size / 2, 100 - a.size / 2)
    const edge = (Math.min(29, a.size / 2) * frame().width) / frame().height
    const y = clamp(start.pos.y + (dy * 100) / frame().height, edge, 100 - edge)
    start.next = wireDrop(
      wires,
      plan,
      report(),
      gesture.q,
      { x: (x * frame().width) / 100, y: (y * frame().height) / 100 },
      names
    )
    const group = start.next.group
    art[i].pin = { ...draft.pins[i], [variant()]: start.next }
    display()
    info(
      group
        ? 'Release to attach to ' + names[group] + '.'
        : 'Move the picture over a line or handle to attach it.'
    )
  }
  function setMode(on) {
    finish(true)
    if (wire) previousWire = active
    else previousPart = active
    wire = on
    shownPin = null
    active = wire ? previousWire : previousPart
    dialog.toggleAttribute('data-wires', wire)
    $('#partsMode').setAttribute('aria-pressed', !wire)
    $('#wiresMode').setAttribute('aria-pressed', wire)
    $('#workGuide').textContent = (wire ? wireHints : partHints)[project.starter]
    $('#wirePins').hidden = !wire || !art.length
    board.setAttribute(
      'aria-label',
      wire ? 'Move the group with arrow keys' : 'Move the selected part with arrow keys'
    )
    if (!wire) wires.replaceChildren()
    render()
    centerView()
  }
  dialog.dataset.theme = project.theme
  dialog.dataset.starter = project.starter
  $('#workTitle').textContent = project.pages[0].title.trim() || starter.title
  $('#workMotion').textContent = motionNames[project.starter]
  size.value = innerWidth < 650 ? 'tall' : 'wide'
  grid.checked = !!project.pages[0].grid
  artwork(overlay, project, project.pages[0])
  overlay.inert = true
  picture.replaceChildren(...art.map((a, i) => new Option(pieceName(a, i), i)))
  parent.replaceChildren(
    new Option('Stay here', ''),
    ...Object.entries(names).map(([k, name]) => new Option(name, k))
  )
  if (project.starter === 'garden') {
    for (const [k, b] of Object.entries(project.buttons)) {
      const option = parent.querySelector('[value="bloom' + k.slice(4) + '"]')
      if (option) option.textContent = labelFor(project, k, controls(starter).get(k)) + ' flower'
    }
  }
  dialog.showModal()
  setMode(false)
  resetZoom()
  listen($('#wiresMode'), 'click', () => setMode(true))
  listen($('#partsMode'), 'click', () => setMode(false))
  listen(picture, 'change', display)
  for (const b of screens)
    listen(b, 'click', () => {
      size.value = b.dataset.screen
      size.dispatchEvent(new Event('change'))
    })
  listen(parent, 'change', () => {
    const i = picture.selectedIndex
    const pos = picturePosition(art[i], report())
    savePin(i, pinAt(report(), parent.value, pos.x, pos.y))
  })
  listen(size, 'change', () => {
    finish(true)
    render()
    centerView()
  })
  listen($('#zoom'), 'click', () => {
    zoom = !zoom
    resetZoom()
  })
  listen(dial, 'input', () => {
    if (!tuning) {
      rememberMove(structuredClone(draft))
      status()
      tuning = true
    }
    draft.value = dial.valueAsNumber
    drawing.value = draft.value
    model.set(draft.value)
    display()
  })
  listen(dial, 'change', () => {
    tuning = false
  })
  listen(part, 'change', () => {
    picker(part.value)
    status()
    centerView()
  })
  listen($('#workUndo'), 'click', () => step(history, again))
  listen($('#workRedo'), 'click', () => step(again, history))
  listen($('#workReset'), 'click', () => {
    commit(structuredClone(initial))
    info('Back to the start. Tap Undo to get your changes back.')
  })
  listen($('#workCheck'), 'click', check)
  listen($('#cancelLayout'), 'click', () => dialog.close())
  listen($('#useLayout'), 'click', () => {
    finish(false)
    dialog.close()
    const { pins, ...changes } = draft
    if (JSON.stringify(draft) !== JSON.stringify(initial)) onApply(changes, pins)
  })
  for (const [i, b] of [...$('#workArrows').children].entries()) listen(b, 'click', () => nudge(i))
  listen($('#workSheet'), 'pointerdown', (e) => {
    if (e.button || gesture || !e.isPrimary) return
    const p = point(e)
    const pin = wire ? e.target.closest('[data-pin]')?.dataset.pin : undefined
    const key = wire
      ? e.target.closest('[data-wire]')?.dataset.wire ||
        (pin != null ? active : !zoom && plan.parts[0].key)
      : nearest(e, p)
    if (!key) return
    e.preventDefault()
    board.focus({ preventScroll: true })
    board.setPointerCapture(e.pointerId)
    if (pin != null) picture.selectedIndex = Number(pin)
    picker(key)
    status()
    if (pin != null) info('Drag this badge onto a line, or choose what the picture moves with.')
    gesture = { id: e.pointerId, p, q: p, x: e.clientX, y: e.clientY, pin }
  })
  listen(board, 'pointermove', (e) => {
    if (!gesture || gesture.id !== e.pointerId) return
    if (!gesture.started) {
      if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) < (e.pointerType === 'touch' ? 5 : 3))
        return
      gesture.started = true
      gesture.start =
        gesture.pin == null
          ? startMove()
          : { pin: Number(gesture.pin), pos: picturePosition(art[gesture.pin], report()) }
      board.classList.add('grabbing')
    }
    gesture.q = point(e)
    if (!raf) raf = requestAnimationFrame(updateDrag)
  })
  listen(board, 'pointerup', (e) => {
    if (gesture?.id !== e.pointerId) return
    gesture.q = point(e)
    finish()
  })
  for (const name of ['pointercancel', 'lostpointercapture'])
    listen(board, name, (e) => {
      if (e.target === board && e.pointerId === gesture?.id) finish(true)
    })
  listen(window, 'blur', () => finish(true))
  listen(window, 'resize', () => {
    finish(true)
    fitView()
    display()
  })
  listen(board, 'focusin', (e) => {
    if (e.target.dataset.key) {
      picker(e.target.dataset.key)
      status()
    }
  })
  listen(dialog, 'cancel', (e) => {
    if (gesture) {
      e.preventDefault()
      finish(true)
    }
  })
  listen(window, 'keydown', (e) => {
    if (!dialog.open) return
    if (e.key === 'Escape' && gesture) {
      e.preventDefault()
      finish(true)
      return
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      if (e.shiftKey) step(again, history)
      else step(history, again)
    }
    if (!board.contains(e.target)) return
    const i = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'].indexOf(e.key)
    if (i >= 0) {
      e.preventDefault()
      nudge(i)
    }
  })
  listen(dialog, 'close', () => {
    cancelAnimationFrame(raf)
    gesture = null
    model.destroy()
    controller.abort()
  })
}
