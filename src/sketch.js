// Shared by the pad, main editor and offline player. Older sketches omit the
// optional icon, path style, stroke width and slider name.
const inks = ['#212c52', '#c83660', '#1767c2', '#138154', '#8b44c4', '#ef911a', '#ffffff']
const penWidths = { Fine: 4, Pen: 8, Marker: 20 }
const trails = {
  Line: { kind: 'straight' },
  Dots: { kind: 'straight', dash: '2 14', stroke: 8 },
  Curve: { kind: 'curve', bend: 0.8 },
}
const sketchLimits = { nodes: 40, paths: 200, points: 20000, joins: 120 }
// Dependencies stay on one page. A link navigates away and a drag is
// handled by the play board, so neither is a usable first tap.
function canFollow(model, key, first) {
  const seen = new Set([key])
  while (first) {
    const node = model.sketch.nodes.find((n) => n.key === first)
    if (!node || node.drag || model.buttons[first]?.page || seen.has(first)) return false
    seen.add(first)
    first = model.buttons[first]?.after
  }
  return true
}
function tidyOrder(model) {
  if (model.starter !== 'sketch') return
  for (const { key, drag } of model.sketch.nodes) {
    const b = model.buttons[key]
    if (drag || !canFollow(model, key, b.after)) delete b.after
  }
}
function motionLabel(model) {
  return (model.starter === 'sketch' && model.sketch.motion?.trim()) || motionNames[model.starter]
}
function inkBounds(paths) {
  let left = 100, top = 100, right = 0, bottom = 0
  for (const stroke of paths) for (const [x, y] of stroke.points) {
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x)
    bottom = Math.max(bottom, y)
  }
  return { left, top, right, bottom, x: (left + right) / 2, y: (top + bottom) / 2 }
}
function inkLayer(paths, width, height, ox = 0, oy = 0) {
  const line = (points) => points.map(([x, y]) =>
    Math.round(x * width / 100 - ox) + ' ' + Math.round(y * height / 100 - oy)).join(' L')
  const svg = paths.map(({ ink, points, holes, pen = 'Pen' }) => {
    const d = line(points)
    if (holes) return '<path d="M' + [d, ...holes.map(line)].join('Z M') + 'Z" fill-rule="evenodd" fill="' +
      inks[ink] + '" stroke="' + inks[ink] + '" stroke-width="2"/>'
    return '<path d="M' + d + ' l0.1 0" stroke="' + inks[ink] + '" fill="none" stroke-width="' +
      penWidths[pen] + '" stroke-linecap="round" stroke-linejoin="round"/>'
  }).join('')
  return { type: 'art', key: 'ink', label: 'My drawing', width, height, x: width / 2, y: height / 2, svg }
}
function sketchButton(dot, index, width, height) {
  // A spot is a transparent Connected control over the ink. It shares
  // the same key, keyboard handling and drop rules as a visible button.
  const diameter = dot.spot && Math.round(Math.min(width, height) * dot.spot / 100)
  const box = dot.art && inkBounds(dot.art)
  const w = box ? clamp((box.right - box.left) * width / 100 + 20, 60, width)
    : dot.trace ? dot.span[0] * width / 100 : diameter || (width === 520 ? 128 : 158)
  const h = box ? clamp((box.bottom - box.top) * height / 100 + 20, 60, height)
    : dot.trace ? dot.span[1] * height / 100 : dot.oval ? diameter * .55 : diameter || (dot.icon ? 110 : 66)
  const margin = sketchMargin(dot, w, h)
  const x = (n) => clamp(width * n / 100, margin[0], width - margin[0])
  const y = (n) => clamp(height * n / 100, margin[1], height - margin[1])
  const layer = {
    type: 'control', key: dot.key, label: 'Button ' + (index + 1),
    width: w, height: h, x: x(dot.x), y: y(dot.y), radius: 22, caption: 'Button', fontSize: 24,
    bind: { x: [x(dot.x), x(dot.endX)], y: [y(dot.y), y(dot.endY)] },
  }
  if (box || diameter) {
    delete layer.caption
    layer.bare = true
    layer.label = (box ? 'Drawing ' : 'Spot ') + (index + 1)
    layer.radius = box ? 8 : Math.min(w, h) / 2
    if (box) layer.svg = inkLayer(dot.art, width, height, box.x * width / 100 - w / 2,
      box.y * height / 100 - h / 2).svg
    if (dot.trace) layer.svg = '<path class="spotTrace" d="M' +
      dot.trace.map(([x, y]) => x * w / 100 + ' ' + y * h / 100).join(' L') + 'Z"/>'

  } else if (dot.icon) {
    layer.captionY = h - 22
    layer.svg = '<g transform="translate(' + (w / 2 - 34) + ' 4) scale(.68)" fill="none" ' +
      'stroke="#182944" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">' +
      stamps[dot.icon] + '</g>'
  }
  return layer
}
// A nudge in the main editor translates the entire path on this screen.
// Linear interpolation stays on the paper if both ends fit.
function sketchMargin(item, w, h) {
  return item.bare || item.art || item.spot ? [w / 2, h / 2] : [w / 2 + 6, h / 2 + 8]
}
function sketchShift(layer, frame, [dx, dy]) {
  const [x, y] = sketchMargin(layer, layer.width, layer.height)
  return [
    clamp(dx, x - Math.min(...layer.bind.x), frame.width - x - Math.max(...layer.bind.x)),
    clamp(dy, y - Math.min(...layer.bind.y), frame.height - y - Math.max(...layer.bind.y)),
  ]
}
function sketchDrawing(model) {
  const { nodes, paths, joins, trail = 'Line' } = model.sketch
  function frame(width, height) {
    const layers = []
    if (paths.length) layers.push(inkLayer(paths, width, height))
    joins.forEach(([from, to], i) => {
      layers.push({ type: 'connector', key: 'line' + i, label: 'Line', from, to, stroke: 6, ...trails[trail] })
    })
    nodes.forEach((dot, i) => layers.push(sketchButton(dot, i, width, height)))
    return { width, height, layers }
  }
  return {
    format: 'playroom-connected', version: 1, title: 'My drawing', parameter: motionLabel(model),
    // New paper keeps its proportions at every width. Older projects
    // keep both original frame sizes and independent layout offsets.
    value: model.value,
    wide: model.sketch.paper === 'tall' ? frame(520, 775) : frame(1000, 580),
    tall: model.sketch.paper === 'wide' ? frame(1000, 580) : frame(520, 775),
  }
}
function setPaperShape(paper, source) {
  const shape = source?.starter === 'sketch' && source.sketch.paper
  if (shape) paper.dataset.shape = shape
  else delete paper.dataset.shape
}
function sketchMoves(source) {
  return source.sketch.nodes.some((a) => a.x !== a.endX || a.y !== a.endY)
}
function drawingFor(source, library) {
  return source.starter === 'sketch' ? sketchDrawing(source) : library[source.starter]
}

