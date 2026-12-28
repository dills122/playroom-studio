// Both My sites and the gallery show the drawing at the start of its trip.
function inkPreview(drawing) {
  const { paper, paths, nodes } = drawing.sketch
  const [w, h] = paper === 'tall' ? [520, 775] : [1000, 580]
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.classList.add('inkPreview')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h)
  const cutouts = nodes.filter((n) => n.art).flatMap((n) => layInkFlat(n, n.x, n.y))
  svg.innerHTML = inkLayer(paths.concat(cutouts), w, h).svg
  return svg
}

// Count every stroke, even inside a cutout. A paint region is one path
// with an outer contour and zero or more holes for the islands inside it.
function inkBudget(sketch) {
  const paths = sketch.paths.concat(...sketch.nodes.map((dot) => dot.art || []))
  let points = 0
  for (const path of paths) {
    points += path.points.length
    for (const hole of path.holes || []) points += hole.length
  }
  return { paths: sketchLimits.paths - paths.length, points: sketchLimits.points - points }
}

// Rasterize the pen barriers at paper resolution, independent of viewport
// and pixel ratio. A one-pixel border separates the four edges so the
// maker can also choose to fill a sky or hill that runs off the page.
function bucket(paths, width, height, x, y, ink, allowEdge = false) {
  const canvas = document.createElement('canvas')
  canvas.width = width + 2
  canvas.height = height + 2
  const ctx = canvas.getContext('2d')
  ctx.translate(1, 1)
  ctx.lineJoin = ctx.lineCap = 'round'
  for (const stroke of paths) {
    if (stroke.holes) continue
    ctx.beginPath()
    ctx.lineWidth = penWidths[stroke.pen || 'Pen']
    for (const [u, v] of stroke.points) ctx.lineTo(Math.round(u * width / 100), Math.round(v * height / 100))
    ctx.lineTo(Math.round(stroke.points.at(-1)[0] * width / 100) + .1, Math.round(stroke.points.at(-1)[1] * height / 100))
    ctx.stroke()
  }
  const stride = canvas.width
  const mask = ctx.getImageData(0, 0, stride, canvas.height).data
  const start = (Math.min(height - 1, Math.floor(y * height / 100)) + 1) * stride +
    Math.min(width - 1, Math.floor(x * width / 100)) + 1
  if (mask[4 * start + 3]) return
  const queue = new Int32Array(width * height)
  queue[0] = start
  let end = 1
  mask[start * 4] = 1
  for (let i = 0; i < end; i++) {
    const p = queue[i]
    for (const n of [p - 1, p + 1, p - stride, p + stride]) {
      if (n < stride || n >= stride * (height + 1) || n % stride === 0 || n % stride === width + 1) {
        if (!allowEdge) return 'edge'
        continue
      }
      if (mask[4 * n] || mask[4 * n + 3] > 127) continue
      mask[4 * n] = 1
      queue[end++] = n
    }
  }
  // Follow clockwise boundary edges. Store corners, never pixels or SVG.
  const edges = new Map()
  function edge(a, b) {
    if (!edges.has(a)) edges.set(a, [])
    edges.get(a).push(b)
  }
  for (let i = 0; i < end; i++) {
    const p = queue[i]
    if (!mask[(p - stride) * 4]) edge(p, p + 1)
    if (!mask[(p + 1) * 4]) edge(p + 1, p + stride + 1)
    if (!mask[(p + stride) * 4]) edge(p + stride + 1, p + stride)
    if (!mask[(p - 1) * 4]) edge(p + stride, p)
  }
  const rings = []
  for (const first of edges.keys()) {
    while (edges.get(first)?.length) {
      const ring = []
      let a = first, direction, firstDirection
      do {
        const b = edges.get(a).pop()
        if (b - a !== direction) ring.push([a % stride - 1, Math.floor(a / stride) - 1])
        firstDirection ??= b - a
        direction = b - a
        a = b
      } while (a !== first)
      if (direction === firstDirection) ring.shift()
      rings.push(ring.map(([u, v]) => [+(u * 100 / width).toFixed(4), +(v * 100 / height).toFixed(4)]))
    }
  }
  // The exterior loop spans the entire flood. The first edge encountered
  // may belong to a hole if the tap was close to an interior line.
  const area = (ring) => ring.reduce((sum, [u, v], i) => {
    const next = ring[(i + 1) % ring.length]
    return sum + u * next[1] - v * next[0]
  }, 0)
  rings.sort((a, b) => area(b) - area(a))
  return { points: rings.shift(), holes: rings, ink }
}

function boxSelection(paths, x, y, u, v) {
  const box = inkBounds([{ points: [[x, y], [u, v]] }])
  return paths.filter((stroke) => stroke.points.every(([a, b]) =>
    a >= box.left - 1 && a <= box.right + 1 && b >= box.top - 1 && b <= box.bottom + 1))
}
function tracedSpot(points) {
  const { left, top, right, bottom, x, y } = inkBounds([{ points }])
  const w = right - left, h = bottom - top
  if (w < 3 || h < 3 || points.length < 3) return
  const trace = points.map(([u, v]) =>
    [clamp(Math.round((u - left) * 1000 / w) / 10, 0, 100), clamp(Math.round((v - top) * 1000 / h) / 10, 0, 100)])
  return { x, y, endX: x, endY: y, span: [w, h], trace }
}
function layInkFlat(node, x, y) {
  const box = inkBounds(node.art)
  return node.art.map((path) => {
    const shift = (points) => points.map(([u, v]) => [
      clamp(+(u - box.x + x).toFixed(4), 0, 100), clamp(+(v - box.y + y).toFixed(4), 0, 100),
    ])
    const copy = { ...path, points: shift(path.points) }
    if (path.holes) copy.holes = path.holes.map(shift)
    return copy
  })
}

function sameContour(a, b) {
  if (a.length !== b.length) return false
  const offset = b.findIndex(([x, y]) => x === a[0][0] && y === a[0][1])
  return offset >= 0 && a.every(([x, y], i) => {
    const point = b[(i + offset) % b.length]
    return x === point[0] && y === point[1]
  })
}

// A tap places the usual spot. A drag gives it the center of the box
// and the smallest diameter that covers both dimensions.
function roundSpot(start, u, v, frame, oval) {
  const { width, height } = frame
  const dx = Math.abs(u - start.x), dy = Math.abs(v - start.y)
  const tapped = Math.hypot(dx, dy) < 2
  const ratio = oval ? .55 : 1
  const spot = tapped ? 24 : clamp(Math.round(Math.max(dx * width, dy * height / ratio) / Math.min(width, height)), 12, 50)
  const x = tapped ? start.x : (start.x + u) / 2, y = tapped ? start.y : (start.y + v) / 2
  const rx = Math.round(spot * Math.min(width, height) / 100) / 2, ry = rx * ratio
  const cx = clamp(x * width / 100, rx, width - rx)
  const cy = clamp(y * height / 100, ry, height - ry)
  const arc = 'A' + rx + ' ' + ry + ' 0 1 0 '
  const guide = 'M' + (cx - rx) + ' ' + cy + arc + (cx + rx) + ' ' + cy + arc + (cx - rx) + ' ' + cy
  return { shape: { x, y, endX: x, endY: y, spot }, guide }
}
