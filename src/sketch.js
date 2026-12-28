// Shared by the pad, main editor and offline player. Older sketches omit the
// optional icon, path style, stroke width and slider name.
const inks = ['#212c52', '#c83660', '#1767c2', '#138154', '#8b44c4', '#ef911a']
const penWidths = { Fine: 4, Pen: 8, Marker: 20 }
const trails = {
  Line: { kind: 'straight' },
  Dots: { kind: 'straight', dash: '2 14', stroke: 8 },
  Curve: { kind: 'curve', bend: 0.8 },
}
const sketchLimits = { nodes: 40, paths: 200, points: 20000, joins: 120 }
function motionLabel(model) {
  return (model.starter === 'sketch' && model.sketch.motion?.trim()) || motionNames[model.starter]
}
function inkLayer(paths, width, height) {
  const svg = paths.map(({ ink, points, pen = 'Pen' }) => {
    const d = points.map(([x, y]) => Math.round(x * width / 100) + ' ' + Math.round(y * height / 100)).join(' L')
    return '<path d="M' + d + ' l0.1 0" stroke="' + inks[ink] + '" fill="none" stroke-width="' +
      penWidths[pen] + '" stroke-linecap="round" stroke-linejoin="round"/>'
  }).join('')
  return { type: 'art', key: 'ink', label: 'My drawing', width, height, x: width / 2, y: height / 2, svg }
}
function sketchButton(dot, index, width, height) {
  // A spot is a transparent Connected control over the ink. It shares
  // the same key, keyboard handling and drop rules as a visible button.
  const diameter = dot.spot && Math.round(Math.min(width, height) * dot.spot / 100)
  const w = diameter || (width === 520 ? 128 : 158)
  const h = diameter || (dot.icon ? 110 : 66)
  const x = (n) => clamp(width * n / 100, w / 2 + 6, width - w / 2 - 6)
  const y = (n) => clamp(height * n / 100, h / 2 + 8, height - h / 2 - 8)
  const layer = {
    type: 'control', key: dot.key, label: 'Button ' + (index + 1),
    width: w, height: h, x: x(dot.x), y: y(dot.y), radius: 22, caption: 'Button', fontSize: 24,
    bind: { x: [x(dot.x), x(dot.endX)], y: [y(dot.y), y(dot.endY)] },
  }
  if (diameter) {
    delete layer.caption
    layer.label = 'Spot ' + (index + 1)
    layer.radius = diameter / 2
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
function sketchShift(layer, frame, [dx, dy]) {
  const x = layer.width / 2 + 6, y = layer.height / 2 + 8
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
