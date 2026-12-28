const scenes = {
  sketch: ['Lagoon', 'Draw your own', 'button'],
  orbit: ['Lagoon', 'Tilt a ring of planets', 'planet'],
  lift: ['Peach', 'Bend the cable car line', 'car'],
  gears: ['Lilac', 'Turn the big wheels', 'gear'],
  garden: ['Meadow', 'Grow a row of flowers', 'flower'],
  hive: ['Lemon', 'Spread out the hive', 'cell'],
  tree: ['Lagoon', 'Stretch the branches', 'leaf'],
}
const uid = () => crypto.randomUUID()
const page = () => project.pages.find((q) => q.id === pageId)
const home = () => pageId === 'home'
const hasDrawing = () => !!pageDrawing(project, page()) && !page().plain
// A plain page can still use the + Page dialog to link from Home.
const model = () => pageDrawing(project, page()) || project
const context = () => drawingContext(project, page())
const starter = () => drawingFor(model(), PlayroomStarters)
const item = () => page().art[artIndex]
const currentButton = () => model().buttons[chosen]
const variant = () => (map.report.width === starter().wide.width ? 'wide' : 'tall')
let project, siteId, fromFile, pageId, chosen, artIndex, tool, map, drag, past, future, group
let serial = 0,
  latest,
  available = true,
  opening = 0
