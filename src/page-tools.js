// Individual pages can have their own connected drawing and any number of
// independent activities. The visitor renders the same content without tools.
function showPageTools() {
  $('#colorLabel').textContent = home() ? 'Site colors' : 'Page colors'
  $('#matchSite').hidden = home() || !page().theme
  $('#homeExtras').hidden = !home()
  drawSections()
}
function drawSections() {
  renderSections($('#sections'), page().sections, null, sectionBar)
  $('#sectionActions').hidden = !page().sections?.length
  const quick = $('#editActivities')
  quick.replaceChildren()
  quick.hidden = !page().sections?.length
  const labels = { comic: 'comic', cards: 'cards', quiz: 'quiz' }
  const counts = {}
  for (const [i, section] of (page().sections || []).entries()) {
    const kind = section.kind
    counts[kind] = (counts[kind] || 0) + 1
    const suffix = counts[kind] > 1 ? ' ' + counts[kind] : ''
    const b = button('Edit ' + labels[kind] + suffix, () => editSection(structuredClone(section), i))
    b.className = 'gold'
    quick.append(b)
  }
}
// Fit the full sentence without turning the page text into a second scroll area.
function fitWords(el) {
  if (CSS.supports('field-sizing', 'content') || !el.clientWidth) return
  el.style.height = 'auto'
  el.style.height = el.scrollHeight + el.offsetHeight - el.clientHeight + 'px'
}
if (!CSS.supports('field-sizing', 'content')) {
  const resize = new ResizeObserver(() => {
    for (const el of document.querySelectorAll('#writing, #entries textarea')) fitWords(el)
  })
  resize.observe($('#page'))
  resize.observe($('#sectionEditor'))
}
function showEmptyBoard() {
  const empty = !hasDrawing() && !page().art.length
  const quick = empty && !home() && !page().sections?.length
  $('#empty').hidden = !empty
  $('#empty > span').textContent = home() && !page().sections?.length
    ? 'Choose Draw your own above, or drop a sticker, words or a picture here.'
    : 'Drop a sticker, words or a picture here.'
  $('#quickStart').hidden = !quick
  $('#addToPage').hidden = home() || quick
  $('#paper').classList.toggle('compact', !!(empty && page().sections?.length))
}
$('#matchSite').onclick = () => {
  begin()
  delete page().theme
  $('#matchSite').hidden = true
  $('#page').dataset.theme = project.theme
  tools()
  save()
  $('#colors [aria-pressed=true]').focus()
}

// The example text and pictures are a starting point. Each addition is a
// new draft. Cancel leaves the page untouched, Done is a single undo step.
const examples = {
  comic: {
    kind: 'comic',
    items: [
      { icon: 'Cat', text: 'I wished for a prince.' },
      { icon: 'Frog', text: 'Ribbit?' },
      { icon: 'Cat', text: 'Close enough!' },
    ],
  },
  cards: {
    kind: 'cards',
    items: [
      { icon: 'Frog', text: 'Where do I keep my notes?', back: 'On my lily pad!' },
      { icon: 'Ghost', text: 'My favorite fruit?', back: 'Boo-berries!' },
      { icon: 'Cat', text: 'My favorite color?', back: 'Purr-ple!' },
    ],
  },
  quiz: {
    kind: 'quiz',
    question: 'What makes a rumbling sound after lightning?',
    items: [
      { icon: 'Berry', text: 'A strawberry' },
      { icon: 'Bolt', text: 'Thunder' },
      { icon: 'Saturn', text: 'A planet' },
    ],
    correct: 1,
    reply: 'Thunder! You cracked it.',
    page: '',
  },
}
const sectionHints = {
  comic: 'Pick a character and write what they say in each panel.',
  cards: 'Put a clue on the front and a surprise on the back. Visitors can flip each card.',
  quiz: 'Write the choices and mark the right one. Your visitors can try again.',
}
function extraPicks(root) {
  for (const kind of ['drawing', 'comic', 'cards', 'quiz']) {
    const b = button('', () => {
      $('#extras').close()
      if (kind === 'drawing') return chooseDrawing()
      editSection(structuredClone(examples[kind]))
    })
    b.dataset.add = kind
    const icons = { drawing: 'Saturn', comic: 'Cat', cards: 'Star', quiz: 'Bolt' }
    const pic = mascot(icons[kind])
    pic.setAttribute('aria-hidden', 'true')
    b.append(pic, sectionNode('span', '', sectionNames[kind] || 'Moving drawing'))
    root.append(b)
  }
}
for (const root of document.querySelectorAll('.extraPicks')) extraPicks(root)
$('#extraPicture').onclick = () => {
  $('#extras').close()
  $('#upload').click()
}
$('#extraWords').onclick = () => {
  $('#extras').close()
  $('#addWords').click()
}
$('#extraSticker').onclick = () => {
  $('#extras').close()
  chooseIcon((kind) => addArt({ kind }))
}

