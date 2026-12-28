// Positions are fractions of the current paper. Both sides use the same grid.
function gridFor(paper) {
  return paper.clientWidth >= paper.clientHeight ? [12, 8] : [8, 12]
}
function gridPoint(x, y, paper) {
  const [cols, rows] = gridFor(paper)
  return [(Math.round((x * cols) / 100) * 100) / cols, (Math.round((y * rows) / 100) * 100) / rows]
}
function piecePoint(paper, size, x, y, snap) {
  if (snap) [x, y] = gridPoint(x, y, paper)
  const half = Math.min(29, size / 2)
  const margin = Math.min(49, (half * paper.clientWidth) / paper.clientHeight)
  return { x: clamp(x, half, 100 - half), y: clamp(y, margin, 100 - margin) }
}
function onPaper(paper, x, y) {
  const r = paper.getBoundingClientRect()
  return {
    x: (100 * (x - r.left - paper.clientLeft)) / paper.clientWidth,
    y: (100 * (y - r.top - paper.clientTop)) / paper.clientHeight,
  }
}
function sharedKeys(starter) {
  return [...controls(starter).keys()].filter((key) =>
    [starter.wide, starter.tall].every((frame) =>
      frame.layers.some((l) => l.type === 'control' && l.key === key)
    )
  )
}
function canOpen(item) {
  return item.page && !item.play
}
function pieceName(item, i) {
  return i + 1 + ' · ' + (item.alt || item.words || item.kind)
}
function dropSites(paper, page, source) {
  const target = source.target
  if (!target) return []
  if (target.startsWith('button:'))
    return Array.from(paper.querySelectorAll('.pr-hit')).filter(
      (el) => el.dataset.key === target.slice(7)
    )
  return Array.from(paper.querySelectorAll('.piece')).filter((el) => {
    const item = page.art[+el.dataset.index]
    return (
      item !== source && (target === 'links' ? canOpen(item) : item.id && target === 'art:' + item.id)
    )
  })
}

