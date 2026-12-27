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
}
function showEmptyBoard() {
  const empty = !hasDrawing() && !page().art.length
  const quick = empty && !home() && !page().sections?.length
  $('#empty').hidden = !empty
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
$('#trySections').onclick = () => $('#preview').click()
function moreTools() {
  const drawing = $('#extras [data-add=drawing]')
  drawing.hidden = home()
  drawing.lastChild.textContent = page().drawing ? 'Change drawing' : 'Moving drawing'
  $('#extras').showModal()
}
for (const id of ['moreSections', 'homeExtras', 'addToPage']) $('#' + id).onclick = moreTools

let drawingPreviews
function chooseDrawing() {
  const list = $('#drawingList')
  $('#hidePicture').hidden = !hasDrawing()
  $('#drawings').showModal()
  drawingPreviews ??= buildShelf(list, selectDrawing)
  for (const preview of drawingPreviews) preview.refresh()
  for (const b of list.querySelectorAll('button.pick'))
    b.setAttribute('aria-pressed', hasDrawing() && b.dataset.scene === model().starter)
  const selected = list.querySelector('.pick[aria-pressed=true]') || list.querySelector('.pick')
  selected.focus({ preventScroll: true })
  $('#drawings').scrollTop = 0
}
function selectDrawing(key) {
  const old = page().drawing
  if (!old || old.starter === key) return applyDrawing(key)
  $('#changeNote').textContent =
    'Switch to ' +
    PlayroomStarters[key].title +
    '? Your pieces and activities stay. The old drawing’s moves, button links, pins and drop targets will go away. You can undo this.'
  $('#swap').onclick = () => {
    $('#switchDrawing').close()
    applyDrawing(key)
  }
  $('#switchDrawing').showModal()
}
$('#hidePicture').onclick = () => applyDrawing('')
function applyDrawing(key) {
  $('#drawings').close()
  const here = page()
  if (hasDrawing() && here.drawing?.starter === key) return
  begin()
  here.plain = !key
  if (key && here.drawing?.starter !== key) {
    for (const a of here.art) {
      if (a.pin) {
        const { x, y } = picturePosition(a, map?.report)
        Object.assign(a, { x, y })
        delete a.pin
      }
      if (a.target?.startsWith('button:')) {
        delete a.target
        delete a.play
        delete a.message
        a.page = ''
      }
    }
    here.drawing = freshDrawing(key)
  }
  turn(pageId)
  save()
  $(key ? '#arrange' : '#quickStart:not([hidden]) button, #addToPage:not([hidden])').focus()
  if (key) $('#paper').scrollIntoView({ block: 'nearest' })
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
  const remove = button('Remove', () => {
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
        $('#iconList').replaceChildren()
        for (const icon of Object.keys(stamps)) {
          const pick = button('', () => {
            entry.icon = icon
            drawIcon()
            $('#icons').close()
          })
          pick.setAttribute('aria-label', icon)
          pick.setAttribute('aria-pressed', entry.icon === icon)
          pick.innerHTML = sticker(icon)
          $('#iconList').append(pick)
        }
        $('#icons').showModal()
        $('#iconList [aria-pressed=true]').focus()
      })
      function drawIcon() {
        pic.innerHTML = sticker(entry.icon)
        pic.setAttribute('aria-label', 'Change sticker ' + (i + 1) + ', ' + entry.icon)
      }
      drawIcon()
      const content = sectionNode('div', 'entryFields')
      function field(label, prop) {
        const line = sectionNode('label', '', label + ' ' + (i + 1))
        const input = document.createElement('input')
        input.maxLength = prop === 'back' ? 120 : 90
        input.required = true
        input.value = entry[prop]
        input.oninput = () => {
          entry[prop] = input.value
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
        $('#entries').children[Math.min(i, items.length - 1)].querySelector('input').focus()
      })
      remove.disabled = items.length <= 2
      remove.setAttribute('aria-label', 'Remove ' + unit + ' ' + (i + 1))
      row.append(pic, content, remove)
      $('#entries').append(row)
    })
  }
  rows()
  $('#moreEntries').textContent = '＋ Add ' + unit
  $('#moreEntries').onclick = () => {
    items.push({ icon: 'Star', text: '', ...(kind === 'cards' ? { back: '' } : {}) })
    rows()
    $('#entries').lastChild.querySelector('input').focus()
  }
  $('#sectionForm').onsubmit = (e) => {
    e.preventDefault()
    for (const el of dialog.querySelectorAll('input[required]')) {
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
  dialog.scrollTop = 0
}