function chooseIcon(choose, entry, cast = false, clear = false) {
  $('#clearIcon').hidden = !clear
  $('#clearIcon').onclick = () => {
    $('#icons').close()
    choose(null)
  }
  const list = $('#iconList')
  const pictures = $('#castList')
  pictures.replaceChildren()
  list.replaceChildren()
  function option(icon, portrait) {
    const pick = button('', () => {
      $('#icons').close()
      choose(icon, portrait)
    })
    pick.setAttribute('aria-label', portrait ? portrait.alt || 'Picture' : icon)
    if (entry) pick.setAttribute('aria-pressed', portrait
      ? entry.portrait?.src === portrait.src
      : !entry.portrait && entry.icon === icon)
    pick.append(mascot(icon, portrait))
    return pick
  }
  // Keep a snapshot in the panel so removing the source picture is harmless.
  if (cast) {
    const seen = new Set()
    for (const source of [page(), ...project.pages]) {
      for (const a of source.art) {
        if (a.kind !== 'Picture' || seen.has(a.src)) continue
        seen.add(a.src)
        pictures.append(option('Star', { src: a.src, alt: a.alt }))
      }
    }
  }
  pictures.hidden = !pictures.childElementCount
  $('#iconTitle').textContent = pictures.hidden ? 'Choose a sticker' : 'Choose a character'
  for (const name of Object.keys(stamps)) list.append(option(name))
  $('#icons').showModal()
  $('#icons').scrollTop = 0
  $('#icons button').focus({ preventScroll: true })
}
$('#trySections').onclick = () => $('#preview').click()
function moreTools() {
  const drawing = $('#extras [data-add=drawing]')
  drawing.lastChild.textContent = hasDrawing() ? 'Change drawing' : 'Moving drawing'
  $('#extras').showModal()
}
for (const id of ['moreSections', 'homeExtras', 'addToPage']) $('#' + id).onclick = moreTools