// Run trips on the same Connected coordinates as the slider. Only a runtime
// copy changes. Re-resolving it keeps joins and touch targets on the artwork.
function inkPerformance(spec, model, drawing, root, toggle, slider, { visitor, explicit }) {
  const tracks = model.sketch.nodes.filter((n) => n.art && (n.loop || n.drag)).map((dot) => {
    const layers = [spec.wide, spec.tall].map(({ width, height, layers }) => {
      const layer = layers.find((l) => l.key === dot.key)
      return { layer, width, height, bind: structuredClone(layer.bind) }
    })
    return { dot, layers }
  })
  // A manual trip must never start moving just because a neighbor loops.
  // Otherwise let the slider follow the first moving cutout. Each track
  // continues from the last hand-set position at its own speed.
  const moves = (n) => n.x !== n.endX || n.y !== n.endY
  const manual = model.sketch.nodes.some((n) => !n.loop && moves(n))
  const output = visitor && slider.parentElement.querySelector('output')
  let frame, last, elapsed = 0, playing = false
  let phase = Math.acos(1 - slider.valueAsNumber / 50)
  function render() {
    let leader
    for (const { layers, dot, position } of tracks) {
      const progress = dot.loop ? (1 - Math.cos(phase + 2 * Math.PI * elapsed / (dot.loop * 1000))) / 2 : slider.valueAsNumber / 100
      if (!manual && dot.loop && !position && moves(dot)) leader ??= Math.round(progress * 100)
      for (const { layer, width, height, bind } of layers) {
        for (const axis of ['x', 'y']) {
          const [a, b] = bind[axis]
          const n = position
            ? position[axis] * (axis === 'x' ? width : height) / 100 - (layer['d' + axis] || 0)
            : a + (b - a) * progress
          layer.bind[axis] = [n, n]
        }
      }
    }
    if (leader != null && leader !== slider.valueAsNumber) {
      slider.value = leader
      if (output) output.value = leader
    }
    drawing.set(slider.valueAsNumber)
  }
  function tick(now) {
    if (!playing) return
    if (!last || now - last >= 30) {
      if (last) elapsed += Math.min(100, now - last)
      last = now
      render()
    }
    frame = requestAnimationFrame(tick)
  }
  function play(on) {
    playing = on
    cancelAnimationFrame(frame)
    toggle.textContent = on ? 'Ⅱ Pause' : '▶ Play'
    if (output) output.setAttribute('aria-live', on ? 'off' : 'polite')
    last = 0
    if (on) frame = requestAnimationFrame(tick)
  }
  const canPlay = tracks.some(({ dot }) => dot.loop && moves(dot))
  toggle.hidden = !canPlay
  toggle.onclick = () => play(!playing)
  play(canPlay && (explicit || !matchMedia('(prefers-reduced-motion: reduce)').matches))
  return {
    stop() {
      play(false)
      toggle.hidden = true
      toggle.onclick = null
    },
    scrub() {
      play(false)
      for (const { layers, position } of tracks) {
        if (!position) for (const { layer, bind } of layers) layer.bind = structuredClone(bind)
      }
      drawing.set(slider.valueAsNumber)
      elapsed = 0
      phase = Math.acos(1 - slider.valueAsNumber / 50)
    },
    pieces: tracks.filter(({ dot }) => dot.drag && visitor).map((track) => {
      const { dot } = track
      const b = model.buttons[dot.key], { width, height, controls } = drawing.report
      const layer = controls.find((l) => l.key === dot.key)
      const node = root.querySelector('[data-key="' + dot.key + '"]')
      node.dataset.play = dot.target ? 'drop' : 'free'
      return {
        node, kind: layer.label, x: layer.center.x * 100 / width, y: layer.center.y * 100 / height,
        halfX: layer.width * 50 / width, halfY: layer.height * 50 / height,
        play: node.dataset.play, target: dot.target && 'button:' + dot.target, page: b.page, message: b.say,
        place(position) {
          track.position = position
          render()
        },
      }
    }),
  }
}

