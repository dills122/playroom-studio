// The editor and the offline visitor use the same interactive sections.
// Turning over a card or trying a quiz only changes this rendering.
const sectionNames = { comic: 'Comic strip', cards: 'Flip cards', quiz: 'Quiz' }
function sectionNode(tag, className, text) {
  const node = document.createElement(tag)
  node.className = className
  if (text != null) node.textContent = text
  return node
}
function mascot(icon, portrait) {
  const pic = sectionNode('span', 'mascot')
  if (portrait) {
    const image = new Image()
    image.src = portrait.src
    image.alt = portrait.alt
    pic.append(image)
    return pic
  }
  pic.innerHTML = sticker(icon)
  pic.setAttribute('role', 'img')
  pic.setAttribute('aria-label', icon)
  return pic
}
function comicPanel(item) {
  const panel = sectionNode('div', 'comicPanel')
  panel.append(sectionNode('span', 'bubble', item.text), mascot(item.icon, item.portrait))
  return panel
}
function flipCard(item) {
  const card = button('', () => {
    card.classList.add('flipped')
    show(!card.classList.contains('turned'))
  })
  card.className = 'flipCard'
  card.setAttribute('aria-live', 'polite')
  function show(back) {
    card.classList.toggle('turned', back)
    card.replaceChildren(
      mascot(item.icon),
      sectionNode('span', 'cardText', back ? item.back : item.text),
      sectionNode('span', 'flipHint', back ? '↶ Flip back' : '↷ Flip over')
    )
  }
  show(false)
  return card
}
function quizView(section, quiz, navigate) {
  const choices = sectionNode('div', 'answers')
  const result = sectionNode('div', 'quizResult')
  result.setAttribute('role', 'status')
  const prize = button('Open the next page →', () => navigate(quiz.page))
  prize.className = 'green'
  prize.hidden = true
  quiz.items.forEach((item, index) => {
    const b = button('', () => {
      const right = index === quiz.correct
      for (const el of choices.children) el.removeAttribute('data-answer')
      b.dataset.answer = right ? 'right' : 'wrong'
      result.textContent = right ? '✓ ' + (quiz.reply || 'You got it!') : 'Try another answer!'
      prize.hidden = !right || !quiz.page || !navigate
      if (!navigate && right && quiz.page) result.textContent += ' Try the link in Preview.'
      if (navigate) (prize.hidden ? result : prize).scrollIntoView({ block: 'nearest' })
    })
    b.append(mascot(item.icon), sectionNode('span', '', item.text))
    choices.append(b)
  })
  section.append(sectionNode('h2', '', quiz.question), choices, result, prize)
}
function renderSections(root, sections = [], navigate, editBar) {
  root.replaceChildren()
  sections.forEach((data, i) => {
    const section = sectionNode('section', 'pageSection ' + data.kind)
    section.setAttribute('aria-label', sectionNames[data.kind] + ' ' + (i + 1))
    if (editBar) section.append(editBar(i))
    if (data.kind === 'quiz') quizView(section, data, navigate)
    else {
      const row = sectionNode('div', 'panelRow')
      for (const entry of data.items)
        row.append(data.kind === 'comic' ? comicPanel(entry) : flipCard(entry))
      section.append(row)
    }
    root.append(section)
  })
}
