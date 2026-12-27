// A project stores offsets, never SVG or user-provided layer definitions.
// Only the workshop turns decorative details into extra engine hit targets.
const layoutLayer = (frame, key) => frame.layers.find((l) => l.key === key)
function translateLayer(layer, delta) {
  if (!delta) return
  for (const [i, axis] of ['dx', 'dy'].entries()) {
    if (layer.bind?.[axis]) layer.bind[axis] = layer.bind[axis].map((n) => n + delta[i])
    else layer[axis] = (layer[axis] || 0) + delta[i]
  }
}
function flowerParts(f, editing) {
  const colors = ['#ff879e', '#84cffe', '#cea0ff', '#ffc761', '#fc99cf', '#62d79b', '#ff9b67']
  f.layers = f.layers.flatMap((l) => {
    if (l.key === 'pot') Object.assign(l, { interactive: editing, edit: { name: 'Planter' } })
    if (l.type !== 'control') return [l]
    const id = l.key.slice(4),
      parent = 'bloom' + id
    const group = {
      type: 'group',
      key: parent,
      label: l.label + ' flower',
      x: l.x,
      y: l.y,
      bind: l.bind,
      dx: l.dx,
      dy: l.dy,
    }
    delete l.bind
    delete l.dx
    delete l.dy
    l.parent = parent
    l.edit = { name: l.label + ' flower', move: parent, flower: l.key }
    const petals = []
    // Only the seven outer ellipses are petals. Leave the center icon intact.
    l.svg = l.svg.replace(/<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="20" ry="20"[^>]*\/>/g, (_, x, y) => {
      const i = petals.length
      petals.push({
        type: 'art',
        parent,
        key: l.key + 'petal' + i,
        interactive: editing,
        shape: 'circle',
        label: l.label + ' · Petal ' + (i + 1),
        x: l.x + (+x - 57),
        y: l.y + (+y - 57),
        width: 44,
        height: 44,
        edit: { name: l.label + ' · Petal ' + (i + 1), flower: l.key, petal: i },
        svg:
          '<circle cx="22" cy="22" r="20" fill="' +
          colors[id] +
          '" stroke="currentColor"/><path d="M10 18 Q12 11 19 10" fill="none" stroke="#fffbdb" stroke-linecap="round" stroke-width="4"/>',
      })
      return ''
    })
    l.svg = l.svg.replace('var(--face)', '#fff4ad')
    if (editing) {
      l.width = l.height = 54
      l.svg = '<g transform="translate(-30 -30)">' + l.svg + '</g>'
      for (const a of petals) a.allowOverlap = [l.key, ...petals.filter((b) => a !== b).map((b) => b.key)]
    }
    return [group, ...petals, l]
  })
}
function orbitParts(f, editing) {
  // A translation outside the tilting group keeps the large planet upright.
  f.layers.unshift({ type: 'group', key: 'solar', label: 'Whole orbit', x: 0, y: 0 })
  layoutLayer(f, 'system').parent = 'solar'
  // Resize the orbit inside its rotating group. Upright buttons keep their
  // painted size, and the same matrix positions any pictures on the ring.
  const track = layoutLayer(f, 'orbit')
  for (const l of f.layers) if (l.parent === 'system') l.parent = 'ring'
  f.layers.unshift({
    type: 'group',
    key: 'ring',
    parent: 'system',
    label: 'Orbit',
    x: track.x,
    y: track.y,
    scaleX: 1,
    scaleY: 1,
  })
  Object.assign(layoutLayer(f, 'globe'), {
    parent: 'solar',
    interactive: editing,
    shape: 'circle',
    edit: { name: 'Whole orbit', move: 'solar' },
  })
}
function gearParts(f, editing) {
  if (!editing) return
  for (const wheel of f.layers.filter((l) => l.type === 'group')) {
    const id = wheel.key.slice(-1),
      cog = layoutLayer(f, 'cog' + id)
    const width = Math.round(cog.width * 0.32)
    // The hub is the grip. Keep the spinning rim available to its own buttons.
    f.layers.push({
      type: 'art',
      key: 'hub' + id,
      label: 'Wheel ' + (+id + 1),
      parent: wheel.key,
      x: wheel.x,
      y: wheel.y,
      width,
      height: width,
      interactive: true,
      shape: 'circle',
      edit: { move: wheel.key, reach: cog.width / 2 },
    })
  }
}
function treeParts(f, editing) {
  f.layers.unshift({ type: 'group', key: 'tree', label: 'Whole tree', x: 0, y: 0 })
  Object.assign(layoutLayer(f, 'root'), { parent: 'tree', edit: { move: 'tree', name: 'Whole tree' } })
  for (let i = 0; i < 3; i++) {
    const key = 'branch' + i
    f.layers.unshift({ type: 'group', key, parent: 'tree', label: 'Branch ' + (i + 1), x: 0, y: 0 })
    const fork = layoutLayer(f, 'fork' + i)
    fork.edit = { move: key, name: fork.label + ' branch' }
    for (const l of f.layers)
      if (l === fork || l.key === 'bough' + i || l.track === 'bough' + i) l.parent = key
  }
}
function hiveParts(f, editing) {
  // Separate the two painted groups and keep the dotted trail tied to its joint.
  const sky = layoutLayer(f, 'sky')
  const groups = [...sky.svg.matchAll(/<g transform="translate\(([\d.]+) ([\d.]+)\)(.*?)<\/g>/g)]
  const cluster = { type: 'group', key: 'cluster', label: 'Whole hive', x: 0, y: 0 }
  layoutLayer(f, 'swarm').parent = cluster.key
  f.layers.unshift(cluster)
  for (const [i, [source, x, y, tail]] of groups.entries()) {
    const bee = i === 1,
      width = bee ? 78 : 246,
      height = 72,
      baseline = bee ? 9 : 18
    sky.svg = sky.svg.replace(source, '')
    f.layers.push({
      type: 'art',
      key: bee ? 'bee' : 'hiveTitle',
      label: bee ? 'Bee' : 'Whole hive',
      interactive: editing,
      x: +x,
      y: +y - baseline,
      width,
      height,
      shape: bee ? 'circle' : 'box',
      ...(bee ? {} : { parent: cluster.key, edit: { move: cluster.key } }),
      svg: '<g transform="translate(' + width / 2 + ' ' + (height / 2 + baseline) + ')' + tail + '</g>',
    })
  }
  if (editing) {
    const flight = layoutLayer(f, 'flight')
    Object.assign(flight, {
      type: 'art',
      label: 'Dotted trail',
      width: 48,
      height: 48,
      shape: 'circle',
      interactive: true,
      svg: '<circle cx="24" cy="24" r="10" stroke="currentColor" fill="var(--tint)"/>',
    })
  }
  // The flourish is already positioned in scene coordinates.
  sky.parent = 'trail'
  layoutLayer(f, 'flight').parent = 'trail'
  layoutLayer(f, 'flight').edit = { move: 'trail' }
  f.layers.unshift({ type: 'group', key: 'trail', label: 'Dotted trail', x: 0, y: 0 })
}
function liftParts(f, editing) {
  const valley = layoutLayer(f, 'valley'),
    cable = layoutLayer(f, 'cable')
  // These two supports are the last two path/rect pairs in the pinned drawing.
  valley.svg = valley.svg.replace(/(<path d="M[\d.]+ [\d.]+ L[^>]+\/><rect [^>]+\/>){2}$/, '')
  for (const i of [0, 1]) {
    const [x, y] = cable.curve[i * 3]
    const label = (i ? 'Right' : 'Left') + ' tower'
    f.layers.splice(
      f.layers.indexOf(cable),
      0,
      { type: 'art', key: 'post' + i, label, x, y, width: 42, height: 2 },
      {
        type: 'art',
        key: 'tower' + i,
        label,
        x,
        y,
        width: 84,
        height: 46,
        interactive: editing,
        svg: '<rect x="2" y="12" width="80" height="14" rx="4" fill="var(--tint)" stroke="currentColor"/><circle cx="42" cy="23" r="9" fill="white" stroke="currentColor"/>',
      }
    )
  }
}
// Derive the cable, supports and hangers from their original stops on each move.
// Repeated pointer events never accumulate rounding error in the Bézier curve.
function rigLift(f, original) {
  const cable = layoutLayer(f, 'cable')
  const curve = layoutLayer(original, 'cable').curve
  for (const i of [0, 1]) {
    const top = layoutLayer(f, 'tower' + i),
      post = layoutLayer(f, 'post' + i)
    const dx = top.dx || 0,
      dy = top.dy || 0
    for (const n of i ? [2, 3] : [0, 1]) cable.curve[n] = [curve[n][0] + dx, curve[n][1] + dy]
    post.x = top.x + dx
    post.y = top.y + dy
    const bottom = f.height - 36 - post.y - (layoutLayer(f, 'liftRig').dy || 0)
    post.svg =
      '<path d="M0 ' +
      bottom +
      ' L14 3 h14 L42 ' +
      bottom +
      'Z" fill="white" stroke="currentColor" stroke-width="3"/>'
  }
  for (const l of f.layers.filter((l) => l.type === 'control')) {
    const hook = layoutLayer(f, 'hook' + l.key.slice(4))
    hook.fx = -(l.dx || 0)
    hook.fy = -l.y - (l.dy || 0)
    // The mounting dot is painted inside the car. Keep its center on the
    // cable end of the hanger even when the car is moved independently.
    l.svg = l.svg.replace(
      /^<circle cx="[^"]+" cy="[^"]+"/,
      '<circle cx="' + (l.width / 2 + hook.fx) + '" cy="' + (l.height / 2 + hook.fy) + '"'
    )
  }
}
const makeParts = {
  garden: flowerParts,
  gears: gearParts,
  lift: liftParts,
  tree: treeParts,
  orbit: orbitParts,
  hive: hiveParts,
}
// The background remains still. These three starters need a common parent
// above their individual moving groups so a drag can carry the whole drawing.
const rigRoots = {
  gears: ['gearRig', 'All wheels', 'sky'],
  garden: ['gardenRig', 'Whole garden', 'sky'],
  lift: ['liftRig', 'Cable and cars', 'valley'],
}
function groupDrawing(frame, key) {
  const root = rigRoots[key]
  if (!root) return
  const [id, label, background] = root
  for (const l of frame.layers)
    if (!l.parent && l.key !== background && l.type !== 'connector') l.parent = id
  frame.layers.unshift({ type: 'group', key: id, label, x: frame.width / 2, y: frame.height / 2 })
}
const pinGroups = {
  orbit: { ring: 'Orbit', solar: 'Center planet' },
  gears: { gearRig: 'All wheels', wheel0: 'Wheel 1', wheel1: 'Wheel 2', wheel2: 'Wheel 3' },
  lift: { liftRig: 'Cable and cars' },
  garden: {
    gardenRig: 'Whole garden',
    ...Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['bloom' + i, 'Flower ' + (i + 1)])),
  },
  tree: { tree: 'Whole tree', branch0: 'Branch 1', branch1: 'Branch 2', branch2: 'Branch 3' },
  hive: { cluster: 'Whole hive', swarm: 'Cells', trail: 'Dotted trail' },
}
function setRingSize(frame, [wide, high]) {
  const ring = layoutLayer(frame, 'ring'),
    track = layoutLayer(frame, 'orbit')
  ring.scaleX = clamp(1 + wide / track.width, 0.45, 1.5)
  ring.scaleY = clamp(1 + high / track.height, 0.45, 1.5)
}
function drawingParts(project, drawing, editing, starter) {
  for (const variant of ['wide', 'tall']) {
    const frame = drawing[variant]
    makeParts[project.starter](frame, editing)
    groupDrawing(frame, project.starter)
    const shifts = project.layout?.[variant]
    if (shifts)
      for (const l of frame.layers) if (Object.hasOwn(shifts, l.key)) translateLayer(l, shifts[l.key])
    if (project.starter === 'lift') rigLift(frame, starter[variant])
    if (project.starter === 'orbit' && shifts?.ringSize) setRingSize(frame, shifts.ringSize)
  }
  if (editing && project.starter === 'hive') drawing.selected = 'item6'
  return drawing
}