let drawingPreviews
$('#pickDrawing').onclick = chooseDrawing
$('#drawNow').onclick = () => selectDrawing('sketch')
$('#editAction').onclick = () => openSketch({ action: true })
$('#markSpot').onclick = () => openSketch({ spot: true })
$('#makeSketch').onclick = () => selectDrawing('sketch')
function chooseDrawing() {
  const list = $('#drawingList')
  $('#hidePicture').hidden = !hasDrawing()
  const old = pageDrawing(project, page())
  $('#makeSketch').textContent = old?.sketch && (old.sketch.paths.length || old.sketch.nodes.length)
    ? '✎ Edit your drawing' : '✎ Draw your own'
  $('#drawings').showModal()
  drawingPreviews ??= buildShelf(list, selectDrawing)
  for (const preview of drawingPreviews) preview.refresh()
  for (const b of list.querySelectorAll('button.pick'))
    b.setAttribute('aria-pressed', hasDrawing() && b.dataset.scene === model().starter)
  const selected = list.querySelector('.pick[aria-pressed=true]') || $('#makeSketch')
  selected.focus({ preventScroll: true })
  $('#drawings').scrollTop = 0
}
function selectDrawing(key) {
  const old = pageDrawing(project, page())
  const empty = !hasDrawing() && !old?.sketch?.paths.length && !old?.sketch?.nodes.length && !old?.layout &&
    !page().art.some((a) => a.pin || a.target?.startsWith('button:')) &&
    !Object.values(old?.buttons || {}).some((b) => b.name || b.page || [...b.wide, ...b.tall].some(Boolean))
  const use = () => {
    $('#drawings').close()
    if (key === 'sketch') openSketch()
    else applyDrawing(key)
  }
  if (!old || empty || old.starter === key) return use()
  $('#changeNote').textContent =
    'Switch to ' +
    (PlayroomStarters[key]?.title || 'your own drawing') +
    '? Your pieces and activities stay. The old drawing’s moves, button links, pins and drop targets will go away. You can undo this.'
  $('#swap').onclick = () => {
    $('#switchDrawing').close()
    use()
  }
  $('#switchDrawing').showModal()
}
$('#hidePicture').onclick = () => applyDrawing('')
function applyDrawing(key, draft, additions) {
  $('#drawings').close()
  const here = page()
  const old = pageDrawing(project, here)
  if (hasDrawing() && old?.starter === key && !draft) return
  begin()
  here.plain = !key
  if (key && (draft || old?.starter !== key)) {
    const drawing = draft || freshDrawing(key)
    for (const a of here.art) {
      if (a.pin) {
        const { x, y } = picturePosition(a, map?.report)
        Object.assign(a, { x, y })
        delete a.pin
      }
      if (a.target?.startsWith('button:') &&
          (old?.starter !== key || !Object.hasOwn(drawing.buttons, a.target.slice(7)))) {
        delete a.target
        delete a.retry
        delete a.play
        delete a.message
        a.page = ''
      }
    }
    if (additions) commitSketchActions(drawing, here, additions)
    if (home()) {
      delete project.layout
      delete project.sketch
      Object.assign(project, drawing)
    } else here.drawing = drawing
  }
  turn(pageId)
  save()
  $(key ? '#arrange' : home() ? '#pickDrawing' : '#quickStart:not([hidden]) button, #addToPage:not([hidden])').focus()
  const created = additions?.pages.filter((q) => project.pages.includes(q)).at(-1)
  if (created) {
    // A tall picture can scroll the new page tab off the screen.
    // Offer the very next step, while leaving the maker on this page.
    const next = $('#newSketchPage')
    next.querySelector('button').textContent = 'Edit “' + title(created) + '”'
    next.querySelector('button').onclick = () => writeNewPage(created.id)
    next.hidden = false
    window.scrollTo(0, 0)
    next.querySelector('button').focus({ preventScroll: true })
  } else if (key) $('#paper').scrollIntoView({ block: 'nearest' })
}

function sectionBar(index) {
  const sections = page().sections
  const data = sections[index]
  const bar = sectionNode('div', 'sectionBar')
  const edit = button('Edit ' + sectionNames[data.kind].toLowerCase(), () =>
    editSection(structuredClone(data), index)
  )
  edit.className = 'gold'
  bar.append(edit)
  if (sections.length > 1) {
    for (const dir of [-1, 1]) {
      const other = index + dir
      const move = button(dir < 0 ? '↑' : '↓', () => {
        begin()
        sections.splice(index, 1)
        sections.splice(other, 0, data)
        updateSections(other)
      })
      move.setAttribute('aria-label', dir < 0 ? 'Move section up' : 'Move section down')
      move.disabled = !sections[other]
      bar.append(move)
    }
  }
  const remove = button('Remove ' + sectionNames[data.kind].toLowerCase(), () => {
    begin()
    sections.splice(index, 1)
    updateSections(Math.min(index, sections.length - 1))
    $('#hint').textContent = 'Removed. Undo brings it back.'
  })
  remove.setAttribute('aria-label', 'Remove ' + sectionNames[data.kind].toLowerCase())
  bar.append(remove)
  return bar
}
function updateSections(index) {
  drawSections()
  showEmptyBoard()
  save()
  const section = $('#sections').children[index]
  if (section) {
    section.querySelector('button').focus({ preventScroll: true })
    section.scrollIntoView({ block: 'nearest' })
  } else $('#undo').focus()
}

