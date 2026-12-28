// Store only author choices. Shapes and runtime always come from this build.
let connection
function database() {
  return (connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('playroom-studio', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('sites', { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(Error('Storage is busy'))
  }))
}
async function storeSite(record) {
  const db = await database()
  return new Promise((resolve, reject) => {
    const tx = db.transaction('sites', record ? 'readwrite' : 'readonly')
    const store = tx.objectStore('sites')
    const req = record ? store.put(record) : store.getAll()
    tx.oncomplete = () => resolve(req.result)
    tx.onabort = () => reject(tx.error)
  })
}
function validate(p) {
  const check = (ok) => {
    if (!ok) throw Error('Unreadable project')
  }
  const string = (v, max) => typeof v === 'string' && v.length <= max
  const within = (v, min, max) => Number.isFinite(v) && v >= min && v <= max
  const picture = (item) =>
    string(item?.alt, 180) && typeof item.src === 'string' &&
    /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/]+=*$/i.test(item.src)
  check(
    p?.format === 'playroom-studio-1' &&
      typeof p.starter === 'string' &&
      (p.starter === 'sketch' || Object.hasOwn(PlayroomStarters, p.starter))
  )
  check(
    themes.includes(p.theme) &&
      within(p.value, 0, 100) &&
      Array.isArray(p.pages) &&
      p.pages[0]?.id === 'home'
  )
  const ids = new Set(p.pages.map((page) => page.id))
  check(ids.size === p.pages.length)
  function checkDrawing(model) {
    check(model && typeof model.starter === 'string' &&
      (model.starter === 'sketch' || Object.hasOwn(PlayroomStarters, model.starter)))
    check(within(model.value, 0, 100) && model.buttons && typeof model.buttons === 'object')
    if (model.starter === 'sketch') {
      const { nodes, joins, paths, trail, motion } = model.sketch
      check(trail === undefined || (typeof trail === 'string' && Object.hasOwn(trails, trail)))
      check(motion === undefined || string(motion, 16))
      check(model.sketch.paper === undefined || ['wide', 'tall'].includes(model.sketch.paper))
      check(Array.isArray(nodes) && nodes.length <= sketchLimits.nodes && Array.isArray(joins) && joins.length <= sketchLimits.joins)
      check(Array.isArray(paths) && paths.length <= sketchLimits.paths)
      const keys = new Set()
      function checkPoints(points, min, max) {
        check(Array.isArray(points) && points.length >= min && points.length <= max)
        for (const pt of points)
          check(Array.isArray(pt) && pt.length === 2 && pt.every((n) => within(n, 0, 100)))
      }
      const strokes = [...paths]
      for (const node of nodes) {
        check(typeof node.key === 'string' && /^dot\d{1,8}$/.test(node.key) && !keys.has(node.key))
        check(node.icon === undefined || (typeof node.icon === 'string' && Object.hasOwn(stamps, node.icon)))
        check(node.spot === undefined || (within(node.spot, 12, 50) && !node.icon))
        if (node.art !== undefined) {
          check(!node.spot && !node.icon && Array.isArray(node.art) && node.art.length > 0)
          check(strokes.length + node.art.length <= sketchLimits.paths)
          strokes.push(...node.art)
        }
        check(node.loop === undefined || (node.art && [2, 4, 8].includes(node.loop)))
        check(node.drag === undefined || (node.art && node.drag === true))
        check(node.target === undefined || (node.drag && nodes.some((n) => n.key === node.target && n.spot)))
        check(node.oval === undefined || (node.spot && node.oval === true && !node.trace))
        if (node.trace !== undefined) {
          check(node.spot && Array.isArray(node.span) && node.span.length === 2 && node.span.every((n) => within(n, 3, 100)))
          checkPoints(node.trace, 3, 600)
        }
        keys.add(node.key)
        check([node.x, node.y, node.endX, node.endY].every((n) => within(n, 0, 100)))
      }
      for (const pair of joins)
        check(Array.isArray(pair) && pair.length === 2 && pair.every((k) => keys.has(k)) && pair[0] !== pair[1])
      let count = 0
      for (const stroke of strokes) {
        check(stroke.pen === undefined || (typeof stroke.pen === 'string' && Object.hasOwn(penWidths, stroke.pen)))
        check(Number.isInteger(stroke.ink) && within(stroke.ink, 0, inks.length - 1))
        if (stroke.holes !== undefined) check(Array.isArray(stroke.holes) && stroke.holes.length <= sketchLimits.points / 3)
        for (const ring of [stroke.points, ...(stroke.holes || [])]) {
          checkPoints(ring, stroke.holes ? 3 : 1, sketchLimits.points - count)
          count += ring.length
        }
      }
    }
    for (const key of controls(drawingFor(model, PlayroomStarters)).keys()) {
      const b = model.buttons[key]
      check(b.say === undefined || (model.starter === 'sketch' && string(b.say, 120)))
      check(b.finish === undefined || (model.starter === 'sketch' && b.finish === true))
      const node = model.starter === 'sketch' && model.sketch.nodes.find((n) => n.key === key)
      check(b.after === undefined || (node && !node.drag && typeof b.after === 'string' &&
        b.after && canFollow(model, key, b.after)))
      check(string(b.name, node?.spot || node?.art ? 32 : 16) && (b.page === '' || ids.has(b.page)))
      for (const f of ['wide', 'tall'])
        check(Array.isArray(b[f]) && b[f].length === 2 && b[f].every((v) => within(v, -1500, 1500)))
    }
    if (model.layout === undefined) return
    check(model.layout && typeof model.layout === 'object')
    for (const variant of ['wide', 'tall']) {
      const entries = Object.entries(model.layout[variant])
      check(entries.length <= 250)
      for (const [key, d] of entries)
        check(
          /^[a-zA-Z0-9_-]{1,60}$/.test(key) &&
            Array.isArray(d) &&
            d.length === 2 &&
            d.every((n) => within(n, -1500, 1500))
        )
    }
  }
  for (const page of p.pages) {
    check(page.unlisted === undefined || typeof page.unlisted === 'boolean')
    check(page.grid === undefined || typeof page.grid === 'boolean')
    check(page.plain === undefined || typeof page.plain === 'boolean')
    check(
      string(page.id, 50) &&
        string(page.title, 55) &&
        string(page.text, 4000) &&
        Array.isArray(page.art)
    )
    check(page.theme === undefined || themes.includes(page.theme))
    if (page.drawing !== undefined)
      check(page.id !== 'home' && page.drawing && typeof page.drawing === 'object')
    const model = pageDrawing(p, page)
    if (model) checkDrawing(model)
    const drawing = model && drawingFor(model, PlayroomStarters)
    const pieceIds = new Set()
    for (const item of page.art) {
      if (item.pin !== undefined) {
        check(drawing && model.starter !== 'sketch' && item.pin && typeof item.pin === 'object' && !Array.isArray(item.pin))
        for (const [v, pin] of Object.entries(item.pin)) {
          check(
            ['wide', 'tall'].includes(v) &&
              pin &&
              typeof pin.group === 'string' &&
              (pin.group === '' || Object.hasOwn(pinGroups[model.starter], pin.group)) &&
              within(pin.x, -5000, 5000) &&
              within(pin.y, -5000, 5000)
          )
          if (pin.path !== undefined)
            check(
              pin.group &&
                [pin.ox, pin.oy].every((n) => n === undefined || within(n, -5000, 5000)) &&
                within(pin.t, 0, 1) &&
                drawing[v].layers.some(
                  (l) => l.key === pin.path && ['track', 'connector'].includes(l.type)
                )
            )
        }
      }
      check(
        within(item.size, 10, 66) &&
          within(item.x, 0, 100) &&
          within(item.y, 0, 100) &&
          typeof item.kind === 'string'
      )
      if (item.kind === 'Picture') {
        check(picture(item))
      } else if (item.kind === 'Words') check(string(item.words, 40))
      else check(Object.hasOwn(stamps, item.kind))
      if (item.id !== undefined) {
        check(string(item.id, 60) && item.id && !pieceIds.has(item.id))
        pieceIds.add(item.id)
      }
      check(item.play === undefined || ['free', 'grid', 'drop'].includes(item.play))
      if (item.retry !== undefined)
        check(item.retry === true && item.play === 'drop' && !item.page && item.target !== 'links')
      check(item.message === undefined || string(item.message, 120))
    }
    for (const item of page.art) {
      if (item.play !== 'drop') {
        check(item.target === undefined)
        continue
      }
      const t = item.target
      check(
        typeof t === 'string' &&
          ((t === 'links' && page.art.some((a) => a !== item && canOpen(a))) ||
            (t.startsWith('art:') && pieceIds.has(t.slice(4)) && t.slice(4) !== item.id) ||
            (t.startsWith('button:') && drawing && sharedKeys(drawing).includes(t.slice(7))))
      )
    }
  }
  for (const page of p.pages) {
    const validLink = (id) => id === undefined || id === '' || (id !== page.id && ids.has(id))
    for (const item of page.art) check(validLink(item.page))
    if (page.sections !== undefined) {
      check(Array.isArray(page.sections))
      for (const section of page.sections) {
        check(section && ['comic', 'cards', 'quiz'].includes(section.kind))
        check(Array.isArray(section.items) && section.items.length >= 2 && section.items.length <= 6)
        for (const entry of section.items) {
          if (entry.portrait !== undefined) check(section.kind === 'comic' && picture(entry.portrait))
          check(
            string(entry.text, 90) && Object.hasOwn(stamps, entry.icon) && typeof entry.icon === 'string'
          )
          if (section.kind === 'cards') check(string(entry.back, 120))
        }
        if (section.kind === 'quiz') {
          check(string(section.question, 140) && string(section.reply, 120) && validLink(section.page))
          check(
            Number.isInteger(section.correct) && within(section.correct, 0, section.items.length - 1)
          )
        }
      }
    }
  }
  // Export notices come from this build, never from a previously saved copy.
  delete p.studioNotice
  return p
}
function visitorFile(project, startAt = 'home', galleryKey) {
  const encode = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')
  // Pack each visible illustration just once. A hidden drawing is reversible
  // in the project file but its artwork stays out of the visitor document.
  const drawings = {}
  for (const page of project.pages) {
    const model = pageDrawing(project, page)
    if (model && !page.plain && model.starter !== 'sketch')
      drawings[model.starter] = PlayroomStarters[model.starter]
  }
  const illustrated = Object.keys(drawings).length > 0
  // Only the gallery player needs to follow navigation for its Remix button.
  const follow = galleryKey
    ? `, (id, pieces) => parent.postMessage({gallery: ${encode(galleryKey)}, page: id, pieces}, '*')`
    : ''
  const notices = [$('#studioNotice').textContent, $('#notices').textContent]
  if (illustrated) notices.push($('#starterNotice').textContent)
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My site</title>
<style>${$('#runtime').textContent}</style>
<script type="text/plain">${notices.join('\n')}</script>
<script>${$('#engine').textContent}</script>
${illustrated ? '<script>' + $('#parts').textContent + '</script>' : ''}
<script>${$('#common').textContent}</script></head>
<body><main id="site">
<nav class="row" aria-label="Pages"></nav><h1 tabindex="-1"></h1><p id="words"></p>
<div class="paper"><div id="picture"></div><div id="pieces"></div></div>
<div class="playBar" hidden><span role="status"></span><button id="restart">Reset pieces</button></div>
<div class="drive"><label for="slider"></label><input type="range" id="slider" min="0" max="100"><output for="slider"></output></div>
<div id="response" role="status"></div><div id="directory"><details><summary>All picture buttons</summary><div id="choices" class="row"></div></details></div>
<div id="sections"></div>
</main><script>visit(${encode(project)},${encode(drawings)},${encode(startAt)}${follow})</script></body></html>`
}
function download(p, site) {
  const data = site
    ? visitorFile(p)
    : JSON.stringify({ ...p, studioNotice: $('#studioNotice').textContent })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([data], { type: site ? 'text/html;charset=utf-8' : 'application/octet-stream' })
  )
  a.download = title(p.pages[0]).replace(/[/\\:*?"<>|]/g, '-') + (site ? '.html' : '.playroom')
  a.click()
  $('#downloadStatus').textContent = 'Check your downloads for “' + a.download + '”.'
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
async function picture(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw Error()
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 1080 / Math.max(img.width, img.height))
    canvas.width = Math.max(1, Math.round(img.width * scale))
    canvas.height = Math.max(1, Math.round(img.height * scale))
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    return { kind: 'Picture', src: canvas.toDataURL('image/webp', 0.86), alt: '' }
  } finally {
    URL.revokeObjectURL(url)
  }
}
