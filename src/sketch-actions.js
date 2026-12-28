// Keep page creation and game rules local to the pad until Use drawing.
// Store indices instead of copying the project's pictures into every undo step.
function commitSketchActions(draft, here, pending) {
  tidyOrder(draft)
  const linked = new Set(Object.values(draft.buttons).map((b) => b.page))
  // A catch edited from the pad can be changed back to a tap or moved
  // to another piece. Leave any other rules authored in Play rules alone.
  for (const i of pending.release) {
    const piece = here.art[i]
    delete piece.play
    delete piece.retry
    delete piece.target
    delete piece.message
    piece.page = ''
  }
  for (const [key, match] of Object.entries(pending.catches)) {
    if (!draft.buttons[key]) continue
    const { actor, kind, page, message, retry } = match
    if (kind) {
      here.art.push({ kind, size: 17, ...snackPosition(draft, here.art) })
    }
    const piece = kind ? here.art.at(-1) : here.art[actor]
    Object.assign(piece, { play: 'drop', target: 'button:' + key, page, message })
    delete piece.retry
    if (retry && !page) piece.retry = true
    linked.add(page)
  }
  project.pages.push(...pending.pages.filter((q) => linked.has(q.id)))
  fixTargets(here)
}

// Consider other new stickers and the final drawing, even when the page
// behind the dialog is empty. Favor a clear edge over the center of the ink.
function snackPosition(draft, pieces) {
  const frame = sketchDrawing(draft)[draft.sketch.paper || 'wide']
  const occupied = frame.layers.filter((l) => l.type === 'control')
    .map((l) => ({ x: l.x, y: l.y, radius: Math.max(l.width, l.height) / 2 }))
  for (const a of pieces)
    occupied.push({ x: a.x * frame.width / 100, y: a.y * frame.height / 100, radius: a.size * frame.width / 200 })
  let best, clearance = -Infinity
  for (const x of [14, 86, 32, 68, 50]) {
    for (const y of [50, 20, 80, 35, 65]) {
      const gap = Math.min(...occupied.map((a) =>
        Math.hypot(a.x - x * frame.width / 100, a.y - y * frame.height / 100) - a.radius))
      if (gap > clearance) {
        best = { x, y }
        clearance = gap
      }
    }
  }
  return best
}

function countName(field, counter) {
  counter.textContent = field.value.length + ' / ' + field.maxLength
}

// A shortcut from the page edits the same rule as the drawing pad.
// A matched drag lives on its destination, so edit the catch there.
function sketchJob(dot) {
  const action = model().buttons[dot.key]
  if (dot.drag) return dot.target ? 'Drop on a spot' : 'Drag'
  if (action.page) return 'Open page'
  if (action.say) return 'Say something'
  return model().sketch.nodes.some((n) => n.target === dot.key) ||
    page().art.some((a) => a.target === 'button:' + dot.key) ? 'Catch a piece' : 'Light up'
}
function changeSketchJob(key) {
  const { value, sketch, buttons } = model()
  const node = sketch.nodes.find((n) => n.key === key)
  if (node.drag && !node.target) {
    pick(key)
    return openSketch()
  }
  const draft = structuredClone({ starter: 'sketch', value, sketch, buttons })
  const pending = { pages: [], catches: {}, release: [] }
  sketchAction(draft, pending, node.target || key, { direct: true }, (commit, made) => {
    commit()
    applyDrawing('sketch', draft, pending)
    if (!made) {
      pick(key, true)
      $('#editAction').focus({ preventScroll: true })
    }
  }, () => {})
}

function orderChoices(select, draft, key, pages) {
  const options = draft.sketch.nodes.filter((n) => canFollow(draft, key, n.key))
  const labels = controls(sketchDrawing(draft))
  fill(select, [['', 'Any time'], ...options.map((n) =>
    [n.key, 'After tapping ' + labelFor({ ...draft, pages }, n.key, labels.get(n.key))])],
    draft.buttons[key].after || '')
  return options.length > 0
}
function setOrder(action, first) {
  if (first) action.after = first
  else delete action.after
}