// Visitor positions live only in this page view. Closing it discards every move.
function playBoard(paper, project, page, navigate, follow, stage, drawings = [], clues) {
  const pieces = page.art.concat(drawings)
  const bar = $('.playBar')
  bar.hidden = !pieces.some((a) => a.play)
  if (bar.hidden) return
  paper.before(bar)
  const notice = bar.querySelector('span')
  const intro = 'Drag a piece or tap it, then tap where it goes.'
  const nodes = Array.from(paper.querySelectorAll('.piece'))
  for (const item of drawings) {
    item.node.dataset.index = nodes.length
    nodes.push(item.node)
  }
  const positions = pieces.map(({ x, y }) => ({ x, y }))
  function position(i, point) {
    const item = pieces[i]
    if (item.node) item.place(point)
    else place(nodes[i], { ...item, ...point })
  }
  function shareArrangement() {
    if (!stage) return
    const moved = []
    // Only page artwork has a placement in the remix URL. Cutouts use
    // their saved trips and have no visitor position after a reset.
    page.art.forEach((a, i) => {
      const { x, y } = positions[i]
      if ((a.play === 'free' || a.play === 'grid') && (x !== a.x || y !== a.y))
        moved.push([i, +x.toFixed(4), +y.toFixed(4)])
    })
    stage(moved)
  }
  const resize = new ResizeObserver(() =>
    paper.toggleAttribute('data-tall', paper.clientHeight > paper.clientWidth)
  )
  resize.observe(paper)
  const listeners = new AbortController()
  let active,
    pointer,
    ignoreClick = false
  const listen = (target, type, fn) =>
    target.addEventListener(type, fn, { capture: true, signal: listeners.signal })
  function resetMarks() {
    paper.classList.remove('gridOn')
    for (const el of paper.querySelectorAll('.held,.landing,.aim')) {
      el.classList.remove('held', 'landing', 'aim')
    }
    if (active) active.node.setAttribute('aria-pressed', 'false')
    active = pointer = null
  }
  function restore() {
    bar.classList.remove('retry')
    if (active) position(active.index, positions[active.index])
    resetMarks()
    follow()
    notice.textContent = intro
  }
  function reset() {
    restore()
    $('#response').textContent = ''
    clues.reset()
    nodes.forEach((node, i) => {
      const a = pieces[i]
      positions[i] = a.node ? null : { x: a.x, y: a.y }
      position(i, positions[i])
      node.classList.remove('landed')
      if (a.play) node.setAttribute('aria-pressed', 'false')
    })
    follow()
    shareArrangement()
  }
  function pickUp(node, touch = false) {
    restore()
    const index = +node.dataset.index,
      item = pieces[index]
    const sites = dropSites(paper, page, item)
    const r = node.getBoundingClientRect()
    active = {
      node,
      index,
      item,
      sites,
      point: onPaper(paper, r.left + r.width / 2, r.top + r.height / 2),
    }
    if (item.node) position(index, active.point)
    node.classList.remove('landed')
    node.classList.add('held')
    node.setAttribute('aria-pressed', 'true')
    for (const site of sites) site.classList.add('landing')
    paper.classList.toggle('gridOn', item.play === 'grid')
    notice.textContent = touch
      ? sites.length ? 'Drag or tap a glowing spot.' : 'Drag it or tap where it goes.'
      : sites.length ? 'Drop on a highlighted spot. Escape cancels.'
      : 'Choose a spot or use the arrow keys. Enter puts it down.'
  }
  function over(x, y) {
    let closest = null,
      best = Infinity
    for (const site of active.sites) {
      const r = site.getBoundingClientRect()
      const dx = x - r.left - r.width / 2,
        dy = y - r.top - r.height / 2
      if (
        insideSpot(site, x, y, r) &&
        Math.abs(dx) <= Math.max(21, r.width / 2 + 6) &&
        Math.abs(dy) <= Math.max(21, r.height / 2 + 6) &&
        dx * dx + dy * dy < best
      ) {
        best = dx * dx + dy * dy
        closest = site
      }
      site.classList.remove('aim')
    }
    closest?.classList.add('aim')
    return closest
  }
  function move(x, y) {
    const { item } = active
    active.point = item.node
      ? { x: clamp(x, item.halfX, 100 - item.halfX), y: clamp(y, item.halfY, 100 - item.halfY) }
      : piecePoint(paper, item.size, x, y, item.play === 'grid')
    position(active.index, active.point)
  }
  function putDown(site) {
    const { node, item, index } = active
    // The play bar takes over from the clue beneath the drawing.
    $('#response').textContent = ''
    const missing = site && item.target?.startsWith('button:') && clues.tapHint(item.target.slice(7))
    if (missing) {
      restore()
      notice.textContent = missing
      clues.onHint(() => {
        if (notice.textContent === missing) notice.textContent = intro
      })
      node.focus({ preventScroll: true })
      return
    }
    if (site && item.retry) {
      restore()
      bar.classList.add('retry')
      notice.textContent = '↺ ' + (item.message || 'Try another piece!')
      node.focus({ preventScroll: true })
      return
    }
    if (item.play === 'drop' && !site) {
      restore()
      notice.textContent = 'Almost! Try a highlighted spot.'
      node.focus({ preventScroll: true })
      return
    }
    if (site) {
      const r = site.getBoundingClientRect()
      const dest = site.closest('[data-spot]')
        ? onPaper(paper, r.left + r.width * (parseFloat(site.style.getPropertyValue('--aim-x')) || 50) / 100,
          r.top + r.height * (parseFloat(site.style.getPropertyValue('--aim-y')) || 50) / 100)
        : onPaper(paper, r.left + r.width * 0.84, r.top + r.height * 0.22)
      move(dest.x, dest.y)
    }
    positions[index] = active.point
    const next =
      item.target === 'links' ? page.art[site.dataset.index].page : item.play === 'drop' || item.node ? item.page : ''
    resetMarks()
    const dest = project.pages.find((q) => q.id === next)
    if (dest) return navigate(dest)
    if (!site) shareArrangement()
    node.classList.add('landed')
    notice.textContent =
      item.message || (site ? 'It fits!' : 'Placed! Move it again or reset the pieces.')
    node.focus({ preventScroll: true })
  }
  const source = (e) => e.target.closest('.piece[data-play],.pr-hit[data-play]')
  // Wait for a real drag before capturing. Taps and keyboard clicks share a path.
  listen(paper, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button) return
    ignoreClick = false
    const node = source(e)
    if (!node || (active && node !== active.node)) return
    const r = node.getBoundingClientRect()
    pointer = {
      node,
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      dx: r.left + r.width / 2 - e.clientX,
      dy: r.top + r.height / 2 - e.clientY,
    }
  })
  listen(paper, 'pointermove', (e) => {
    if (!pointer || e.pointerId !== pointer.id || !e.buttons) return
    if (!pointer.moving) {
      if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 5) return
      const current = pointer
      pickUp(current.node, e.pointerType === 'touch')
      pointer = current
      pointer.moving = true
      paper.setPointerCapture(e.pointerId)
    }
    const pos = onPaper(paper, e.clientX + pointer.dx, e.clientY + pointer.dy)
    move(pos.x, pos.y)
    over(e.clientX, e.clientY)
  })
  listen(window, 'pointerup', (e) => {
    if (!pointer || e.pointerId !== pointer.id) return
    const drag = pointer
    pointer = null
    if (!drag.moving) return
    ignoreClick = true
    const pos = onPaper(paper, e.clientX + drag.dx, e.clientY + drag.dy)
    // A free drawing already stops at the edge under the finger. Leave it
    // there on release. Pointer cancellation and Escape still undo a drag.
    const outside = pos.x < 0 || pos.x > 100 || pos.y < 0 || pos.y > 100
    if (outside && !(active.item.node && active.item.play === 'free')) return restore()
    move(pos.x, pos.y)
    putDown(over(e.clientX, e.clientY))
  })
  listen(window, 'pointercancel', (e) => {
    if (pointer?.id === e.pointerId) restore()
  })
  listen(paper, 'lostpointercapture', (e) => {
    if (e.target === paper && pointer?.id === e.pointerId) restore()
  })
  listen(paper, 'click', (e) => {
    const node = source(e)
    if (!active && !node && !(ignoreClick && e.detail)) return
    e.stopPropagation()
    e.preventDefault()
    if (e.detail && ignoreClick) {
      ignoreClick = false
      return
    }
    if (!active) return pickUp(node, e.pointerType === 'touch' || (e.detail && matchMedia('(pointer: coarse)').matches))
    if (active.node === node) {
      if (active.item.play === 'drop') {
        const r = node.getBoundingClientRect()
        const site = over(r.left + r.width / 2, r.top + r.height / 2)
        if (!site) return restore()
        return putDown(site)
      }
      return putDown()
    }
    const target = e.target.closest('.piece,.pr-hit')
    if (active.item.play === 'drop')
      return putDown(active.sites.includes(target) ? target : over(e.clientX, e.clientY))
    const pos = onPaper(paper, e.clientX, e.clientY)
    move(pos.x, pos.y)
    putDown()
  })
  listen(window, 'keydown', (e) => {
    if (active && e.key === 'Escape') {
      e.stopImmediatePropagation()
      e.preventDefault()
      active.node.focus({ preventScroll: true })
      restore()
      return
    }
    const node = source(e)
    const delta = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]
    if (!node || !delta) return
    e.preventDefault()
    if (active?.node !== node) pickUp(node)
    const [cols, rows] = gridFor(paper)
    const step = active.item.play === 'grid'
    move(
      active.point.x + delta[0] * (step ? 100 / cols : 3),
      active.point.y + delta[1] * (step ? 100 / rows : 4)
    )
    const r = node.getBoundingClientRect()
    over(r.left + r.width / 2, r.top + r.height / 2)
  })
  listen($('#restart'), 'click', reset)
  reset()
  return () => {
    resetMarks()
    resize.disconnect()
    listeners.abort()
  }
}