function prizeOptions(creating) {
  $('#newPrize').hidden = $('#prizeTip').hidden = !creating
  $('#prizeName').required = creating
  $('#keepSection').textContent = creating ? 'Make page' : 'Done'
  if (creating) {
    $('#prizeName').focus({ preventScroll: true })
    $('#sectionEditor').scrollTop = $('#sectionEditor').scrollHeight
  }
}
$('#prize').onchange = () => prizeOptions($('#prize').value === '+')
function editSection(draft, pos) {
  const kind = draft.kind
  const quiz = kind === 'quiz'
  const items = draft.items
  const unit = { quiz: 'answer', cards: 'card', comic: 'panel' }[kind]
  const dialog = $('#sectionEditor')
  $('#sectionTitle').textContent = sectionNames[kind]
  $('#sectionHint').textContent = sectionHints[kind]
  $('#askQuiz').hidden = $('#award').hidden = !quiz
  $('#question').required = quiz
  $('#question').value = draft.question || ''
  $('#praise').value = draft.reply || ''
  $('#prizeName').value = ''
  prizeOptions(false)
  if (quiz) {
    fill(
      $('#prize'),
      [
        ['', 'Stay on this page'],
        ['+', '＋ Make a surprise page'],
        ...project.pages.filter((q) => q !== page()).map((q) => [q.id, pageName(project, q)]),
      ],
      draft.page
    )
  }
  function rows() {
    $('#moreEntries').hidden = items.length >= 6
    $('#entries').replaceChildren()
    items.forEach((entry, i) => {
      const row = sectionNode('div', 'entry')
      const pic = button('', () => {
        chooseIcon((icon, portrait) => {
          entry.icon = icon
          if (portrait) entry.portrait = portrait
          else delete entry.portrait
          drawIcon()
        }, entry, kind === 'comic')
      })
      function drawIcon() {
        pic.replaceChildren(mascot(entry.icon, entry.portrait))
        pic.setAttribute('aria-label', 'Change sticker ' + (i + 1) + ', ' + (entry.portrait?.alt || entry.icon))
      }
      drawIcon()
      const content = sectionNode('div', 'entryFields')
      function field(label, prop) {
        const line = sectionNode('label', '', label + ' ' + (i + 1))
        const input = document.createElement('textarea')
        input.rows = 1
        input.maxLength = prop === 'back' ? 120 : 90
        input.required = true
        input.value = entry[prop]
        input.oninput = () => {
          entry[prop] = input.value
          fitWords(input)
        }
        line.append(input)
        content.append(line)
      }
      field(quiz ? 'Answer' : kind === 'cards' ? 'Front' : 'Panel', 'text')
      if (kind === 'cards') field('Back', 'back')
      if (quiz) {
        const right = sectionNode('label', 'correctChoice')
        const radio = document.createElement('input')
        radio.type = 'radio'
        radio.name = 'correct'
        radio.checked = draft.correct === i
        radio.setAttribute('aria-label', 'Mark answer ' + (i + 1) + ' correct')
        radio.onchange = () => {
          draft.correct = i
        }
        right.append(radio, 'Right answer')
        content.append(right)
      }
      const remove = button('×', () => {
        items.splice(i, 1)
        if (quiz) {
          if (draft.correct === i) draft.correct = 0
          else if (draft.correct > i) draft.correct--
        }
        rows()
        $('#entries').children[Math.min(i, items.length - 1)].querySelector('textarea').focus()
      })
      remove.disabled = items.length <= 2
      remove.setAttribute('aria-label', 'Remove ' + unit + ' ' + (i + 1))
      row.append(pic, content, remove)
      $('#entries').append(row)
      for (const el of row.querySelectorAll('textarea')) fitWords(el)
    })
  }
  rows()
  $('#moreEntries').textContent = '＋ Add ' + unit
  $('#moreEntries').onclick = () => {
    items.push({ icon: 'Star', text: '', ...(kind === 'cards' ? { back: '' } : {}) })
    rows()
    $('#entries').lastChild.querySelector('textarea').focus()
  }
  $('#sectionForm').onsubmit = (e) => {
    e.preventDefault()
    for (const el of dialog.querySelectorAll('[required]')) {
      if (!el.value.trim()) {
        el.value = ''
        el.reportValidity()
        return
      }
    }
    const creating = quiz && $('#prize').value === '+'
    if (quiz) {
      draft.question = $('#question').value
      draft.reply = $('#praise').value
      draft.page = creating ? uid() : $('#prize').value
    }
    begin()
    const sections = (page().sections ??= [])
    const index = pos ?? sections.length
    sections[index] = draft
    dialog.close()
    if (creating) {
      project.pages.push({
        id: draft.page,
        title: $('#prizeName').value.trim(),
        text: '',
        art: [],
        unlisted: true,
      })
      return writeNewPage(draft.page)
    }
    updateSections(index)
  }
  dialog.showModal()
  for (const el of dialog.querySelectorAll('textarea')) fitWords(el)
  dialog.scrollTop = 0
}