function report(message) {
  $('#message').textContent = message
  $('#notice').showModal()
}
function screen(id) {
  for (const name of ['shelf', 'editor', 'visitor']) $('#' + name).hidden = name !== id
  window.scrollTo(0, 0)
}
function freshDrawing(key) {
  if (key === 'sketch')
    return { starter: 'sketch', value: 0, buttons: {}, sketch: { nodes: [], joins: [], paths: [] } }
  const s = PlayroomStarters[key]
  return {
    starter: key,
    value: s.value,
    buttons: Object.fromEntries(
      Array.from(controls(s).keys(), (id) => [id, { name: '', page: '', wide: [0, 0], tall: [0, 0] }])
    ),
  }
}
function start(key) {
  const blank = key === 'sketch'
  openSite({
    format: 'playroom-studio-1',
    ...freshDrawing(key),
    theme: scenes[key][0],
    pages: [
      {
        id: 'home',
        title: blank ? 'My playground' : 'My ' + PlayroomStarters[key].title,
        text: blank ? '' : 'Welcome to my little corner of the web!',
        art: [],
        plain: blank,
      },
    ],
  })
}
function buildShelf(root = $('#starters'), choose = start) {
  const thumbs = []
  for (const [key, s] of Object.entries(PlayroomStarters)) {
    const card = document.createElement('div')
    card.className = 'sample slab'
    card.dataset.theme = scenes[key][0]
    card.innerHTML = '<div class="thumb" inert aria-hidden="true"></div>'
    const b = button(s.title, () => choose(key))
    b.className = 'pick'
    if (choose === start) b.dataset.starter = key
    else b.dataset.scene = key
    const line = document.createElement('span')
    line.textContent = scenes[key][1]
    b.append(line)
    card.append(b)
    root.append(card)
    thumbs.push(Playroom.connected(card.firstChild, s, { variant: 'wide', mode: 'presentation' }))
  }
  return thumbs
}
async function showShelf() {
  const count = ++opening
  $('#saved').replaceChildren()
  map?.destroy()
  map = null
  screen('shelf')
  $('#recent').hidden = true
  try {
    await latest
    const sites = await storeSite()
    if (count !== opening || $('#shelf').hidden) return
    $('#saved').replaceChildren(
      ...sites
        .sort((a, b) => b.time - a.time)
        .map((record) => {
          const site = record.project
          const last = site.pages.find((q) => q.id === record.pageId) || site.pages[0]
          const b = button('', () => openSite(site, record.id, last.id, record.fromFile))
          const pic = sectionNode('span', 'savedArt')
          pic.dataset.theme = last.theme || site.theme
          pic.setAttribute('aria-hidden', 'true')
          const hero = last.art.find((a) => a.kind === 'Picture')
          const drawing = !last.plain && pageDrawing(site, last)
          if (drawing?.starter === 'sketch' && (drawing.sketch.paths.length || drawing.sketch.nodes.some((n) => n.art))) {
            pic.append(inkPreview(drawing))
          } else if (hero) {
            const img = new Image()
            img.alt = ''
            img.src = hero.src
            pic.append(img)
          } else {
            const first = last.art.find((a) => a.kind !== 'Words')
            pic.innerHTML = sticker(first?.kind || last.sections?.[0].items[0].icon || 'Star')
          }
          const name = sectionNode('span', 'savedTitle', title(site.pages[0]))
          if (site.pages.length > 1)
            name.append(sectionNode('small', 'resume', 'Continue · ' + pageName(site, last)))
          const small = document.createElement('small')
          small.textContent =
            (record.fromFile ? 'Imported copy · ' : '') +
            (record.project.pages[0].plain
              ? 'Blank canvas'
              : PlayroomStarters[record.project.starter]?.title || 'My drawing') +
            ' · ' +
            new Date(record.time).toLocaleString()
          name.append(small)
          b.append(pic, name)
          return b
        })
    )
    $('#recent').hidden = !sites.length
  } catch {
    $('#storageInfo').textContent = 'Browser storage is unavailable. Use Save project to keep a file.'
  }
}
function openSite(p, id, startAt = 'home', imported = false) {
  fromFile = imported
  $('#remixNote').hidden = true
  ++opening
  project = structuredClone(p)
  // Recognize the untouched carrier in copies made before picture pins.
  const first = project.pages[0],
    carrier = first.art[0]
  if (
    p.starter === 'orbit' &&
    first.title === 'Moon Mail' &&
    carrier?.alt === 'Pip starts the route' &&
    carrier.target === 'button:planet0' &&
    carrier.x === 50 &&
    carrier.y === 50 &&
    !carrier.pin
  ) {
    carrier.pin = { wide: { group: 'ring', x: 500, y: 290 }, tall: { group: 'ring', x: 260, y: 387.5 } }
  }
  siteId = id || uid()
  past = []
  future = []
  group = null
  screen('editor')
  turn(startAt)
  save()
  if (!matchMedia('(pointer:coarse)').matches) {
    $('#heading').focus({ preventScroll: true })
    $('#heading').select()
  }
}
function save() {
  const count = ++serial
  $('#status').textContent = 'Saving…'
  latest = storeSite({ id: siteId, fromFile, project: structuredClone(project), pageId, time: Date.now() }).then(
    () => {
      if (serial === count) {
        available = true
        $('#status').textContent = 'Saved here ✓'
      }
    },
    () => {
      if (serial === count) {
        available = false
        $('#status').textContent = 'Save a file now'
      }
    }
  )
  historyButtons()
}
function snapshot() {
  return { project: structuredClone(project), pageId, chosen, artIndex, tool }
}
function remember(previous) {
  past.push(previous)
  if (past.length > 50) past.shift()
  future = []
}
function begin(source = null) {
  if (!source || source !== group) remember(snapshot())
  group = source
}
function historyButtons() {
  $('#undo').disabled = !past.length
  $('#redo').disabled = !future.length
}
function step(from, to) {
  if (!from.length || drag) return
  to.push(snapshot())
  const state = from.pop()
  project = state.project
  turn(state.pageId, state)
  save()
  if (document.activeElement === document.body || !document.activeElement.getClientRects().length) {
    $(from === past ? '#redo' : '#undo').focus()
  }
}
$('#undo').onclick = () => step(past, future)
$('#redo').onclick = () => step(future, past)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#visitor').hidden) $('#edit').click()
  if ($('#editor').hidden || $('dialog[open]')) return
  if (e.key === 'Escape' && e.target.closest('#tools,#move')) {
    const selected = selectedNode()
    if (selected) selected.focus()
    else $('#heading').focus()
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    if (e.shiftKey) step(future, past)
    else step(past, future)
  }
})
function input(id, change) {
  const el = $('#' + id)
  el.oninput = () => {
    begin(el)
    change(el)
    save()
  }
  el.onblur = el.onchange = () => {
    group = null
  }
}
function fill(select, pairs, value) {
  select.replaceChildren(...pairs.map(([id, label]) => new Option(label, id)))
  select.value = value
  updateChoice(select)
}
function pageTabs() {
  const links = project.pages.map((target) => {
    const b = button(pageName(project, target), () => {
      turn(target.id)
      save()
      $('#heading').focus({ preventScroll: true })
    })
    if (target === page()) b.setAttribute('aria-current', 'page')
    return b
  })
  const add = button('＋ Page', () => newPage(''))
  add.className = 'gold'
  $('#pages').replaceChildren(...links, add)
}
function turn(id, state = {}) {
  group = null
  pageId = id
  $('#newSketchPage').hidden = true
  artIndex = state.artIndex ?? page().art.length - 1
  chosen = state.chosen ?? controls(starter()).keys().next().value
  tool = state.tool || 'art'
  pageTabs()
  $('#heading').value = page().title
  $('#writing').value = page().text
  fitWords($('#writing'))
  $('#pageSecret').hidden = home()
  $('#secret').checked = !!page().unlisted
  $('#page').dataset.theme = page().theme || project.theme
  showPageTools()
  $('#removePage').hidden = home()
  const handmade = model().starter === 'sketch'
  $('#picture').hidden = !hasDrawing()
  $('#drive').hidden = !hasDrawing() || (handmade && !sketchMoves(model()))
  $('#linkTab').hidden = !hasDrawing() || !chosen
  $('#paper').classList.toggle('blank', !hasDrawing())
  $('#sceneSwitch').hidden = !home() || !hasDrawing()
  $('#pickDrawing').hidden = !home()
  $('#pickDrawing').textContent = hasDrawing() ? 'Change drawing' : 'Pick a starter'
  $('#drawNow').hidden = hasDrawing()
  $('#drawNow').textContent = pageDrawing(project, page())?.sketch?.paths.length ? '✎ Edit your drawing' : '✎ Draw your own'
  $('#markSpot').hidden = !hasDrawing() || !handmade
  setPaperShape($('#paper'), hasDrawing() && model())
  $('#arrange').hidden = !hasDrawing()
  $('#arrange').textContent = handmade ? 'Edit drawing' : 'Move parts'
  $('#showDrawing').checked = hasDrawing()
  $('#grid').checked = $('#paper').classList.toggle('gridOn', !!page().grid)
  $('#dial').value = model().value
  $('output').value = model().value
  $('#drive label').textContent = motionLabel(model())
  $('#hint').textContent = hasDrawing() && handmade
    ? 'Tap a drawing to change its action. Or choose Add a spot to make a new part play.'
    : hasDrawing()
    ? 'Tap a ' + scenes[model().starter][2] + ' to give it a link. Try Move parts to change the drawing.'
    : 'Drag pieces into place. Use Play rules to let visitors move them.'
  map?.destroy()
  map = null
  if (hasDrawing()) {
    map = Playroom.connected(
      $('#picture'),
      scene(context(), starter(), tool === 'link' ? chosen : null),
      {
        mode: 'presentation',
        breakpoint: 540,
        activate: (key) => pick(key, true),
        change: (report) => {
          markLinks($('#picture'), context())
          followPictures($('#pieces'), page().art, report)
          coverHint(report)
          syncDrawingTools(report)
        },
      }
    )
  }
  drawArt()
  tools()
}
// Connected falls back to the first button if a selection disappears.
// Keep the chosen link, but highlight it only on screens where it exists.
function syncDrawingTools(report) {
  const visible = tool === 'link' && report.controls.some((l) => l.key === chosen)
  const wanted = visible ? chosen : null
  if ((report.selected ?? null) !== wanted)
    queueMicrotask(() => {
      if (map?.report === report) map.select(wanted)
    })
  for (const b of $('#arrows').children) b.disabled = tool === 'link' && !visible
  if (tool === 'art' && item()) {
    const screen = report.width === starter().wide.width ? 'wide' : 'tall'
    $('#pinPiece').textContent = item().pin?.[screen]?.group ? 'Change pin' : 'Pin to drawing'
  }
}
function coverHint(frame) {
  const hint = $('#fixCover')
  hint.hidden = true
  if (!frame) return
  for (const [i, a] of page().art.entries()) {
    const button = pictureProblem(frame, picturePosition(a, frame))
    if (!button) continue
    hint.textContent =
      pieceName(a, i)
        .replace(/^\d+ · /, '')
        .slice(0, 28) +
      ' covers ' +
      button.label +
      (model().starter === 'sketch' ? ' · Edit drawing' : ' · Check fit')
    hint.hidden = false
    break
  }
}
$('#fixCover').onclick = () => {
  if (model().starter === 'sketch') return openSketch()
  openDrawing()
  $('#workCheck').click()
}
function refresh() {
  map?.update(scene(context(), starter(), tool === 'link' ? chosen : null))
}
function openDrawing(pin = false) {
  if (model().starter === 'sketch') return openSketch()
  const state = { artIndex, tool, chosen }
  const screen = variant()
  moveParts(
    context(),
    starter(),
    { screen, index: artIndex, pin, page: page() },
    (changes, pins, sizes, lastScreen) => {
      begin()
      Object.assign(model(), changes)
      page().art.forEach((a, i) => {
        if (pins[i]) a.pin = pins[i]
        a.size = sizes[i]
      })
      turn(pageId, state)
      save()
      if (screen !== lastScreen)
        $('#hint').textContent =
          'Back on ' + screenName(screen) + '. ' + screenName(lastScreen) + ' keeps its own positions.'
      $(pin ? '#pinPiece' : '#arrange').focus({ preventScroll: true })
    }
  )
}
$('#arrange').onclick = () => openDrawing()
$('#pinPiece').onclick = () => openDrawing(true)
$('#secret').onchange = () => {
  begin()
  page().unlisted = $('#secret').checked
  save()
}
function drawArt() {
  artwork($('#pieces'), project, page(), (i) => selectArt(i, true))
  if (map) followPictures($('#pieces'), page().art, map.report)
  coverHint(map?.report)
  showEmptyBoard()
}
const smallScreen = matchMedia('(max-width:850px)')
function positionTools() {
  if (smallScreen.matches) {
    $('#paper').after($('#move'))
    $('#selectedName').after($('#pinPiece'))
    $('#arrows').before($('#editAction'))
    $('#arrows').before($('#sizeControl'))
  } else {
    $('#tools').append($('#move'))
    $('#myArt').prepend($('#pinPiece'))
    $('#pageLinkOptions').after($('#editAction'))
    $('#myArt').append($('#sizeControl'))
  }
}
smallScreen.addEventListener('change', positionTools)
positionTools()
function selectedNode() {
  return tool === 'art'
    ? $('#pieces').children[artIndex]
    : Array.from($('#picture').querySelectorAll('.pr-hit')).find((b) => b.dataset.key === chosen)
}
function showSelection() {
  if (!smallScreen.matches) return
  const subject = selectedNode()
  if (!subject) return
  const top = subject.getBoundingClientRect().top
  const bottom = $('#move').getBoundingClientRect().bottom
  if (top < 12 || bottom > innerHeight - 12) {
    window.scrollBy(0, Math.min(top - 12, bottom - innerHeight + 12))
  }
}
function pick(key, scroll = false) {
  group = null
  chosen = key
  tool = 'link'
  map.select(key)
  tools()
  if (scroll) showSelection()
}
function selectArt(index, scroll = false) {
  group = null
  artIndex = index
  tool = 'art'
  map?.select(null)
  tools()
  if (scroll) showSelection()
}
function screenNote(key) {
  if (!key) return ''
  const s = starter()
  return !layoutLayer(s.wide, key) ? 'Tall only' : !layoutLayer(s.tall, key) ? 'Wide only' : ''
}
function noteScreen(node, key) {
  const note = screenNote(key)
  node.hidden = !note
  node.textContent = note
    ? note + '. On the other screen, use All picture buttons to open this link.'
    : ''
}
function buttonOptions() {
  return Array.from(controls(starter()), ([key, name]) => [
    key,
    labelFor(context(), key, name) +
      (model().buttons[key].page ? ' ↗' : '') +
      (screenNote(key) ? ' · ' + screenNote(key) : ''),
  ])
}
function route() {
  const dest = project.pages.find((q) => q.id === currentButton().page)
  const b = currentButton()
  const catchItem = page().art.find((a) => a.target === 'button:' + chosen)
  const nodes = model().sketch?.nodes || []
  const dot = nodes.find((n) => n.key === chosen)
  const caught = nodes.find((n) => n.target === chosen)
  if (dot?.drag) {
    const target = dot.target && labelFor(context(), dot.target, 'its spot')
    const result = dest ? ' Open “' + pageName(project, dest) + '”.' : b.say ? ' Say “' + b.say + '”' : ''
    $('#route').textContent = (target ? 'Drop it on ' + target + '.' : 'Friends can drag this drawing.') + result
    return
  }
  const first = b.after ? 'Tap “' + labelFor(context(), b.after, 'the other picture') + '” first. ' : ''
  const gate = b.finish && sketchMoves(model()) ? 'Slide to the end first. ' : ''
  $('#route').textContent = first + gate + (dest
    ? 'In Preview this opens “' + pageName(project, dest) + '”.'
    : b.say ? 'This says “' + b.say + '” when tapped.'
    : caught ? 'This catches ' + labelFor(context(), caught.key, 'your drawing') + '.'
    : catchItem ? 'This catches ' + (catchItem.alt || catchItem.words || catchItem.kind) + '.'
    : 'In Preview this button lights up.')
}
function tools() {
  const art = tool === 'art'
  if (map) syncDrawingTools(map.report)
  else for (const b of $('#arrows').children) b.disabled = false
  $('#artTab').setAttribute('aria-pressed', art)
  $('#linkTab').setAttribute('aria-pressed', !art)
  $('#artTools').hidden = !art
  $('#linkTools').hidden = art
  $('#move').hidden = art && !item()
  $('#pinPiece').hidden = !(art && item() && hasDrawing() && model().starter !== 'sketch')
  $('#sizeControl').hidden = !art || !item()
  $('#layers').hidden = !art || !item()
  const hasPages = project.pages.length > 1
  const sketch = !art && model().starter === 'sketch'
  $('#editAction').hidden = !sketch
  $('#pageLinkOptions').hidden = sketch
  $('#linkShortcut').hidden = sketch || hasPages || !!(art && item()?.play)
  $('#nearby').hidden = sketch || !hasPages || !!(art && item()?.play)
  if (hasPages) {
    const targets = project.pages
      .filter((q) => q !== page())
      .map((q) => [q.id, 'Open ' + pageName(project, q)])
    fill(
      $('#nearby'),
      [['', 'No page link'], ['+', '＋ Make & link a page'], ...targets],
      (art ? item()?.page : currentButton().page) || ''
    )
  }
  $('#selectedName').textContent = art
    ? item()?.kind || ''
    : [labelFor(context(), chosen, controls(starter()).get(chosen)), screenNote(chosen)]
        .filter(Boolean)
        .join(' · ')
  $('#moveHint').textContent = art
    ? 'Drag or tap an arrow.'
    : model().sketch?.paper ? 'Your drawing keeps its shape and position on every screen.'
    : 'Move on this screen only. Words and links work on both sizes.'
  for (const b of $('#colors').children)
    b.setAttribute('aria-pressed', b.dataset.theme === (page().theme || project.theme))
  for (const piece of $('#pieces').children)
    piece.setAttribute('aria-pressed', art && +piece.dataset.index === artIndex)
  if (art) {
    $('#myArt').hidden = !item()
    if (!item()) return
    const kind = item().kind === 'Picture' ? 'picture' : item().kind === 'Words' ? 'words' : 'sticker'
    $('#remove').textContent = 'Remove ' + kind
    $('#wordEntry').hidden = item().kind !== 'Words'
    $('#signText').value = item().words || ''
    $('#front').disabled = artIndex === page().art.length - 1
    $('#tapLink').hidden = !!item().play
    $('#changePlay').hidden = !item().play
    $('#changePlay').textContent =
      '⚡ ' +
      ({ free: 'Drag anywhere', grid: 'Snap to grid', drop: 'Drop on a target' }[item().play] ||
        'Play rules')
    fill(
      $('#piece'),
      page().art.map((a, i) => [i, pieceName(a, i)]),
      artIndex
    )
    $('#size').min = minSize(item())
    $('#size').value = item().size
    $('#caption').hidden = item().kind !== 'Picture'
    $('#description').value = item().alt || ''
    fill(
      $('#artLink'),
      [
        ['', 'Just decoration'],
        ['+', '＋ Make & link a page'],
        ...project.pages.filter((q) => q !== page()).map((q) => [q.id, pageName(project, q)]),
      ],
      item().page || ''
    )
  } else {
    const opts = buttonOptions()
    fill($('#which'), opts, chosen)
    noteScreen($('#linkScreenNote'), chosen)
    const dot = model().starter === 'sketch' && model().sketch.nodes.find((n) => n.key === chosen)
    const spot = dot?.spot
    $('#linkTools label[for=label]').textContent = dot?.art ? 'Drawing name' : spot ? 'Spot name' : 'Button words'
    if (dot) $('#editAction').textContent = 'Change action · ' + sketchJob(dot)
    $('#label').maxLength = spot || dot?.art ? 32 : 16
    $('#goLabel').textContent = dot?.drag ? 'After the drop' : 'Opens this page'
    $('#label').value = currentButton().name
    countName($('#label'), $('#labelCount'))
    $('#label').placeholder = labelFor(context(), chosen, controls(starter()).get(chosen))
    fill(
      $('#go'),
      [
        ['', currentButton().say ? 'Say something' : dot?.drag ? 'Stay here'
          : model().sketch?.nodes.some((n) => n.target === chosen) || page().art.some((a) => a.target === 'button:' + chosen)
          ? 'Catch a piece' : 'Light up'],
        ...project.pages.filter((q) => q !== page()).map((q) => [q.id, pageName(project, q)]),
      ],
      currentButton().page
    )
    route()
  }
}
// Try nearby empty spots before covering an existing sticker or a picture button.
// The author can still drag pieces together to make a collage.
function freeSpot(size, requireRoom = false) {
  const rect = paper.getBoundingClientRect()
  const side = (paper.clientWidth * size) / 100
  const occupied = Array.from(paper.querySelectorAll('.piece,.pr-hit,[data-layer="hiveTitle"]'), (el) =>
    el.getBoundingClientRect()
  )
  const candidates = [
    [50, 50],
    [24, 50],
    [76, 50],
    [50, 25],
    [50, 75],
  ]
  for (let y = 12; y <= 88; y += 4) for (let x = 12; x <= 88; x += 4) candidates.push([x, y])
  let result = { x: 50, y: 50 },
    best = Infinity
  for (const [x, y] of candidates) {
    const cx = rect.left + paper.clientLeft + (paper.clientWidth * x) / 100
    const cy = rect.top + paper.clientTop + (paper.clientHeight * y) / 100
    const r = side / 2 + 5
    if (cx - r < rect.left || cy - r < rect.top || cx + r > rect.right || cy + r > rect.bottom) continue
    let score = 0
    for (const b of occupied) {
      score +=
        Math.max(0, Math.min(b.right, cx + r) - Math.max(b.left, cx - r)) *
        Math.max(0, Math.min(b.bottom, cy + r) - Math.max(b.top, cy - r))
    }
    if (score < best) {
      result = { x, y }
      best = score
    }
    if (!score) break
  }
  return requireRoom && best > 0 ? null : result
}
function addArt(data, point) {
  begin()
  const n = page().art.length
  const size = data.size || (data.kind === 'Picture' ? 42 : data.kind === 'Words' ? 32 : 17)
  const pos = point || freeSpot(size)
  page().art.push({ ...data, size, ...piecePoint(paper, size, pos.x, pos.y, page().grid) })
  drawArt()
  selectArt(n, true)
  save()
}
for (const color of themes) {
  const b = button('', () => {
    const owner = home() ? project : page()
    if (owner.theme === color) return
    begin()
    owner.theme = color
    $('#matchSite').hidden = home()
    $('#page').dataset.theme = color
    tools()
    save()
  })
  b.dataset.theme = color
  b.setAttribute('aria-label', color)
  b.title = color
  $('#colors').append(b)
}
for (const kind in stamps) {
  const b = button('', () => addArt({ kind }))
  b.innerHTML = sticker(kind)
  b.setAttribute('aria-label', 'Add ' + kind)
  b.title = kind
  dragFromTray(b, { kind })
  $('#stickers').append(b)
}
$('#artTab').onclick = () => selectArt(artIndex)
$('#linkTab').onclick = () => pick(chosen)
$('#which').onchange = (e) => pick(e.target.value)
$('#piece').onchange = (e) => selectArt(+e.target.value, true)
function chooseLink(value) {
  const art = tool === 'art'
  if (value === '+') {
    tools()
    newPage(art ? '' : chosen, art)
    return
  }
  begin()
  if (art) {
    item().page = value
    fixTargets(page())
    drawArt()
  } else {
    const b = currentButton()
    if (!b.name.trim()) b.name = labelFor(context(), chosen, controls(starter()).get(chosen))
    b.page = value
    delete b.say
    tidyOrder(model())
    if (!value) delete b.finish
    refresh()
  }
  tools()
  save()
}
$('#linkShortcut').onclick = () => chooseLink('+')
for (const id of ['nearby', 'artLink', 'go']) $('#' + id).onchange = (e) => chooseLink(e.target.value)
// On touch, placing the caret in the default title can leave new words
// stuck to “My playground”. Keep a maker's own title editable as usual.
$('#heading').addEventListener('click', (event) => {
  if (home() && project.starter === 'sketch' && event.target.value === 'My playground')
    event.target.select()
})
input('heading', (el) => {
  page().title = el.value
  pageTabs()
})
input('writing', (el) => {
  page().text = el.value
  fitWords(el)
})
input('dial', (el) => {
  model().value = el.valueAsNumber
  map.set(model().value)
  $('output').value = model().value
})
input('label', (el) => {
  currentButton().name = el.value
  countName(el, $('#labelCount'))
  $('#selectedName').textContent = [
    labelFor(context(), chosen, controls(starter()).get(chosen)),
    screenNote(chosen),
  ]
    .filter(Boolean)
    .join(' · ')
  fill($('#which'), buttonOptions(), chosen)
  refresh()
})
input('size', (el) => {
  item().size = el.valueAsNumber
  moveArt(item().x, item().y, true)
})
input('description', (el) => {
  item().alt = el.value
  $('#piece').options[artIndex].textContent = pieceName(item(), artIndex)
  updateChoice($('#piece'))
})
$('#removePage').onclick = () => {
  if (home()) return
  begin()
  const id = pageId
  project.pages = project.pages.filter((p) => p.id !== id)
  for (const p of project.pages) {
    for (const b of Object.values(pageDrawing(project, p)?.buttons || {})) if (b.page === id) {
      b.page = ''
      delete b.finish
    }
    for (const s of p.sections || []) if (s.page === id) s.page = ''
    for (const a of p.art) if (a.page === id) a.page = ''
    fixTargets(p)
  }
  turn('home')
  save()
  $('#hint').textContent = 'Page removed. Choose Undo to bring it back.'
  $('#undo').focus()
}
$('#remove').onclick = () => {
  begin()
  page().art.splice(artIndex, 1)
  fixTargets(page())
  drawArt()
  selectArt(page().art.length - 1)
  save()
}
$('#upload').onclick = () => $('#photo').click()
$('#photo').onchange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  e.target.value = ''
  addPicture(file)
}
async function addPicture(file, point) {
  const target = page()
  try {
    const result = await picture(file)
    if (target === page() && !$('#editor').hidden) {
      addArt(result, point)
      $('#description').focus()
    }
  } catch {
    report('This picture did not open. Try a PNG, JPEG or WebP picture.')
  }
}
function newPage(key, fromArt = false) {
  $('#newName').value = ''
  $('#newSecret').checked = false
  $('#newSecret').onchange = () => {
    $('#secretHint').textContent = $('#newSecret').checked
      ? 'Give friends a link to find it. Anyone with the site can visit.'
      : 'Visitors can see page names in the menu.'
  }
  $('#newSecret').onchange()
  const noDrawing = (pageDrawing(project, page()) ? page().plain : project.pages[0].plain) || !controls(starter()).size
  $('#fromHome').hidden = fromArt || !!noDrawing
  $('#fromHome label').textContent = page().drawing
    ? 'Link from a button on this page'
    : 'Link from a home button'
  fill($('#newLink'), [['', 'Page list only'], ...buttonOptions()], key)
  if (fromArt)
    $('#replace').textContent =
      'Your ' + item().kind.toLowerCase() + ' will open the new page in Preview.'
  else if (noDrawing) $('#replace').textContent = 'You can link a piece to this page later.'
  else replacement()
  $('#newForm').dataset.fromArt = String(fromArt)
  $('#add').showModal()
}
function replacement() {
  const id = $('#newLink').value
  noteScreen($('#newScreenNote'), id)
  const target = project.pages.find((q) => q.id === model().buttons[id]?.page)
  $('#fromWords').hidden = !id
  const node = model().sketch?.nodes.find((n) => n.key === id)
  $('#linkWords').maxLength = node?.art || node?.spot ? 32 : 16
  $('#linkWords').value = id ? labelFor(context(), id, controls(starter()).get(id)) : ''
  $('#replace').textContent = target
    ? 'This changes the link. “' + pageName(project, target) + '” stays in your page list.'
    : 'You can change this later in Buttons.'
}
$('#newLink').onchange = replacement
$('#connect').onclick = () => newPage(chosen)
$('#newForm').onsubmit = (e) => {
  e.preventDefault()
  const name = $('#newName').value.trim()
  if (!name) {
    $('#newName').focus()
    return
  }
  const id = uid()
  const key = $('#newLink').value
  begin()
  if ($('#newForm').dataset.fromArt === 'true') item().page = id
  project.pages.push({ id, title: name, text: '', art: [], unlisted: $('#newSecret').checked })
  if (key) {
    model().buttons[key].name = $('#linkWords').value.trim() || controls(starter()).get(key)
    model().buttons[key].page = id
    delete model().buttons[key].say
    tidyOrder(model())
  }
  $('#add').close()
  writeNewPage(id)
}
function writeNewPage(id) {
  turn(id)
  save()
  $('#writing').focus({ preventScroll: true })
  window.scrollTo(0, 0)
  $('#writing').scrollIntoView({ block: 'nearest' })
}
// Keep offsets in the track or group coordinate system so motion still works.
const paper = $('#paper')
// Keyboard activation goes straight to the selected tool. Pointer users can
// still drag the illustration without opening the on-screen keyboard.
paper.addEventListener('click', (e) => {
  if (e.detail !== 0) return
  if (e.target.closest('.pr-hit')) $('#label').focus()
  if (e.target.closest('.piece')) $('#size').focus()
})
function moveArt(x, y, resizing = false) {
  const point = piecePoint(paper, item().size, x, y, page().grid)
  const pin = map && item().pin?.[variant()]
  if (!pin) Object.assign(item(), point)
  else if (!resizing) item().pin[variant()] = shiftPin(map.report, pin, point)
  place($('#pieces').children[artIndex], picturePosition(item(), map?.report))
  if (!drag) coverHint(map?.report)
}
function origin() {
  if (tool === 'art') {
    const { x, y } = picturePosition(item(), map?.report)
    return { x, y }
  }
  const frame = variant()
  const subject = map.report.controls.find((c) => c.key === chosen)
  if (!subject) return null
  const [x, y] = model().starter === 'sketch'
    ? [subject.dx, subject.dy] : currentButton()[frame]
  return {
    x,
    y,
    frame,
    subject,
    inverse: subject.space.inverse(),
    width: map.report.width,
    height: map.report.height,
  }
}
function offset(o, dx, dy) {
  if (!o.frame) {
    moveArt(o.x + dx, o.y + dy)
    return
  }
  const { subject, inverse, width, height } = o
  if (page().grid) {
    const [x, y] = gridPoint(
      ((subject.center.x + dx) * 100) / width,
      ((subject.center.y + dy) * 100) / height,
      paper
    )
    dx = (x * width) / 100 - subject.center.x
    dy = (y * height) / 100 - subject.center.y
  }
  const d = new DOMPoint(
    clamp(dx, subject.width / 2 - subject.center.x, width - subject.width / 2 - subject.center.x),
    clamp(dy, subject.height / 2 - subject.center.y, height - subject.height / 2 - subject.center.y),
    0,
    0
  ).matrixTransform(inverse)
  const shift = [Math.round(o.x + d.x), Math.round(o.y + d.y)]
  currentButton()[o.frame] = model().starter === 'sketch' ? sketchShift(subject, o, shift) : shift
  refresh()
}
function nudge(i) {
  const o = origin()
  if (!o) {
    report('That button is in the other layout. Try a different screen width.')
    return
  }
  begin()
  if (i === 4) {
    if (tool === 'art') moveArt(50, 50)
    else {
      currentButton()[o.frame] = [0, 0]
      refresh()
    }
  } else {
    const [x, y] = [
      [-1, 0],
      [0, -1],
      [0, 1],
      [1, 0],
    ][i]
    const scale = tool === 'art' ? 3 : 12
    const [cols, rows] = gridFor(paper)
    if (page().grid) offset(o, (x * (o.width || 100)) / cols, (y * (o.height || 100)) / rows)
    else offset(o, x * scale, y * scale)
  }
  save()
  showSelection()
}
Array.from($('#arrows').children).forEach((b, i) => (b.onclick = () => nudge(i)))
paper.onkeydown = (e) => {
  if (!e.target.closest('.pr-hit,.piece')) return
  const index = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'].indexOf(e.key)
  if (index < 0) return
  e.preventDefault()
  if (e.target.dataset.key) pick(e.target.dataset.key)
  else selectArt(+e.target.dataset.index)
  nudge(index)
}
paper.onpointerdown = (e) => {
  if (e.button || drag) return
  const target = e.target.closest('.pr-hit,.piece')
  if (!target) {
    const key = e.target.closest('[data-layer]')?.dataset.layer
    if (!key || !hasDrawing() || !/^(cog[012]|tower[01]|post[01])$/.test(key)) return
    const id = key.startsWith('cog') ? 'wheel' + key.at(-1) : 'tower' + key.at(-1)
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, handle: id }
    return
  }
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    key: target.dataset.key,
    index: +target.dataset.index,
    resize: e.target.closest('.resizeGrip') ? page().art[+target.dataset.index].size : null,
  }
}
// Wheels and towers look draggable in the regular editor too. Use the same
// motion bounds as Move parts and save the entire gesture in one undo step.
function handleDrag(key) {
  const v = variant()
  const drawing = scene(context(), starter(), null, true)
  const frame = drawing[v]
  const source = layoutLayer(frame, key)
  const resolved = layoutLayer(Playroom.resolveConnected(frame, model().value), key)
  const constrain = partConstraint(
    frame,
    starter()[v],
    source,
    resolved,
    model().value,
    pictureObstacles(frame, page().art)
  )
  const start = model().layout?.[v]?.[key] || [0, 0]
  const slot = frame.layers.indexOf(source)
  let shift
  function move(delta, slide = constrain) {
    shift = slide(...delta)
    frame.layers[slot] = Playroom.moveLayer(source, resolved, ...shift)
    if (model().starter === 'lift') rigLift(frame, starter()[v])
    model().layout ??= { wide: {}, tall: {} }
    model().layout[v][key] = start.map((n, i) => n + shift[i])
    refresh()
  }
  return {
    move(dx, dy) {
      const snap = (x) => (page().grid ? Math.round(x / 10) * 10 : x)
      move([
        snap((dx * frame.width) / paper.clientWidth),
        snap((dy * frame.height) / paper.clientHeight),
      ])
    },
    finish() {
      for (let pass = 0; pass < 3; pass++) {
        const correction = constrain.check()
        if (!correction) return true
        if (pass < 2) move(shift, correction)
      }
      return false
    },
  }
}
paper.onpointermove = (e) => {
  if (!drag || e.pointerId !== drag.id || !e.buttons) return
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y
  if (!drag.before) {
    if (Math.hypot(dx, dy) < 5) return
    paper.setPointerCapture(e.pointerId)
    drag.before = snapshot()
    if (drag.handle) drag.motion = handleDrag(drag.handle)
    else {
      if (drag.key) pick(drag.key)
      else selectArt(drag.index)
      drag.origin = origin()
    }
  }
  if (drag.motion) return drag.motion.move(dx, dy)
  const o = drag.origin
  if (drag.resize) {
    item().size = clamp(
      Math.round(drag.resize + ((dx - dy) * 100) / paper.clientWidth),
      minSize(item()),
      58
    )
    $('#size').value = item().size
    moveArt(o.x, o.y, true)
    return
  }
  if (o)
    offset(o, (dx * (o.width || 100)) / paper.clientWidth, (dy * (o.height || 100)) / paper.clientHeight)
}
function finishDrag(e) {
  if (!drag || e.pointerId !== drag.id) return
  const { before, motion } = drag
  drag = null
  if (!before) return
  if (e.type === 'pointercancel' || (motion && !motion.finish())) {
    project = before.project
    turn(before.pageId, before)
    if (motion) $('#hint').textContent = 'Try a smaller move so the buttons have room.'
  } else {
    remember(before)
    save()
    coverHint(map?.report)
  }
}
window.addEventListener('pointerup', finishDrag)
window.addEventListener('pointercancel', finishDrag)
// A touch starts captured by the child. Its loss bubbles when the paper
// takes over, and must not end the drag on the very first move.
paper.addEventListener('lostpointercapture', (e) => {
  if (e.target === paper) finishDrag(e)
})
for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close()
$('#save').onclick = async () => {
  await latest
  $('#drawingNotice').hidden = !project.pages.some((q) => {
    const source = pageDrawing(project, q)
    return !q.plain && source && source.starter !== 'sketch'
  })
  $('#downloadStatus').textContent = 'Look for your files in Downloads.'
  $('#saveInfo').textContent = available
    ? 'Saved in this browser. Clearing browser data can erase your sites.'
    : 'Browser storage failed. Save a project file now to keep your work.'
  $('#copies').showModal()
}
$('#export').onclick = () => download(project, true)
$('#backup').onclick = () => download(project, false)
$('#restore').onclick = () => $('#import').click()
$('#import').onchange = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  e.target.value = ''
  try {
    openSite(validate(JSON.parse(await file.text())), undefined, 'home', true)
  } catch {
    report('Choose a Studio project ending in .playroom. A downloaded website opens in your browser.')
  }
}
$('#forget').onclick = () => {
  $('#copies').close()
  $('#confirmText').textContent =
    '“' +
    title(project.pages[0]) +
    '” and all its pages will leave this browser. You can open a project file again if you saved one.'
  $('#deleting').showModal()
}
$('#confirm').onclick = async () => {
  $('#deleting').close()
  try {
    await latest
    const db = await database()
    await new Promise((resolve, reject) => {
      const tx = db.transaction('sites', 'readwrite')
      tx.onabort = () => reject(tx.error)
      tx.oncomplete = resolve
      tx.objectStore('sites').delete(siteId)
    })
    showShelf()
  } catch {
    report('Could not delete this site. Check browser storage.')
  }
}
async function canLeave() {
  await latest
  return (
    available ||
    confirm(
      'This site could not be saved here. Leave without saving? Choose Cancel to save a project file.'
    )
  )
}
$('#back').onclick = async () => {
  if (await canLeave()) showShelf()
}
$('#preview').onclick = () => {
  $('#phone').setAttribute('aria-pressed', 'false')
  $('iframe').classList.remove('narrow')
  $('#playStart').hidden = project.pages.length < 2
  screen('visitor')
  $('iframe').srcdoc = visitorFile(project, pageId)
  $('#edit').focus()
}
$('#playStart').onclick = () => {
  $('iframe').srcdoc = visitorFile(project, 'home')
  $('iframe').focus()
}
$('#phone').onclick = () => {
  $('#phone').setAttribute('aria-pressed', $('iframe').classList.toggle('narrow'))
}
$('#edit').onclick = () => {
  if ($('#visitor').hidden) return
  $('iframe').removeAttribute('srcdoc')
  screen('editor')
  map?.refresh()
  $('#preview').focus()
}
window.addEventListener('message', (event) => {
  if (event.source === $('iframe').contentWindow && event.data === 'studio-exit-preview')
    $('#edit').click()
})
function remix() {
  openSite(validate(JSON.parse($('#example').textContent)))
}
$('#remix').onclick = remix
$('#hideTip').onclick = () => {
  $('#remixNote').hidden = true
  $('#heading').focus()
}
$('#remixNote a').onclick = async (event) => {
  event.preventDefault()
  const href = event.currentTarget.href
  if (await canLeave()) location.assign(href)
}
// Load the collection only when a gallery visitor asks for a copy.
// A classic script also works on disk without a local server or fetch().
async function galleryCopy(key, startAt, placed) {
  if (!window.StudioCollection) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'gallery/collection.js'
      script.onload = resolve
      script.onerror = reject
      document.head.append(script)
    })
  }
  if (!Object.hasOwn(window.StudioCollection, key)) throw Error('Unknown gallery project')
  const { project, tip } = window.StudioCollection[key]
  const target = project.pages.find((q) => q.id === startAt && q.id !== 'home')
  openSite(validate(project), undefined, target?.id)
  // Only transfer free placements from this board. Keep the initial puzzle
  // state, and let Undo restore the whole arrangement in one step.
  let moved = false
  for (const row of placed?.split('~') || []) {
    if (!/^\d+,\d+(?:\.\d+)?,\d+(?:\.\d+)?$/.test(row)) continue
    const [index, x, y] = row.split(',').map(Number)
    const piece = page().art[index]
    if (!piece || !['free', 'grid'].includes(piece.play) || x > 100 || y > 100) continue
    if (!moved) begin()
    moved = true
    Object.assign(piece, { x, y })
    delete piece.pin
  }
  if (moved) {
    drawArt()
    tools()
    save()
  }
  $('#remixNote a').href = project.starter === 'sketch' ? 'gallery/index.html#scratch' : 'gallery/index.html'
  $('#remixNote span').textContent = moved
    ? 'Your copy keeps the pieces where you put them. Undo brings back the starting spots.'
    : target
    ? 'Your copy! Change this page, then try Preview. The original stays in the gallery.'
    : 'Your copy! ' + tip
  $('#remixNote').hidden = false
}
async function openRemixLink() {
  const blank = location.hash === '#blank'
  const example = Array.from(document.querySelectorAll('script[data-remix]'))
    .find((example) => location.hash === '#remix-' + example.dataset.remix)
  const match = location.hash.match(/^#(remix|layout|parts|wireframe)\/([a-z][a-z0-9-]*)(?:\/([\w-]+))?(?:\?placed=([0-9.,~]+))?$/)
  if (!example && !match && !blank) return
  history.replaceState(null, '', location.href.split('#')[0])
  if (!$('#shelf').hidden || (await canLeave())) {
    $('#choicesDialog').close()
    $('dialog[open]')?.close()
    $('iframe').removeAttribute('srcdoc')
    if (blank) return start('sketch')
    if (example) return openSite(validate(JSON.parse(example.textContent)), undefined, example.dataset.page)
    try {
      if (match[1] !== 'remix' && !Object.hasOwn(PlayroomStarters, match[2])) throw Error('Unknown starter')
      if (match[1] === 'parts') start(match[2])
      else if (match[1] === 'remix') await galleryCopy(match[2], match[3], match[4])
      else await galleryCopy(match[2])
      if (match[1] !== 'remix') $('#arrange').click()
      if (match[1] === 'wireframe') $('#wiresMode').click()
    } catch {
      await showShelf()
      report('This gallery site could not open. Keep the gallery folder beside Studio and try again.')
    }
  }
}
setupMaker()
buildShelf()
window.addEventListener('hashchange', openRemixLink)
showShelf()
openRemixLink()
