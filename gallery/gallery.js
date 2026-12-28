// Each paper theatre borrows its lead character from an editable picture.
const panels = {
  orbit: `
    <path fill="#6361c6" d="M-6 152 Q60 21 366 11V200H0Z"/>
    <g fill="none" stroke="#ffdf90" stroke-width="2" stroke-dasharray="6 7">
      <ellipse cx="179" cy="100" rx="187" ry="54" transform="rotate(-16 179 100)"/>
      <ellipse cx="170" cy="112" rx="153" ry="48" transform="rotate(16 170 112)"/>
    </g>
    <g stroke="#302a66" stroke-width="3" transform="translate(296 56) rotate(-28)">
      <circle r="29" fill="#fd9965"/>
      <path fill="#ffda5c" d="M-29-8C-81 4-34 21 36 9Q72-1 29-9L29-3Q58 4-21 4Q-54 3-29-2Z"/>
      <path fill="none" stroke="#fff1b1" stroke-linecap="round" d="M-15-15Q-10-23 3-22"/>
    </g>
    <circle cx="49" cy="112" r="17" fill="#82ddd5" stroke="#243263" stroke-width="3"/>
    <path d="M33 111Q50 119 65 107" stroke="#2198a3" stroke-width="5" fill="none"/>`,
  lift: `
    <path fill="#77afdf" stroke="#293e69" stroke-width="3" d="M-30 143L55 46L154 146L268 25L341 123L402 38V214H-20Z"/>
    <path fill="white" d="M16 94L55 49L103 97L66 79L55 97L43 76ZM219 79L268 28L304 76L278 62L264 80L246 63Z"/>
    <path fill="#d8f7fb" d="M0 120Q132 90 212 135Q304 83 360 98V216H0Z"/>
    <path d="M-20 23Q140 86 380 0" stroke="#382f55" stroke-width="3" fill="none"/>
    <g transform="translate(310 24) rotate(8)" stroke="#20274a" stroke-width="3">
     <path d="M0 -6V19M-9 0H9"/>
     <rect x="-20" y="16" width="40" height="36" fill="#ef535e" rx="10"/>
     <path fill="#fcf8c9" d="M-14 22H14V38H-14ZM0 22V38"/>
    </g>
    <path fill="#25768d" stroke="#293e69" stroke-width="2" d="M13 153L28 121H18L38 83L58 121H48L64 153ZM293 146L315 103H306L328 64L346 103H339L358 146Z"/>`,
  gears: `
    <g fill="none" stroke="#fdeabb" opacity=".64">
     <path stroke-width="7" d="M60 0V55Q60 68 73 68H330V0M20 185V134Q20 114 40 114H292V184"/>
     <path stroke-width="2" stroke-dasharray="4 4" d="M-6 86H360M80 0V200M306 0V200"/>
    </g>
    <g fill="#f99562" stroke="#6c3354" stroke-width="3">
    ${[
      [44, 107, 1],
      [309, 58, 0.95],
      [350, 139, 0.7],
    ]
      .map(
        ([x, y, s]) => `
    <g transform="translate(${x} ${y}) scale(${s}) rotate(15)">
     ${Array.from(
       { length: 10 },
       (_, i) => `<rect transform="rotate(${i * 36})" x="-8" y="-46" width="16" height="24" rx="3"/>`
     ).join('')}
     <circle r="34"/><circle r="24" fill="#ffce58"/><circle r="11" fill="#bf535d"/>
    </g>`
      )
      .join('')}
    </g>`,
  garden: `
    <circle cx="287" cy="38" r="49" fill="#fff4a4"/>
    <path fill="#92d765" d="M0 83Q75 51 162 124Q284 50 360 64V200H0Z"/>
    <path fill="#42ad72" d="M0 100Q105 79 177 142Q284 81 360 106V200H0Z"/>
    ${[
      [21, 154, -13],
      [53, 166, 12],
      [308, 152, -8],
      [333, 122, 15],
    ]
      .map(
        ([x, y, angle]) => `
      <g transform="translate(${x} ${y}) rotate(${angle})" stroke="#195952" stroke-width="3" fill="#58dd78">
       <path d="M0 0Q-42-12-32-66Q0-55 0 0Q7-75 44-74Q44-14 0 0Z"/>
       <path d="M-22-45L0 0L30-55" fill="none"/>
      </g>`
      )
      .join('')}`,
  hive: `
    <g stroke="#be632e" stroke-width="2" fill="#ffe267" opacity=".68">
      ${Array.from(
        { length: 32 },
        (_, i) =>
          `<path transform="translate(${(i % 8) * 50 + 24} ${
            Math.floor(i / 8) * 58 + (i % 2) * 29
          })" d="M0-27L23-13V13L0 27L-23 13V-13Z"/>`
      ).join('')}
    </g>
    <path d="M0 139C38 159 93 72 55 68S13 153 128 82M218 54C330 11 328 113 275 93S333 16 376 102" stroke="#602843" stroke-width="3.5" stroke-dasharray="5 6" fill="none"/>`,
  tree: `
    <path fill="#59e1c3" opacity=".6" d="M59 0H99L-21 176ZM165 0H296L99 200H43Z"/>
    <path d="M0 158Q65 82 225 149Q329 106 360 110V200H0Z" fill="#146ea4"/>
    <g stroke="#f68086" stroke-width="12" stroke-linecap="round" fill="none">
      <path d="M20 170Q64 110 42 68M51 105Q20 101 14 85M43 127Q78 127 83 88M303 160Q278 49 330 32M303 83Q272 83 278 60M309 126Q350 118 342 73"/>
    </g>
    <g stroke="white" fill="none" stroke-width="2"><circle cx="270" cy="18" r="8"/><circle cx="330" cy="66" r="12"/><circle cx="75" cy="59" r="9"/><circle cx="106" cy="22" r="6"/></g>`,
}
const player = $('#player')
const frame = $('iframe')
const remixURL = (key) => '../index.html#remix/' + key
for (const [key, { project, cover, hook }] of Object.entries(window.StudioCollection)) {
  const card = $('#card').content.firstElementChild.cloneNode(true)
  const name = title(project.pages[0])
  const handmade = project.starter === 'sketch'
  card.id = 'card-' + key
  const heading = card.querySelector('h3')
  heading.textContent = name
  card.querySelector('p').textContent = hook
  if (handmade) {
    const shortcut = document.createElement('a')
    shortcut.href = '#' + key
    shortcut.className = 'key'
    shortcut.textContent = name.split(' · ').at(-1)
    $('#quickGames').append(shortcut)
    const image = card.querySelector('.cover')
    const drawing = inkPreview(validate(project))
    if (project.sketch.paper === 'tall') drawing.classList.add('portrait')
    else drawing.setAttribute('preserveAspectRatio', 'xMidYMid slice')
    image.replaceChildren(drawing)
    image.after(heading)
    card.querySelector('.layout').remove()
  } else {
    const hero = project.pages.find((p) => p.id === cover[0]).art[cover[1]]
    card.querySelector('.starter').textContent = PlayroomStarters[project.starter].title
    card.querySelector('img').src = hero.src
    card.querySelector('.cover').insertAdjacentHTML(
      'afterbegin',
      `<svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${panels[key]}
      <path fill="#fff9cb" stroke="#35304c" stroke-width="1.8" stroke-linejoin="round"
        d="M261 80l4 13 10 4-10 3-4 14-3-14-11-3 11-4zM108 39l3 9 8 3-8 3-3 10-3-10-7-3 7-3zM331 116l2 7 7 2-7 3-2 8-2-8-6-3 6-2z"/>
      </svg>`
    )
    const layout = card.querySelector('.layout')
    layout.href = '../index.html#layout/' + key
    layout.setAttribute('aria-label', 'Move parts in a copy of ' + name)
  }
  const play = card.querySelector('.play')
  play.href = '#' + key
  play.setAttribute('aria-label', 'Play ' + name)
  const remix = card.querySelector('.remix')
  remix.href = remixURL(key)
  remix.setAttribute('aria-label', 'Remix ' + name)
  $(handmade ? '#scratchShelf' : '#shelf').append(card)
}

$('#loading').remove()
if (location.hash === '#scratch') $('#scratch').scrollIntoView()

function remixHere(key, page, pieces = []) {
  const home = page.id === 'home'
  const name = title(window.StudioCollection[key].project.pages[0])
  const make = $('#make')
  make.href = remixURL(key) + (home ? '' : '/' + page.id)
  if (pieces.length) make.href += '?placed=' + pieces.map((p) => p.join(',')).join('~')
  make.title = home ? 'Remix ' + name : 'Remix ' + name + ' starting on “' + title(page) + '”'
  make.setAttribute('aria-label', make.title)
}
function showProject() {
  const [key, id] = location.hash.slice(1).split('/')
  if (!Object.hasOwn(window.StudioCollection, key)) {
    if (player.open) player.close()
    return
  }
  const { project } = window.StudioCollection[key]
  const name = title(project.pages[0])
  const page = project.pages.find((q) => q.id === id) || project.pages[0]
  $('#playing').textContent = name
  remixHere(key, page)
  frame.title = 'Play ' + name
  frame.srcdoc = visitorFile(validate(project), page.id, key)
  if (!player.open) player.showModal()
}
$('#leave').onclick = () => player.close()
player.onclose = () => {
  if (player.open) return
  frame.removeAttribute('srcdoc')
  const key = location.hash.slice(1).split('/')[0]
  if (Object.hasOwn(window.StudioCollection, key)) {
    const section = window.StudioCollection[key].project.starter === 'sketch' ? '#scratch' : ''
    history.replaceState(null, '', location.href.split('#')[0] + section)
    const card = $('#card-' + key)
    card.scrollIntoView({ block: 'nearest' })
    card.querySelector('.play').focus({ preventScroll: true })
  }
}
window.addEventListener('message', (event) => {
  if (!player.open || event.source !== frame.contentWindow) return
  if (event.data === 'studio-exit-preview') return player.close()
  const key = location.hash.slice(1).split('/')[0]
  if (event.data?.gallery !== key || !Object.hasOwn(window.StudioCollection, key)) return
  const page = window.StudioCollection[key].project.pages.find((q) => q.id === event.data.page)
  if (page) remixHere(key, page, event.data.pieces)
})
window.addEventListener('hashchange', showProject)
showProject()
