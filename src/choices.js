// Keep form values and change handlers in the existing selects. One shared
// picture chooser works inside the editor and its nested dialogs, even offline.
const choiceNames = {
  piece: 'Pick something on this page',
  actor: 'Which piece gets a play rule?',
  tapFirst: 'What comes first?',
  dropFirst: 'What comes first?',
  spotActor: 'What should land here?',
  spotPage: 'What happens next?',
  target: 'Where should it land?',
  which: 'Pick a button',
  newLink: 'Which button opens the page?',
  go: 'Where does this button go?',
  afterDrop: 'What happens next?',
  nearby: 'Where does it go?',
  prize: 'Where does the right answer lead?',
  artLink: 'What happens when you tap it?',
  workPart: 'What do you want to move?',
  wirePicture: 'Pick a picture',
  wireParent: 'What should this picture move with?',
}
const petalDirections = [
  'Right',
  'Lower right',
  'Bottom',
  'Lower left',
  'Upper left',
  'Top',
  'Upper right',
]
const choiceIcons = {
  words:
    '<path stroke-width="3.5" d="M2 31l8-23h3l8 23M5 23h13M26 17q10-3 10 5v9M36 23q-12-2-12 4t12 1"/>',
  planet:
    '<circle cx="20" cy="20" r="16" fill="var(--coral)"/><path d="M6 15q5-3 12 0t16 0M9 23q5-3 11 0t11-1"/><circle cx="14" cy="11" r="2" stroke="none" fill="white"/>',
  trail:
    '<path d="M5 30C5 1 33 9 23 20S4 13 36 12" stroke-dasharray="3 5"/><circle cx="5" cy="30" r="4" fill="var(--gold)"/><path d="M31 6l6 6-6 6"/>',
  tower:
    '<path fill="var(--gold)" d="M12 36l6-25h4l6 25Z"/><path d="M6 36h28M6 7h28"/><rect x="12" y="3" width="16" height="10" rx="3" fill="var(--sky)"/>',
  page: '<path fill="var(--white)" d="M8 3h16l9 9v25H8Z"/><path d="M24 3v10h9M14 21h13m-13 7h9"/>',
  add: '<circle cx="20" cy="20" r="16" fill="var(--mint)"/><path d="M20 11v18M11 20h18"/>',
  orbit:
    '<circle cx="20" cy="20" r="10" fill="var(--sky)"/><ellipse cx="20" cy="20" rx="19" ry="6" transform="rotate(-28 20 20)"/><circle cx="32" cy="9" r="4" fill="var(--gold)"/>',
  lift: '<path d="M2 12L38 3M20 8v8"/><rect x="8" y="15" width="24" height="21" rx="6" fill="var(--coral)"/><path fill="var(--white)" d="M13 20h14v8H13z"/>',
  tree: '<path d="M20 36V17m0 12L9 20m11 6l11-12"/><path fill="var(--mint)" d="M5 10q12 0 11 12Q3 22 5 10ZM35 4Q22 4 23 17Q37 17 35 4Z"/>',
  garden:
    '<path fill="var(--coral)" d="M5 17h30l-5 19H10Z"/><path d="M20 17V8"/><path fill="var(--mint)" d="M20 14Q6 15 7 5Q20 4 20 14Q19 2 32 3Q34 14 20 14Z"/>',
  hive: '<path fill="var(--gold)" d="M20 2l16 9v18l-16 9-16-9V11Z"/><path d="m20 9 10 6v10l-10 6-10-6V15Z"/>',
  gears:
    '<g fill="var(--purple)"><path d="M15 3h10v5l5 3 5-2 4 9-5 3v4l4 4-7 7-4-4-5 2v4h-9v-6l-4-3-5 1-3-9 6-2v-5l-3-4 7-6 4 4Z"/><circle fill="var(--white)" cx="20" cy="21" r="7"/></g>',
  still:
    '<path fill="var(--mint)" d="M5 32h30v5H5z"/><path d="M20 28V14m-7 7 7 7 7-7"/><circle cx="20" cy="7" r="4" fill="var(--gold)"/>',
  link: '<path d="M12 18l-5 5a8 8 0 0011 11l6-6m3-6 6-6A8 8 0 0022 5l-6 6m-2 15 12-12"/>',
  width: '<path d="M3 20h34M10 13l-7 7 7 7m20-14 7 7-7 7"/>',
  height: '<path d="M20 3v34M13 10l7-7 7 7M13 30l7 7 7-7"/>',
}
function flowerIcon(petal) {
  return (
    Array.from(
      { length: 7 },
      (_, i) =>
        '<circle transform="rotate(' +
        (360 * i) / 7 +
        ' 20 20)" cx="32" cy="20" r="6.6" fill="var(--' +
        (petal == null || i === +petal ? 'bloom' : 'white') +
        ')" stroke-width="' +
        (i === +petal ? 3 : 1.5) +
        '"/>'
    ).join('') +
    '<circle cx="20" cy="20" r="8" fill="var(--gold)"/><path d="M17 19v1m6-1v1m-5 3q2 2 4 0" stroke-width="1.6"/>'
  )
}
function choiceIcon(select, option) {
  const key = option.value,
    id = select.id
  const icon = document.createElement('span')
  icon.className = 'choiceIcon'
  icon.setAttribute('aria-hidden', 'true')
  let shape
  const piece = id === 'spotActor' && key === 'new' && select.dataset.sticker
    ? { kind: select.dataset.sticker }
    : id === 'spotActor' && key.startsWith('art:')
    ? page().art[+key.slice(4)]
    : ['wirePicture', 'piece', 'actor'].includes(id)
    ? page().art[+key]
    : id === 'target' && key.startsWith('index:')
    ? page().art[+key.slice(6)]
    : null
  if (piece && piece.kind !== 'Words') {
    if (piece.kind === 'Picture') {
      const img = new Image()
      img.alt = ''
      img.src = piece.src
      icon.append(img)
    } else icon.innerHTML = sticker(piece.kind)
    return icon
  }
  const cutout = id === 'spotActor' && key.startsWith('ink:')
  const code = key.replace(/^(button|ink):/, '')
  const isDrawing =
    cutout || ['workPart', 'which', 'newLink', 'wireParent', 'tapFirst', 'dropFirst'].includes(id) || key.startsWith('button:')
  const flower = code.match(/^(?:item|bloom)(\d)(?:petal(\d))?$/)
  if (piece) shape = choiceIcons.words
  else if (!key) shape = choiceIcons.still
  else if (key === '+') shape = choiceIcons.add
  else if (id === 'wireParent' && code === 'solar') shape = choiceIcons.planet
  else if (isDrawing && ['flight', 'trail'].includes(code)) shape = choiceIcons.trail
  else if (isDrawing && code.startsWith('tower')) shape = choiceIcons.tower
  else if (isDrawing && model().starter === 'garden' && flower) {
    const root = id === 'workPart' || id === 'wireParent' ? $('#workBoard') : $('#picture')
    const petal = root.querySelector('[data-layer="item' + flower[1] + 'petal0"] circle')
    icon.style.setProperty('--bloom', petal?.getAttribute('fill') || 'var(--coral)')
    shape = flowerIcon(flower[2])
  } else if (isDrawing && code === 'radiusx') shape = choiceIcons.width
  else if (isDrawing && code === 'radiusy') shape = choiceIcons.height
  else if (isDrawing) {
    // Only clone artwork already rendered by Connected, never project markup.
    const root = cutout ? $('#sketchScene') : id === 'workPart' || id === 'wireParent' ? $('#workBoard') : $('#picture')
    const layer = Array.from(root.querySelectorAll('[data-layer]')).find((l) => l.dataset.layer === code)
    const drawing = layer?.querySelector('svg')?.cloneNode(true)
    if (drawing && layer.style.width && (layer.hasAttribute('data-cutout') || drawing.querySelector('g'))) {
      // Connected draws a 24-unit symbol beside the button words. Show the
      // symbol at full size next to our own label, even for very wide buttons.
      const badge = drawing.querySelector('.pr-face + g')
      if (
        badge &&
        (drawing.querySelector('.pr-caption') ||
          (model().starter === 'gears' && badge.getAttribute('stroke-width') === '1.75'))
      ) {
        badge.removeAttribute('transform')
        drawing.replaceChildren(badge)
        drawing.setAttribute('viewBox', '-2 -2 28 28')
      } else {
        drawing.querySelectorAll('.pr-hit-ring,.pr-caption,.pr-readout').forEach((el) => el.remove())
        drawing.setAttribute(
          'viewBox',
          '0 0 ' + parseFloat(layer.style.width) + ' ' + parseFloat(layer.style.height)
        )
      }
      icon.append(drawing)
      return icon
    }
    shape = choiceIcons[model().starter] || choiceIcons.page
  } else shape = key === 'links' ? choiceIcons.link : choiceIcons.page
  // Icon paths above are local constants. Names supplied by makers always use textContent.
  icon.innerHTML =
    '<svg viewBox="0 0 40 40" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6" fill="none">' +
    shape +
    '</svg>'
  return icon
}
function choiceText(select, option, short = false) {
  const match = select.id === 'workPart' && option.value.match(/petal(\d)$/)
  if (match)
    return (short ? '' : option.parentElement.label + ' · ') + petalDirections[+match[1]] + ' petal'
  const text = option.text
  if (['piece', 'wirePicture', 'actor', 'target'].includes(select.id)) {
    const clean = text.replace(/^\d+ · /, '')
    // Keep the number when two items have the same name.
    if (!Array.from(select.options).some((o) => o !== option && o.text.replace(/^\d+ · /, '') === clean))
      return clean
  }
  return text
}
function choiceFace(node, select, option, text) {
  const label = document.createElement('span')
  label.className = 'choiceName'
  label.textContent = text
  node.replaceChildren()
  if (option) node.append(choiceIcon(select, option))
  node.append(label)
}
function updateChoice(select) {
  const trigger = select.nextElementSibling
  if (!trigger?.classList.contains('choose')) return
  const current = select.selectedOptions[0]
  const text = current ? choiceText(select, current) : 'No choices yet'
  choiceFace(trigger, select, current, text)
  trigger.setAttribute('aria-label', choiceNames[select.id] + ', ' + text)
  trigger.title = text
  trigger.disabled = select.disabled || !current || select.options.length === 1
  trigger.classList.toggle('oneChoice', !!current && select.options.length === 1)
}
function setupChoices() {
  const dialog = $('#choicesDialog'),
    list = $('#choiceList'),
    title = $('#choiceTitle'),
    back = $('#choiceBack')
  let active
  function choose(option) {
    const select = active
    dialog.close()
    if (option.selected) return
    select.value = option.value
    select.dispatchEvent(new Event('change', { bubbles: true }))
    updateChoice(select)
  }
  function show(group) {
    const select = active
    const flowers = Array.from(select.querySelectorAll('optgroup'))
    const grouped = flowers.length > 0 && !group
    const options = group
      ? [...group.children]
      : grouped
      ? Array.from(select.children)
      : Array.from(select.options)
    title.textContent = group
      ? 'Which part of ' + group.label + '?'
      : grouped
      ? 'Pick a flower or the pot'
      : choiceNames[select.id]
    back.hidden = !group
    list.replaceChildren()
    for (const option of options) {
      const branch = option.tagName === 'OPTGROUP'
      const value = branch ? option.firstElementChild : option
      const label = branch
        ? option.label
        : group && value === group.firstElementChild
        ? 'Whole flower'
        : choiceText(select, value, !!group)
      const b = button('', () => (branch ? show(option) : choose(value)))
      b.className = 'choiceItem'
      choiceFace(b, select, value, label)
      if (branch) b.dataset.flower = value.value
      else b.dataset.pick = value.value
      b.setAttribute(
        'aria-pressed',
        branch ? option.contains(select.selectedOptions[0]) : value.selected
      )
      b.disabled = option.disabled
      list.append(b)
    }
    dialog.classList.toggle('manyChoices', options.length > 4)
    const current = list.querySelector('[aria-pressed=true]') || list.firstElementChild
    // Give the browser the same focus target when it restores a nested dialog.
    if (!dialog.open) {
      current.autofocus = true
      dialog.showModal()
    }
    current?.focus({ preventScroll: true })
    list.scrollTop = 0
    current?.scrollIntoView({ block: 'nearest' })
  }
  for (const select of document.querySelectorAll('select:not(#workSize)')) {
    const trigger = button('', () => {
      active = select
      dialog.dataset.theme = page().theme || project.theme
      show(null)
    })
    trigger.className = 'choose'
    trigger.id = select.id + 'Choice'
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-controls', 'choicesDialog')
    select.classList.add('choiceSource')
    for (const label of Array.from(select.labels)) label.htmlFor = trigger.id
    select.after(trigger)
    select.addEventListener('change', () => updateChoice(select))
  }
  $('#choiceClose').onclick = () => dialog.close()
  back.onclick = () => show(null)
  dialog.addEventListener('cancel', (e) => {
    if (!back.hidden) {
      e.preventDefault()
      show(null)
    }
  })
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close()
  })
  dialog.addEventListener('keydown', (e) => {
    e.stopPropagation()
    const i = Array.from(list.children).indexOf(e.target)
    if (i < 0) return
    const cols = getComputedStyle(list).gridTemplateColumns.split(' ').length
    const next = {
      ArrowLeft: i - 1,
      ArrowRight: i + 1,
      ArrowUp: i - cols,
      ArrowDown: i + cols,
      Home: 0,
      End: list.childElementCount - 1,
    }[e.key]
    if (next != null) {
      e.preventDefault()
      list.children[clamp(next, 0, list.childElementCount - 1)]?.focus()
    }
  })
}
setupChoices()