function sketchAction(draft, pending, key, request, accept, cancel) {
  const dot = draft.sketch.nodes.find((n) => n.key === key)
  const b = draft.buttons[key]
  const dialog = $('#spotDialog')
  const dest = $('#spotPage'), actor = $('#spotActor'), message = $('#spotReply')
  const title = $('#spotTitleInput'), hidden = $('#spotSecret')
  const existing = page().art.findIndex((a, i) =>
    a.target === 'button:' + key && !pending.release.includes(i))
  const actorsInInk = draft.sketch.nodes.filter((n) => n.art)
  const caught = actorsInInk.find((n) => n.target === key)
  const match = caught ? { ink: caught.key, message: draft.buttons[caught.key].say, page: draft.buttons[caught.key].page }
    : pending.catches[key] || (existing >= 0 && { ...page().art[existing], actor: existing, kind: null })
  let kind = request.actor == null ? match?.kind : null
  let catching = !!dot.spot && (request.actor != null || (!!match && !b.page && !b.say))
  const pages = [...project.pages, ...pending.pages].filter((q) => q !== page())
  const result = request.result || match || {}
  $('#spotTitle').textContent = dot.spot ? 'Make this spot play' : dot.art ? 'Tap your drawing' : 'Link this button'
  $('#spotNameField').hidden = $('#spotKinds').hidden = !dot.spot
  $('#spotCount').hidden = !dot.spot
  $('#spotName').value = b.name
  $('#spotName').oninput = () => countName($('#spotName'), $('#spotCount'))
  countName($('#spotName'), $('#spotCount'))
  const first = $('#tapFirst')
  $('#tapOrder').hidden = !orderChoices(first, draft, key, pages)
  $('#spotFinish').checked = !!b.finish
  $('#spotGate').hidden = !sketchMoves(draft)
  function actors(value) {
    actor.dataset.sticker = kind || ''
    const items = page().art.map((a, i) => ['art:' + i, pieceName(a, i)])
    for (const n of actorsInInk) items.push(['ink:' + n.key, draft.buttons[n.key].name || 'Drawing ' + (draft.sketch.nodes.indexOf(n) + 1)])
    if (kind) items.push(['new', 'New ' + kind])
    fill(actor, items, value)
  }
  const index = request.actor ?? match?.actor ?? 0
  const inkKey = request.actor == null && (match?.ink || (!match && actorsInInk.find((n) => n.drag && !n.target)?.key))
  actors(inkKey ? 'ink:' + inkKey : kind ? 'new' : page().art[index] ? 'art:' + index
    : actorsInInk.length ? 'ink:' + actorsInInk[0].key : '')
  function show() {
    const create = dest.value === '+'
    $('#onTap').setAttribute('aria-pressed', !catching)
    $('#onCatch').setAttribute('aria-pressed', catching)
    $('#catchFields').hidden = !catching
    $('#spotResult').textContent = catching ? 'After a catch' : 'When tapped'
    $('#catchNew').textContent = actor.value === 'new' ? 'Change sticker' : '＋ New sticker'
    $('#spotCreate').hidden = !create
    $('#spotNewPage').hidden = create || catching
    $('#spotMessage').hidden = !!dest.value
    $('#spotGate').hidden = !sketchMoves(draft) || catching
    $('#orderLabel').textContent = catching ? 'When can this catch a piece?' : 'When can friends tap this?'
    $('#saveAction').textContent = create ? 'Make & link page' : 'Done'
    $('#saveAction').disabled = catching && !actor.value
    $('#spotExplain').textContent = catching
      ? 'Drag the piece here, or tap the piece and then the spot.'
      : dot.drag ? 'Saving a tap action turns off dragging for this drawing.'
      : dot.spot ? 'Your drawing stays visible. A little star shows friends where to tap.'
      : request.direct ? 'Choose what happens when a friend taps it.' : 'Give it a page or a message, then choose Use drawing.'
    const piece = page().art[+actor.value.slice(4)]
    const warn = $('#replaceRule')
    warn.hidden = !((piece?.play || piece?.page) && piece.target !== 'button:' + key && actor.value !== 'new')
    if (actor.value.startsWith('ink:')) {
      const n = actorsInInk.find((n) => n.key === actor.value.slice(4))
      const action = draft.buttons[n.key]
      warn.hidden = n.target === key || !(n.target || action.page || action.say)
    }
    warn.textContent = 'This replaces the piece’s old link or play rule.'
  }
  function setAction(catchIt) {
    catching = catchIt
    if (catching && !actor.options.length) {
      kind = 'Berry'
      actors('new')
    }
    fill(dest, [['', 'Say something'], ['+', '＋ Make a new page'],
      ...pages.map((q) => [q.id, 'Open ' + pageName(project, q)])],
      (catching ? result.page : b.page) || '')
    title.value = catching && result.page === '+' ? result.title || '' : ''
    hidden.checked = catching && result.page === '+' ? !!result.unlisted : true
    message.value = (catching ? result.message : b.say) || ''
    message.placeholder = catching ? 'You did it!' : 'You found me!'
    show()
  }
  $('#onTap').onclick = () => setAction(false)
  $('#onCatch').onclick = () => setAction(true)
  $('#catchNew').onclick = () => chooseIcon((icon) => {
    kind = icon
    actors('new')
    show()
  })
  $('#spotNewPage').onclick = () => {
    dest.value = '+'
    updateChoice(dest)
    dest.onchange()
  }
  actor.onchange = show
  dest.onchange = () => {
    show()
    if (dest.value === '+') title.focus()
  }
  dialog.oncancel = (event) => {
    event.preventDefault()
    $('#cancelAction').click()
  }
  $('#cancelAction').onclick = () => {
    dialog.close()
    cancel()
  }
  $('#spotForm').onsubmit = (event) => {
    event.preventDefault()
    if (dest.value === '+' && !title.value.trim()) return title.focus()
    const made = dest.value === '+' && {
      id: uid(), title: title.value.trim(), text: '', art: [], unlisted: hidden.checked,
    }
    const link = made ? made.id : dest.value
    const say = link ? '' : message.value.trim() || message.placeholder
    const usingNew = actor.value === 'new'
    const who = +actor.value.slice(4)
    dialog.close()
    accept(() => {
      if (made) pending.pages.push(made)
      if (dot.spot) b.name = $('#spotName').value.trim()
      if (existing >= 0) pending.release.push(existing)
      if (caught) {
        delete caught.target
        const action = draft.buttons[caught.key]
        action.page = ''
        delete action.say
      }
      setOrder(b, first.value)
      if (catching) {
        delete b.say
        delete b.finish
        b.page = ''
        if (actor.value.startsWith('ink:')) {
          const n = actorsInInk.find((n) => n.key === actor.value.slice(4))
          delete pending.catches[key]
          n.drag = true
          n.target = key
          const action = draft.buttons[n.key]
          action.page = link
          if (say) action.say = say
          else delete action.say
          delete action.finish
          delete action.after
          return
        }
        if (!usingNew) {
          for (const [other, rule] of Object.entries(pending.catches))
            if (rule.actor === who) delete pending.catches[other]
        }
        pending.catches[key] = { actor: usingNew ? null : who, kind: usingNew ? kind : null,
          page: link, message: say, retry: !!result.retry }
      } else {
        delete pending.catches[key]
        delete dot.drag
        delete dot.target
        b.page = link
        if (say) b.say = say
        else delete b.say
        if (!$('#spotGate').hidden && $('#spotFinish').checked) b.finish = true
        else delete b.finish
      }
    }, made)
  }
  setAction(catching)
  dialog.showModal()
  dialog.scrollTop = 0
}
