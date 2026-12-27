// A decoration may hide the clue even when visitors can tap through it.
// Use the same centers, edge clamping and slider samples as the visitor.
const screenName = (v) => (v === 'tall' ? 'Tall' : 'Wide')
function pictureProblem(frame, pos, interactive = false) {
  const half = (Math.min(58, pos.size) * frame.width) / 200
  const x = (pos.x * frame.width) / 100,
    y = clamp((pos.y * frame.height) / 100, half, frame.height - half)
  return frame.controls.find((l) => {
    if (l.type !== 'control') return false
    // An interactive picture needs its entire hit area free. Be conservative
    // about the corners of rotated buttons when suggesting a new position.
    if (interactive) {
      const { left, top, right, bottom } = l.box
      return x + half + 1 > left && x - half - 1 < right && y + half + 1 > top && y - half - 1 < bottom
    }
    return Math.abs(l.center.x - x) < half + 2 && Math.abs(l.center.y - y) < half + 2
  })
}
function clearPin(frame, item, pin, samples = [frame], others = []) {
  const v = frame.width === 520 ? 'tall' : 'wide'
  const start = picturePosition({ ...item, pin: { [v]: pin } }, frame)
  const interactive = pictureTarget(item, others)
  const valid = (candidate) => {
    const a = { ...item, pin: { [v]: candidate } }
    for (const pose of samples) {
      const pos = picturePosition(a, pose)
      if (pos.size < item.size * 0.8 || pictureProblem(pose, pos, interactive)) return false
      if (
        others.some((other) => {
          const b = picturePosition(other, pose)
          const gap = (Math.min(58, pos.size) + Math.min(58, b.size)) / 2
          return Math.abs(b.x - pos.x) < gap && (Math.abs(b.y - pos.y) * pose.height) / pose.width < gap
        })
      )
        return false
    }
    return true
  }
  if (valid(pin)) return pin
  const edge = Math.min(58, item.size) / 2
  const top = (edge * frame.width) / frame.height
  // Search nearest first. A path offset keeps its ride when a picture moves.
  for (let radius = 5; radius <= 110; radius += 5) {
    for (let j = 0; j < 16; j++) {
      const angle = (j * Math.PI) / 8
      const x = start.x + radius * Math.cos(angle)
      const y = start.y + (radius * Math.sin(angle) * frame.width) / frame.height
      // Include corners and edge strips, often the only free space around
      // a moving ring. A radial search alone can step right over them.
      const candidate = shiftPin(frame, pin, {
        x: clamp(x, edge, 100 - edge),
        y: clamp(y, top, 100 - top),
      })
      if (valid(candidate)) return candidate
    }
  }
  return null
}

function inspectDrawing(site, art, current) {
  const warnings = [],
    extras = []
  for (const v of [current, current === 'wide' ? 'tall' : 'wide']) {
    const frame = site[v],
      screen = screenName(v)
    const sweep = Playroom.inspectRange(frame, { obstacles: pictureObstacles(frame, art) })
    const name = (i) =>
      pieceName(art[i], i)
        .replace(/^\d+ · /, '')
        .slice(0, 36)
    const describe = (k) =>
      k.startsWith('picture') ? name(Number(k.slice(7)) - 1) : layoutLayer(frame, k)?.label || k
    const currentValue = Math.round(site.value)
    const order = [currentValue, ...sweep.samples.map((_, i) => i).filter((i) => i !== currentValue)]
    for (const i of order) {
      const pose = sweep.samples[i]
      let hit = false
      for (const [index, a] of art.entries()) {
        const pos = picturePosition(a, pose),
          button = pictureProblem(pose, pos)
        if (!button && pos.size >= a.size * 0.6) continue
        warnings.push({
          v,
          index,
          samples: sweep.samples,
          text:
            screen +
            ' at ' +
            i +
            ' · ' +
            name(index) +
            (button ? ' covers ' + button.label + '.' : ' gets tiny at the edge.'),
        })
        hit = true
        break
      }
      if (hit) break
    }
    const issue = sweep.issues.find((i) => i.code !== 'under-44px')
    if (issue && !warnings.some((w) => w.v === v)) {
      const index = issue.keys.find((k) => k.startsWith('picture'))
      const objects = issue.keys.map(describe).join(' and ')
      warnings.push({
        v,
        index: index ? Number(index.slice(7)) - 1 : null,
        samples: sweep.samples,
        text:
          screen +
          ' · Move ' +
          objects +
          (['overlap', 'obstructed'].includes(issue.code) ? ' apart.' : ' closer to the middle.'),
      })
    }
    const other = site[v === 'wide' ? 'tall' : 'wide']
    const only = frame.layers.filter((l) => l.type === 'control' && !layoutLayer(other, l.key))
    if (only.length) extras.push(screen + ' only: ' + only.map((l) => l.label).join(', ') + '.')
  }
  return { warnings, extras }
}