// Pick an interior point even when the box center falls in a notch.
function traceCenter(trace) {
  let center = [50, 50], best = -1
  for (let y = 5; y < 100; y += 5) {
    const xs = []
    for (let i = 0; i < trace.length; i++) {
      const [u, v] = trace[i], [x2, y2] = trace[(i + 1) % trace.length]
      if ((v > y) !== (y2 > y)) xs.push(u + (y - v) * (x2 - u) / (y2 - v))
    }
    xs.sort((a, b) => a - b)
    for (let i = 1; i < xs.length; i += 2) {
      const score = (xs[i] - xs[i - 1]) * Math.min(1, y / 25, (100 - y) / 25)
      if (score > best) {
        best = score
        center = [(xs[i] + xs[i - 1]) / 2, y]
      }
    }
  }
  return center
}
function insideSpot(hit, x, y, r) {
  const layer = hit.parentElement
  if (layer.hasAttribute('data-oval'))
    return Math.hypot((x - r.left) / r.width - .5, (y - r.top) / r.height - .5) <= .5
  if (!layer.hasAttribute('data-trace')) return true
  const trace = layer.querySelector('svg path')
  const point = new DOMPoint(x, y).matrixTransform(trace.getScreenCTM().inverse())
  return trace.isPointInFill(point)
}
