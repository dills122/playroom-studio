import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync(file, 'utf8')
const theme = 'node_modules/playroom-theme/'
if (JSON.parse(read(theme + 'package.json')).version !== '0.14.0')
  throw Error('Run npm ci to restore Playroom 0.14.0')
const faces = ['fredoka-700', 'nunito-400', 'nunito-700'].map((key) => {
  const [family, weight] = key.split('-')
  const bytes = readFileSync('fonts/' + key + '.woff2')
  return `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${bytes.toString(
    'base64'
  )})}`
})
const studioNotice = [
  'Playroom Studio — original code, stickers, artwork, stories and examples by the Studio project.',
  'Your own content is outside this license.',
  read('LICENSE'),
].join('\n')
const starterNotice =
  'Playroom starter artwork is separate from Studio and its MIT license. Playroom reserves rights to its illustrations and branding. Get permission before redistributing the starter artwork. No trademark rights are granted.'
const notices = [
  'Playroom connected layout engine 0.14.0',
  read(theme + 'LICENSE'),
  read('fonts/fredoka-OFL.txt'),
  read('fonts/nunito-OFL.txt'),
].join('\n')
const blocks = {
  ...Object.fromEntries(Object.entries({
    crown: 'Runaway-Crown', door: 'Secret-Door', story: 'Midnight-Garden', ferry: 'Frog-Ferry',
  }).map(([key, name]) => [
    key, JSON.stringify(JSON.parse(read('examples/' + name + '.playroom'))).replaceAll('<', '\\u003c'),
  ])),
  runtime: [
    ...faces,
    read(theme + 'dist/connected.css'),
    read('src/site.css'),
    read('src/play.css'),
    read('src/sections.css'),
  ].join('\n'),
  engine: read(theme + 'dist/connected.js'),
  parts: read('src/parts.js'),
  common: [read('src/site.js'), read('src/sketch.js'), read('src/play.js'), read('src/sections.js')].join('\n'),
  sketch: read('src/sketch-pad.html'),
  workshop: read('src/workshop.html'),
  studioNotice,
  starterNotice,
  notices,
}
function render(input, output) {
  writeFileSync(
    output,
    read(input).replace(/@@(\w+)@@/g, (_, key) => blocks[key])
  )
}
render('src/index.html', 'index.html')
render('src/gallery.html', 'gallery/index.html')

// Pack the regular project files for offline use. Browsers block fetch()
// from file URLs. Keep repeated pictures just once in the script.
const collection = JSON.parse(read('src/collection.json'))
const pictures = new Map()
for (const [key, entry] of Object.entries(collection)) {
  const project = JSON.parse(read('gallery/' + key + '.playroom'))
  if (project.starter === 'sketch') {
    if (entry.cover || project.pages[0].plain ||
        !(project.sketch.paths.length || project.sketch.nodes.some((n) => n.art)))
      throw Error('Draw a home page cover for ' + key)
  } else {
    const [id, index] = entry.cover
    if (project.starter !== key || !project.pages.find((page) => page.id === id)?.art[index]?.src)
      throw Error('Check the gallery cover for ' + key)
  }
  entry.project = project
  for (const page of project.pages) {
    for (const item of page.art) {
      if (item.kind !== 'Picture') continue
      if (!pictures.has(item.src)) pictures.set(item.src, pictures.size)
      item.src = pictures.get(item.src)
    }
  }
}
writeFileSync(
  'gallery/collection.js',
  `// Built from src/collection.json and gallery/*.playroom by npm run build.
{
  const pictures = ${JSON.stringify([...pictures.keys()])}
  window.StudioCollection = ${JSON.stringify(collection)}
  for (const { project } of Object.values(window.StudioCollection))
    for (const page of project.pages)
      for (const item of page.art)
        if (item.kind === 'Picture') item.src = pictures[item.src]
}
`
)
