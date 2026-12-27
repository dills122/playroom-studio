// The guides come from Connected's resolved paths and matrices. They are
// editor-only. No extra stops are added to a track by attaching a picture.
const wireHints = {
  orbit: 'Drag the dotted ring to move the planets together. Pull an orange diamond to stretch it.',
  lift: 'Drag the cable to move the whole lift. Pull either end to change its slope.',
  gears: 'Drag a circle to move one wheel. Drag the middle handle to move all three.',
  tree: 'Drag a branch to move its leaves. Grab the trunk to move the tree.',
  garden: 'Tug a stem to move its flower. Drag the pot handle to move the garden.',
  hive: 'Drag the honeycomb to move the hive. Tug the dotted trail to move its start.',
}
function wirePlan(key, report) {
  const shapes = [],
    parts = []
  const get = (k) => layoutLayer(report, k)
  const grip = (key, label, center, extra = {}) =>
    parts.push({ type: 'wire', key, label, center, ...extra })
  const control = (key) => parts.push(get(key))
  function track(id, key) {
    const l = get(id)
    if (l?.d) shapes.push({ key, id, d: l.d, matrix: l.matrix })
  }
  const dots = (key, controls) => controls.forEach((l) => shapes.push({ key, dot: l.center }))
  const nodes = report.controls.filter((l) => l.type === 'control')
  const mean = (pts) => ({
    x: pts.reduce((a, p) => a + p.x, 0) / pts.length,
    y: pts.reduce((a, p) => a + p.y, 0) / pts.length,
  })
  switch (key) {
    case 'orbit': {
      const ring = get('orbit')
      grip('solar', 'Whole orbit', ring.center)
      track('orbit', 'solar')
      dots('solar', nodes)
      for (const axis of ['x', 'y']) {
        const pt = { x: ring.x, y: ring.y }
        pt[axis] += (axis === 'x' ? ring.width : ring.height) / 2
        grip(
          'radius' + axis,
          axis === 'x' ? 'Orbit width' : 'Orbit height',
          ring.matrix.transformPoint(pt),
          { axis }
        )
      }
      break
    }
    case 'gears': {
      const hubs = [0, 1, 2].map((i) => get('hub' + i).center)
      grip('gearRig', 'All wheels', mean(hubs))
      for (const i of [0, 1, 2]) {
        const k = 'wheel' + i
        grip(k, 'Wheel ' + (i + 1), hubs[i])
        track('rim' + i, k)
        dots(
          k,
          nodes.filter((l) => l.parent === k)
        )
      }
      break
    }
    case 'lift': {
      grip('liftRig', 'Cable and cars', get('hook2').ends[0])
      track('cable', 'liftRig')
      for (let i = 0; i < 5; i++) track('hook' + i, 'liftRig')
      for (const i of [0, 1]) control('tower' + i)
      break
    }
    case 'garden': {
      grip('gardenRig', 'Whole garden', get('pot').center)
      for (const l of nodes) {
        control(l.key)
        track('stem' + l.key.slice(4), l.key)
      }
      break
    }
    case 'tree': {
      grip('tree', 'Whole tree', get('root').center, { caption: get('root').label })
      for (let i = 0; i < 3; i++) {
        const id = 'branch' + i
        const name = get('fork' + i).label
        grip(id, name + ' branch', get('fork' + i).center, { caption: name })
        track('trunk' + i, 'tree')
        track('bough' + i, id)
        for (let j = 0; j < 3; j++) track('twig' + (3 * i + j), id)
        dots(
          id,
          nodes.filter((l) => l.track === 'bough' + i)
        )
      }
      break
    }
    case 'hive': {
      grip('cluster', 'Whole hive', get('swarm').center)
      for (const l of nodes)
        shapes.push({ key: 'cluster', d: 'M' + l.bounds.map((p) => p.x + ' ' + p.y).join('L') + 'Z' })
      dots('cluster', nodes)
      control('flight')
      track('flightpath', 'flight')
    }
  }
  return { shapes, parts }
}
function paintWires(svg, plan, report, active, art, selected, variant) {
  const fragment = document.createDocumentFragment()
  const px = report.width / Math.max(1, svg.clientWidth)
  const scale = clamp(px, 0.85, 3.1)
  svg.setAttribute('viewBox', '0 0 ' + report.width + ' ' + report.height)
  function draw(parent, tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
    parent.append(el)
    return el
  }
  const group = (key, type, transform) =>
    draw(fragment, 'g', {
      'data-wire': key,
      class: type + (active === key ? ' chosen' : ''),
      transform: transform || '',
    })
  const transform = (x, y) => 'translate(' + x + ' ' + y + ') scale(' + scale + ')'
  for (const { key, id, d, dot, matrix } of plan.shapes) {
    if (dot) {
      draw(group(key, 'wireDot'), 'circle', { cx: dot.x, cy: dot.y, r: 5 * scale })
      continue
    }
    const g = group(key, 'wirePath', matrix?.toString())
    if (id && id !== 'flightpath') g.dataset.route = id
    draw(g, 'path', { d, class: 'wireCatch' })
    draw(g, 'path', { d, class: 'wireEdge' })
    draw(g, 'path', { d, class: 'wireLine' })
  }
  const positions = art.map((item) => picturePosition(item, report))
  // A full-size picture may fit closest to a different branch. Trace its
  // real attachment in the editor without adding another draggable line.
  const pin = art[selected]?.pin?.[variant]
  if (pin?.group && !pin.path) {
    const anchor = plan.parts.find((l) => wireGroup(plan, l.key) === pin.group)?.center
    if (anchor) {
      const pos = positions[selected]
      const x = (pos.x * report.width) / 100,
        y = (pos.y * report.height) / 100
      const r = (Math.min(58, pos.size) * report.width) / 200
      const dx = anchor.x - x,
        dy = anchor.y - y
      const span = Math.max(Math.abs(dx), Math.abs(dy))
      if (span > r + 32 * scale) {
        const startX = x + (r * dx) / span,
          startY = y + (r * dy) / span
        const link = draw(fragment, 'g', { class: 'pinGuide' })
        draw(link, 'line', { x1: startX, y1: startY, x2: anchor.x, y2: anchor.y })
        draw(link, 'circle', { cx: startX, cy: startY, r: 4 * scale })
      }
    }
  }
  for (const { key, center, axis, caption } of plan.parts) {
    const g = group(key, 'wireGrip', transform(center.x, center.y))
    draw(g, 'circle', { r: 21, fill: 'transparent' })
    if (axis) {
      draw(g, 'path', { class: 'knob dimension', d: 'M0 -17L17 0 0 17 -17 0Z' })
      draw(g, 'path', {
        class: 'wireArrow',
        d: 'M-9 0H9M-4 -5L-9 0 -4 5M4 -5L9 0 4 5',
        transform: axis === 'y' ? 'rotate(90)' : '',
      })
    } else if (caption) {
      // The grip sits on top of the branch name. Keep the name readable.
      const w = Math.min(88, Math.max(42, caption.length * 8 + 16), (report.width / scale) * 0.29)
      draw(g, 'rect', { class: 'knob', x: -w / 2, y: -14, width: w, height: 28, rx: 9 })
      const text = draw(g, 'text', { class: 'wireName', y: 5, 'text-anchor': 'middle' })
      text.textContent = caption
      if (caption.length * 8 > w - 8) {
        text.setAttribute('textLength', w - 8)
        text.setAttribute('lengthAdjust', 'spacingAndGlyphs')
      }
    } else {
      if (
        positions.some(
          (p) =>
            p.size <= 24 &&
            Math.hypot(center.x - (p.x * report.width) / 100, center.y - (p.y * report.height) / 100) <
              (p.size * report.width) / 200
        )
      )
        g.classList.add('overPicture')
      draw(g, 'circle', { class: 'knob', r: 14 })
      draw(g, 'path', {
        class: 'wireArrow',
        d: 'M-9 0H9M0 -9V9M-6 -3L-9 0 -6 3M6 -3L9 0 6 3M-3 -6L0 -9 3 -6M-3 6L0 9 3 6',
      })
    }
  }
  const grips = plan.parts.map((part) => part.center)
  for (const [i, item] of art.entries()) {
    const pos = positions[i]
    const x = (pos.x * report.width) / 100,
      y = (pos.y * report.height) / 100
    const d = (Math.min(58, pos.size) * report.width) / 200
    const pinned = !!item.pin?.[variant]?.group
    const g = draw(fragment, 'g', {
      'data-pin': i,
      class:
        'wirePin' +
        (item.size <= 24 && !item.play ? ' movable' : '') +
        (pinned ? ' pinned' : '') +
        (selected === i ? ' chosen' : ''),
    })
    draw(g, 'rect', { class: 'pinBox', x: x - d, y: y - d, width: d * 2, height: d * 2, rx: 14 })
    // Keep the touch area clear of the drawing handles and other pins.
    let badge
    for (const [sx, sy] of [
      [1, -1],
      [-1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const bx = clamp(x + d * sx, 16 * scale, report.width - 16 * scale)
      const by = clamp(y + d * sy, 16 * scale, report.height - 16 * scale)
      const gap = Math.min(...grips.map((pt) => Math.hypot(pt.x - bx, pt.y - by)))
      if (!badge || gap > badge.gap) badge = { x: bx, y: by, gap }
      if (gap >= 37 * scale) break
    }
    grips.push(badge)
    const tag = draw(g, 'g', { transform: transform(badge.x, badge.y) })
    draw(tag, 'circle', { r: 20, fill: 'transparent' })
    draw(tag, 'circle', { class: 'knob', r: 13 })
    draw(tag, 'path', { class: 'wireArrow', d: pinned ? 'M-6 0l4 5 9-10' : 'M-6 0H6M0 -6V6' })
  }
  svg.replaceChildren(fragment)
}
// A pointer may be on the badge or over the picture itself. Use either
// pickup point, then refine the nearest point on the actual painted line.
function wireGroup(plan, key) {
  const target = plan.parts.find((l) => l.key === key)
  const id = target?.edit?.move || key
  return (
    {
      solar: 'ring',
      radiusx: 'ring',
      radiusy: 'ring',
      tower0: 'liftRig',
      tower1: 'liftRig',
      cluster: 'swarm',
    }[id] || id
  )
}
function wireDrop(svg, plan, report, cursor, center, groups) {
  const r = svg.getBoundingClientRect()
  for (const p of [cursor, center]) {
    const hits = document
      .elementsFromPoint(
        r.left + (p.x * r.width) / report.width,
        r.top + (p.y * r.height) / report.height
      )
      .map((el) => el.closest('[data-wire]'))
      .filter(Boolean)
    if (!hits.length) continue
    const key = hits[0].dataset.wire
    const group = wireGroup(plan, key)
    if (!Object.hasOwn(groups, group)) continue
    const path = hits.find((el) => el.dataset.wire === key && el.dataset.route)?.dataset.route
    if (!path)
      return pinAt(report, group, (100 * center.x) / report.width, (100 * center.y) / report.height)
    return ridePin(report, group, path, p)
  }
  return pinAt(report, '', (100 * center.x) / report.width, (100 * center.y) / report.height)
}
function ridePin(report, group, path, p) {
  const sample = pathSampler(layoutLayer(report, path))
  let best = Infinity,
    t = 0
  function probe(fraction) {
    const pt = sample(fraction),
      distance = Math.hypot(pt.x - p.x, pt.y - p.y)
    if (distance < best) {
      best = distance
      t = fraction
    }
  }
  for (let i = 0; i <= 40; i++) probe(i / 40)
  for (let step = 1 / 80; step > 0.00005; step /= 2) {
    const mid = t
    probe(Math.max(0, mid - step))
    probe(Math.min(1, mid + step))
  }
  const pos = sample(t)
  return {
    ...pinAt(report, group, (100 * pos.x) / report.width, (100 * pos.y) / report.height),
    path,
    t,
  }
}

function shiftPin(report, pin, pos) {
  if (!pin?.path) return pinAt(report, pin?.group || '', pos.x, pos.y)
  const point = pathSampler(layoutLayer(report, pin.path))(pin.t)
  return {
    ...pin,
    ox: (pos.x * report.width) / 100 - point.x,
    oy: (pos.y * report.height) / 100 - point.y,
  }
}
// Use the matching grip as the anchor. Group origins can be far from the
// object, particularly for a branch, a flower or the second wheel.
function copyPin(key, pin, art, from, to) {
  const scale = to.width / from.width
  if (pin.path) return { ...pin, ox: (pin.ox || 0) * scale, oy: (pin.oy || 0) * scale }
  const anchor = (report) => {
    const plan = wirePlan(key, report)
    return plan.parts.find((l) => wireGroup(plan, l.key) === pin.group)?.center || plan.parts[0].center
  }
  const a = anchor(from),
    b = anchor(to),
    pos = picturePosition(art, from)
  return pinAt(
    to,
    pin.group,
    ((b.x + ((pos.x * from.width) / 100 - a.x) * scale) * 100) / to.width,
    ((b.y + ((pos.y * from.height) / 100 - a.y) * scale) * 100) / to.height
  )
}
