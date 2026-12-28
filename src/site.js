// Shared by the editor and the standalone visitor document.
const $ = (selector) => document.querySelector(selector)
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const themes = ['Lagoon', 'Peach', 'Lilac', 'Meadow', 'Lemon']
const motionNames = {
  sketch: 'Move',
  orbit: 'Tilt',
  garden: 'Grow',
  lift: 'Bend cable',
  gears: 'Spin',
  hive: 'Spread out',
  tree: 'Stretch',
}
const stamps = {
  Star: '<path fill="#ffce37" d="M48 6Q50 0 54 8L66 34 94 37Q100 38 93 45L72 63 78 90Q79 97 72 93L50 78 24 92Q17 96 20 88L27 61 6 42Q1 36 9 35L37 32Z"/><path d="M39 48v4m21-4v4M43 60q7 9 14-1"/>',
  Heart:
    '<path fill="#ff757e" d="M50 92C9 64-5 33 16 16Q33 2 51 26C72-4 100 21 92 44Q88 63 50 92Z"/><path stroke="white" d="M20 36q0-9 8-11"/>',
  Flower:
    '<path fill="#ffa0de" d="M35 24C31-4 72-4 67 24 94 9 108 48 80 50 110 60 85 94 66 73 69 104 28 102 34 73 10 93-9 56 20 48-7 43 9 9 35 24Z"/><circle cx="50" cy="49" r="19" fill="#ffd342"/>',
  Bolt: '<path fill="#ffc238" d="M44 5h37L59 40h26L25 96l15-40H16z"/>',
  Saturn:
    '<circle cx="50" cy="49" r="34" fill="#a595ff"/><path fill="#ffcc61" d="M16 49Q-23 90 63 60Q117 37 80 30L82 37Q98 37 54 53Q1 70 16 57Z"/><path stroke="white" d="M32 35q3-6 10-7"/>',
  Rainbow:
    '<path d="M6 75C6-5 94-5 94 75Z" fill="#ff8080"/><path fill="#ffdf42" d="M17 75C17 10 83 10 83 75Z"/><path fill="#52d9c0" d="M28 75C28 26 72 26 72 75Z"/><path fill="white" d="M39 75C39 41 61 41 61 75Z"/>',
  Cat: '<path fill="#ffac50" d="M9 57 14 9 36 26Q50 21 65 26L89 9 92 62C92 100 5 99 9 57Z"/><path d="M31 49v4m37-4v4M48 60h5l-3 3v3q-6 11-12 1m12-1q6 11 12 1M6 59l17 4M5 75l17-5m55-7 18-6M77 70l17 5"/>',
  Comet:
    '<path fill="#fff3a9" d="M24 18 92 6 66 25 94 28 58 46 75 51 36 66z"/><circle cx="32" cy="53" r="26" fill="#79dafc"/><path stroke="white" d="M17 50q1-9 12-11"/>',
  Frog: '<path fill="#81e7a2" d="M14 39C6 14 32 3 44 25H56C70 3 94 15 86 39C117 97-17 97 14 39Z"/><g fill="white"><circle cx="29" cy="32" r="12"/><circle cx="71" cy="32" r="12"/></g><path d="M30 31v3m40-3v3M30 56Q50 74 70 56"/><path stroke="#ff8984" d="M18 50h7m50 0h7"/>',
  Ghost:
    '<path fill="#fffaff" d="M12 87C13 48 6 8 48 8S81 53 93 79Q95 92 77 84T57 87T35 86T12 87Z"/><path d="M32 40v6m24-6v6M39 53q5 6 10 0"/><path stroke="#d0baff" d="M20 72q18-6 29 2t28-1"/><path stroke="#ff9084" d="M22 50h5m34 0h5"/>',
  Berry:
    '<path fill="#ff717e" d="M51 24C7 16-3 46 35 84Q50 99 65 84C103 44 93 17 51 24Z"/><path fill="#7be399" d="M44 20Q39 10 29 8Q46 3 55 18Q64 8 80 10L65 23Q77 23 79 34L58 31L48 43L39 31L20 33Q23 20 44 20Z"/><path stroke="#fff6a6" d="M29 45l2 4m35-5-2 5m-17 4v4M35 64l2 3m24-3-2 4m-13 7 2 3"/>',
  Crown:
    '<path fill="#ffcc37" d="M18 77 6 28 33 46 50 14 68 46 94 28 81 77Z"/><path fill="#ff9b54" d="M18 69H82V82H18Z"/><g fill="#fff199"><circle cx="7" cy="26" r="5"/><circle cx="50" cy="13" r="6"/><circle cx="93" cy="26" r="5"/></g><path fill="#ed76a1" d="M41 53 50 41 59 53 50 65Z"/>',
}
const sticker = (name) =>
  '<svg viewBox="0 0 100 100" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5" fill="none">' +
  stamps[name] +
  '</svg>'
