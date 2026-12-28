// Drawing tools edit a copy until Use drawing. History stores author choices,
// never the generated SVG, page list, or the rest of the site.
function sketchHistory() {
  const past = [], future = []
  return {
    get canUndo() { return !!past.length },
    get canRedo() { return !!future.length },
    push(snapshot) {
      past.push(snapshot)
      if (past.length > 30) past.shift()
      future.length = 0
    },
    step(snapshot, redo) {
      const [from, to] = redo ? [future, past] : [past, future]
      if (!from.length) return snapshot
      to.push(snapshot)
      return from.pop()
    },
  }
}

function addSketchButton(draft, key, x, y) {
  draft.buttons[key] = { name: '', page: '', wide: [0, 0], tall: [0, 0] }
  draft.sketch.nodes.push({ key, x, y, endX: x, endY: y })
}
function removeSketchButton(draft, key) {
  draft.sketch.nodes = draft.sketch.nodes.filter((n) => n.key !== key)
  draft.sketch.joins = draft.sketch.joins.filter((j) => !j.includes(key))
  for (const dot of draft.sketch.nodes) if (dot.target === key) {
    delete dot.target
    delete draft.buttons[dot.key].say
    draft.buttons[dot.key].page = ''
  }
  delete draft.buttons[key]
  tidyOrder(draft)
}

// Edit in paper coordinates. Retain each screen's nudge, even when moving
// only one end of a trip. A drag in the middle translates the whole trip.
function placeSketchButton(node, frame, x, y, pose, still = false) {
  const layer = frame.controls.find((b) => b.key === node.key)
  const fixed = layer.bind.x[0] === layer.bind.x[1] && layer.bind.y[0] === layer.bind.y[1]
  function positions(start, end, at, size, half, nudge) {
    const lo = half - Math.min(0, nudge)
    const hi = size - half - Math.max(0, nudge)
    const target = clamp(at * size / 100 - nudge, lo, hi)
    const percent = (n) => Math.round(n * 100000 / size) / 1000
    if (still || (pose === 0 && fixed)) return [percent(target), percent(target)]
    if (pose === 0) return [percent(target), percent(end)]
    if (pose === 100) return [percent(start), percent(target)]
    const here = start + (end - start) * pose / 100
    const delta = clamp(target - here, lo - Math.min(start, end), hi - Math.max(start, end))
    return [percent(start + delta), percent(end + delta)]
  }
  const [mx, my] = sketchMargin(node, layer.width, layer.height)
  const [startX, endX] = positions(...layer.bind.x, x, frame.width, mx, layer.dx)
  const [startY, endY] = positions(...layer.bind.y, y, frame.height, my, layer.dy)
  // The other layout can use more of an edge than this one. Keep the
  // untouched endpoint's original coordinates, even when it looks clamped.
  if (still || pose !== 100) Object.assign(node, { x: startX, y: startY })
  if (still || pose !== 0 || fixed) Object.assign(node, { endX, endY })
}
