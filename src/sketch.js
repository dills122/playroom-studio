// The project stores only points, ink numbers and button keys. Build both
// Connected frames locally, including in an exported site.
const inks = ['#212c52', '#c83660', '#1767c2', '#138154', '#8b44c4', '#ef911a']
function sketchDrawing(model) {
  const { nodes, paths, joins } = model.sketch
  function frame(width, height) {
    const layers = []
    if (paths.length) {
      const svg = paths.map(({ ink, points }) => {
        const d = points.map(([x, y]) => Math.round(x * width / 100) + ' ' + Math.round(y * height / 100)).join(' L')
        return '<path d="M' + d + ' l0.1 0" stroke="' + inks[ink] + '" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
      }).join('')
      layers.push({ type: 'art', key: 'ink', label: 'My drawing', width, height, x: width / 2, y: height / 2, svg })
    }
    joins.forEach(([from, to], i) => {
      layers.push({ type: 'connector', key: 'line' + i, label: 'Line', kind: 'straight', from, to, stroke: 6 })
    })
    for (const [i, dot] of nodes.entries()) {
      const w = width === 520 ? 128 : 158
      const x = (n) => clamp(width * n / 100, w / 2 + 6, width - w / 2 - 6)
      const y = (n) => clamp(height * n / 100, 41, height - 41)
      layers.push({
        type: 'control', key: dot.key, label: 'Button ' + (i + 1),
        width: w, height: 66, x: x(dot.x), y: y(dot.y), radius: 22, caption: 'Button', fontSize: 24,
        bind: { x: [x(dot.x), x(dot.endX)], y: [y(dot.y), y(dot.endY)] },
      })
    }
    return { width, height, layers }
  }
  return {
    format: 'playroom-connected', version: 1, title: 'My drawing', parameter: 'Move',
    value: model.value, wide: frame(1000, 580), tall: frame(520, 775),
  }
}
function sketchMoves(source) {
  return source.sketch.nodes.some((a) => a.x !== a.endX || a.y !== a.endY)
}
function drawingFor(source, library) {
  return source.starter === 'sketch' ? sketchDrawing(source) : library[source.starter]
}