function button(text, action) {
  const b = document.createElement('button')
  b.type = 'button'
  b.textContent = text
  b.onclick = action
  return b
}
function title(page) {
  return page.title.trim() || 'Untitled'
}
// Number repeated names in menus without changing the author's page headings.
function pageName(p, page) {
  if (page.id === 'home') return 'Home'
  const used = new Set(['home'])
  for (const current of p.pages.slice(1)) {
    const base = title(current)
    let name = base,
      suffix = 2
    while (used.has(name.toLowerCase())) name = base + ' (' + suffix++ + ')'
    if (current === page) return name
    used.add(name.toLowerCase())
  }
}
// Home keeps the original project format. Each additional illustration has
// its own positions, routes and motion. Only the list of pages is shared.
function pageDrawing(project, page) {
  return page.id === 'home' ? project : page.drawing
}
function drawingContext(project, page) {
  const { starter, buttons, value, layout, sketch } = pageDrawing(project, page) || project
  return { starter, buttons, value, layout, sketch, theme: page.theme || project.theme, pages: project.pages }
}
function controls(starter) {
  const map = new Map()
  for (const frame of [starter.wide, starter.tall])
    for (const l of frame.layers) if (l.type === 'control') map.set(l.key, l.label)
  return map
}
function labelFor(p, key, original) {
  const b = p.buttons[key]
  const target = p.pages.find((page) => page.id === b.page)
  const words = target && !target.unlisted ? Array.from(pageName(p, target)) : []
  return (
    b.name.trim() || (words.length > 16 ? words.slice(0, 15).join('') + '…' : words.join('')) || original
  )
}
function translateLayer(layer, delta) {
  if (!delta) return
  for (const [i, axis] of ['dx', 'dy'].entries()) {
    if (layer.bind?.[axis]) layer.bind[axis] = layer.bind[axis].map((n) => n + delta[i])
    else layer[axis] = (layer[axis] || 0) + delta[i]
  }
}
function scene(p, starter, key, editing = false) {
  const s = structuredClone(starter)
  s.value = p.value
  s.selected = key
  for (const frame of ['wide', 'tall']) {
    for (const l of s[frame].layers) {
      if (l.type !== 'control') continue
      const b = p.buttons[l.key]
      l.label = labelFor(p, l.key, l.label)
      if (l.caption) {
        l.caption = l.label
        l.fontSize = Math.min(
          l.fontSize || 23,
          ((l.width - (l.captionX > l.width * 0.55 ? 63 : 12)) * 1.65) / l.caption.length
        )
      }
      const delta = b[p.sketch?.paper ? 'wide' : frame]
      translateLayer(l, p.starter === 'sketch' ? sketchShift(l, s[frame], delta) : delta)
    }
  }
  return p.starter === 'sketch' ? s : drawingParts(p, s, editing, starter)
}
function linkName(label, p, dest) {
  if (!dest || dest.unlisted) return label
  const name = pageName(p, dest)
  return label === name ? name : label + ' → ' + name
}
function markLinks(root, p) {
  for (const hit of root.querySelectorAll('.pr-hit')) {
    const key = hit.dataset.key,
      layer = hit.parentElement
    if (!p.buttons[key]) continue
    const dest = p.pages.find((page) => page.id === p.buttons[key].page)
    const label = hit.textContent
    hit.title = linkName(label, p, dest)
    hit.setAttribute('aria-label', hit.title)
    const dot = p.starter === 'sketch' && p.sketch.nodes.find((n) => n.key === key)
    layer.toggleAttribute('data-spot', !!dot?.spot)
    layer.toggleAttribute('data-cutout', !!dot?.art)
    layer.toggleAttribute('data-trace', !!dot?.trace)
    layer.toggleAttribute('data-oval', !!dot?.oval)
    if (dot?.spot || dot?.art) {
      delete layer.dataset.badge
      layer.toggleAttribute('data-tap', !dot.drag && !!(dest || p.buttons[key].say))
      if (dot.trace) {
        hit.style.clipPath = 'polygon(evenodd,' + dot.trace.map(([x, y]) => x + '% ' + y + '%').join(',') + ')'
        hit.style.transform = 'none'
        if (!hit.style.getPropertyValue('--aim-x')) {
          const [x, y] = traceCenter(dot.trace)
          hit.style.setProperty('--aim-x', x + '%')
          hit.style.setProperty('--aim-y', y + '%')
        }
      } else if (dot.oval) {
        hit.style.clipPath = 'ellipse(50% 50%)'
        hit.style.transform = 'none'
      }
      if (dot.drag) hit.setAttribute('aria-label', 'Move ' + label)
    } else if (dest || p.buttons[key].name.trim()) {
      layer.dataset.badge = layer.querySelector('.pr-caption') ? (dest ? '↗' : '') : label
    } else delete layer.dataset.badge
  }
}
// Studio pictures remain ordinary HTML buttons for links and games. Their
// anchors live in the connected group's coordinates, separately for each frame.
function pinAt(report, group, x, y) {
  const point = { x: (report.width * x) / 100, y: (report.height * y) / 100 }
  const local = group ? layoutLayer(report, group).matrix.inverse().transformPoint(point) : point
  return { group, x: local.x, y: local.y }
}
// Read the current path without adding another stop (which would redistribute
// the existing buttons). A saved fraction follows changes in cable sag, too.
function pathSampler(layer) {
  if (!layer?.d) return null
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', layer.d)
  const length = path.getTotalLength()
  return (t) => {
    const point = path.getPointAtLength(t * length)
    return layer.matrix ? layer.matrix.transformPoint(point) : point
  }
}
function picturePosition(item, report) {
  const pin = report && item.pin?.[report.width === 520 ? 'tall' : 'wide']
  if (!pin) return item
  const point = pin.path && pathSampler(layoutLayer(report, pin.path))?.(pin.t)
  const p = point
    ? { x: point.x + (pin.ox || 0), y: point.y + (pin.oy || 0) }
    : pin.group
    ? layoutLayer(report, pin.group).matrix.transformPoint({ x: pin.x, y: pin.y })
    : pin
  // A line can approach the paper edge more closely than a loose picture.
  // Fit the picture to the available room instead of sliding it off the line.
  const room = 2 * Math.min(p.x, p.y, report.width - p.x, report.height - p.y)
  const size = pin.group ? Math.min(item.size, Math.max(10, (100 * room) / report.width)) : item.size
  const half = Math.min(29, size / 2)
  const margin = (half * report.width) / report.height
  return {
    ...item,
    size,
    x: clamp((100 * p.x) / report.width, half, 100 - half),
    y: clamp((100 * p.y) / report.height, margin, 100 - margin),
  }
}
function followPictures(root, art, report) {
  art.forEach((a, i) => {
    const node = root.children[i]
    if (a.pin && node && !node.matches('.held,.landed')) place(node, picturePosition(a, report))
  })
}
function place(node, item) {
  node.style.width = item.size + '%'
  node.style.left = item.x + '%'
  // Let a large picture or sticker take the place of the globe's lettering.
  node.toggleAttribute(
    'data-centered',
    item.size >= 18 && Math.abs(item.x - 50) < item.size / 3 && Math.abs(item.y - 50) < item.size / 4
  )
  const margin = Math.min(29, item.size / 2) + 'cqw'
  node.style.top = 'clamp(' + margin + ', ' + item.y + '%, 100% - ' + margin + ')'
}
function artwork(root, p, page, choose, navigate) {
  root.replaceChildren(
    ...page.art.map((item, i) => {
      const dest = canOpen(item) && p.pages.find((q) => q.id === item.page)
      const target = page.art.some((a) => a.play === 'drop' && item.id && a.target === 'art:' + item.id)
      const node = choose
        ? button('', () => choose(i))
        : dest
        ? button('', () => navigate(dest))
        : item.play || target
        ? button('', null)
        : document.createElement('div')
      node.className = 'piece'
      node.dataset.index = i
      if (item.play) node.dataset.play = item.play
      if (choose || dest || item.play || target)
        node.setAttribute(
          'aria-label',
          (item.play ? 'Move ' : '') +
            pieceName(item, i) +
            (dest && !dest.unlisted ? ' → ' + pageName(p, dest) : '')
        )
      if (dest) {
        node.dataset.linked = ''
        node.title = dest.unlisted ? 'Open a surprise' : 'Open ' + pageName(p, dest)
      }
      if (item.kind === 'Picture') {
        const img = document.createElement('img')
        img.draggable = false
        img.src = item.src
        img.alt = item.alt
        node.append(img)
      } else if (item.kind === 'Words') {
        const sign = document.createElement('span')
        sign.textContent = item.words || 'Your words'
        node.classList.add('sign')
        node.append(sign)
      } else node.innerHTML = sticker(item.kind)
      if (choose) {
        const corner = document.createElement('span')
        corner.className = 'resizeGrip'
        corner.title = 'Drag this corner to resize'
        corner.setAttribute('aria-hidden', 'true')
        node.append(corner)
      }
      place(node, item)
      return node
    })
  )
}
function visit(p, drawings, startAt, onPage) {
  const nav = $('nav'),
    heading = $('h1'),
    paper = $('.paper'),
    drive = $('.drive'),
    root = $('#picture')
  document.title = title(p.pages[0])
  let drawing, endPlay, motion
  const toggle = button('▶ Play')
  toggle.id = 'playInk'
  toggle.hidden = true
  drive.prepend(toggle)
  const findPage = (id) => p.pages.find((page) => page.id === id)
  if (p.pages.length > 6) {
    $('#site').classList.add('story')
    paper.before(drive)
  }
  function openPage(page, record = true, focus = true) {
    if (record && history.state?.studioPage !== page.id) history.pushState({ studioPage: page.id }, '')
    endPlay?.()
    motion?.stop()
    motion = null
    drawing?.destroy()
    drawing = null
    const source = pageDrawing(p, page)
    const view = drawingContext(p, page)
    const starter = !page.plain && source && drawingFor(source, drawings)
    document.body.dataset.theme = view.theme
    const interactiveHome = !!starter && (page.art.some((a) => a.play) || source.sketch?.nodes.some((n) => n.drag))
    $('#site').classList.toggle('interactiveHome', interactiveHome)
    // Keep the starting piece and its target together on short screens.
    if (interactiveHome) $('#site').append(nav)
    else heading.before(nav)
    const pages = p.pages
      .filter((target) => target.id === 'home' || !target.unlisted)
      .map((target) => {
        const b = button(pageName(p, target), () => openPage(target))
        if (target === page) b.setAttribute('aria-current', 'page')
        return b
      })
    // A long list can give away a story's endings before the reader starts.
    if (p.pages.length > 6 && pages.length > 1) {
      const more = document.createElement('details')
      more.innerHTML = '<summary class="key">All pages</summary><div class="row"></div>'
      nav.replaceChildren(pages.shift(), more)
      more.lastChild.append(...pages)
      // Clues can be a full screen below a picture. Jump without adding
      // a history entry that would interfere with the story's Back button.
      if (!interactiveHome && page.sections?.length && (starter || page.art.length)) {
        const jump = document.createElement('a')
        const names = { quiz: 'Quiz', comic: 'Comic', cards: 'Cards' }
        jump.className = 'key activities'
        jump.href = '#sections'
        jump.textContent = '↓ ' + names[page.sections[0].kind]
        jump.onclick = (event) => {
          event.preventDefault()
          const sections = $('#sections')
          sections.tabIndex = -1
          sections.focus({ preventScroll: true })
          sections.scrollIntoView({ block: 'start' })
        }
        nav.append(jump)
      }
    } else nav.replaceChildren(...pages)
    heading.textContent = title(page)
    $('#words').textContent = page.text
    root.hidden = !starter
    $('#response').textContent = ''
    drive.hidden = !starter || (source.starter === 'sketch' && !sketchMoves(source))
    $('#directory').hidden = !starter || !controls(starter).size
    paper.hidden = !starter && !page.art.length
    setPaperShape(paper, starter && source)
    const tapped = new Set()
    let nextTap, clearDropHint
    function tapHint(key) {
      if (!custom) return ''
      let first = view.buttons[key]?.after
      if (!first || tapped.has(first)) return ''
      // For a chain of clues, point to the first one that's ready.
      while (view.buttons[first].after && !tapped.has(view.buttons[first].after))
        first = view.buttons[first].after
      nextTap = first
      markReady()
      return 'Tap “' + labelFor(view, first, controls(starter).get(first)) + '” first.'
    }
    function markReady() {
      if (!starter) return
      markLinks(root, view)
      for (const hit of root.querySelectorAll('.pr-hit')) {
        hit.parentElement.toggleAttribute('data-next', hit.dataset.key === nextTap)
        const first = view.buttons[hit.dataset.key]?.after
        if (first && !tapped.has(first)) hit.parentElement.removeAttribute('data-tap')
      }
    }
    const custom = starter && source.starter === 'sketch'
    if (custom || p.pages.length > 6) paper.before(drive)
    else paper.after(drive)
    paper.classList.toggle('blank', !starter)
    $('#directory details').open = false
    renderSections($('#sections'), page.sections, (id) => openPage(findPage(id)))
    // Hiding a drawing pauses its drop targets without erasing the maker's rules.
    const visible = page.plain
      ? {
          ...page,
          art: page.art.map((a) =>
            a.target?.startsWith('button:') ? { ...a, play: undefined, target: undefined } : a
          ),
        }
      : page
    artwork($('#pieces'), p, visible, null, openPage)
    if (starter) {
      function activate(key) {
        const actor = motion?.pieces.find((a) => a.node.dataset.key === key)
        if (actor) return actor.node.click()
        const action = view.buttons[key]
        clearDropHint?.()
        const missing = tapHint(key)
        if (missing) {
          $('#response').textContent = missing
          return
        }
        const dest = findPage(action.page)
        if (custom && action.finish && sketchMoves(source) && dial.valueAsNumber < 100) {
          $('#response').textContent = 'Slide “' + motionLabel(source) + '” all the way to the right first.'
          dial.focus()
          return
        }
        if (dest) return openPage(dest)
        if (custom && !tapped.has(key) && source.sketch.nodes.some((n) => view.buttons[n.key].after === key)) {
          tapped.add(key)
          nextTap = null
          markReady()
        }
        const piece = visible.art.concat(motion?.pieces || []).find((a) => a.target === 'button:' + key)
        const hint = piece && source.sketch?.nodes.some((n) => n.key === key && n.spot)
          ? 'Drag ' + (piece.alt || piece.words || piece.kind) + ' here, or tap it first.' : ''
        $('#response').textContent = action.say || hint || labelFor(view, key, controls(starter).get(key))
      }
      const dial = $('#slider')
      if (custom) view.value = 0
      const spec = scene(view, starter)
      drawing = Playroom.connected(root, spec, {
        mode: 'presentation',
        breakpoint: 540,
        activate,
        change: (report) => {
          markReady()
          followPictures($('#pieces'), visible.art, report)
        },
      })
      $('#choices').replaceChildren(
        ...Array.from(controls(starter), ([key, original]) => {
          const dest = p.pages.find((q) => q.id === view.buttons[key].page)
          const action = button(linkName(labelFor(view, key, original), p, dest), () => {
            drawing.select(key)
            activate(key)
          })
          return action
        })
      )
      $('label').textContent = motionLabel(source)
      dial.value = view.value
      if (custom && view.sketch.nodes.some((n) => n.loop || n.drag))
        motion = inkPerformance(spec, view, drawing, root, toggle, dial, { visitor: true })
      dial.oninput = () => {
        if (!custom) source.value = dial.valueAsNumber
        if (motion) motion.scrub()
        else drawing.set(dial.valueAsNumber)
        $('output').value = dial.value
        $('#response').textContent = ''
      }
      $('output').value = dial.value
    }
    endPlay = playBoard(
      paper, p, visible, openPage,
      () => followPictures($('#pieces'), visible.art, drawing?.report),
      onPage && ((pieces) => onPage(page.id, pieces)), motion?.pieces,
      {
        tapHint,
        onHint(clear) { clearDropHint = clear },
        reset() {
          tapped.clear()
          nextTap = null
          markReady()
        },
      }
    )
    if (focus) {
      heading.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    if (!endPlay) onPage?.(page.id)
  }
  const initial = findPage(startAt) || p.pages[0]
  const current = findPage(history.state?.studioPage) || initial
  history.replaceState({ studioPage: current.id }, '')
  window.addEventListener('popstate', (e) => openPage(findPage(e.state?.studioPage) || initial, false))
  if (location.href === 'about:srcdoc')
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') window.parent.postMessage('studio-exit-preview', '*')
    })
  openPage(current, false, false)
}
