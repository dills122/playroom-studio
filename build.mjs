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
const notices = [
  'Playroom connected layout engine 0.14.0',
  read(theme + 'LICENSE'),
  'Sample Playroom illustrations and branding are separate from the MIT code. All rights reserved to the extent permitted by law. No trademark rights granted. Keep sample artwork private unless you have permission to distribute it.',
  read('fonts/fredoka-OFL.txt'),
  read('fonts/nunito-OFL.txt'),
].join('\n')
const blocks = {
  story: JSON.stringify(JSON.parse(read('examples/Midnight-Garden.playroom'))).replaceAll('<', '\\u003c'),
  runtime: [
    ...faces,
    read(theme + 'dist/connected.css'),
    read('src/site.css'),
    read('src/play.css'),
  ].join('\n'),
  engine: read(theme + 'dist/connected.js'),
  common: [read('src/parts.js'), read('src/site.js'), read('src/play.js')].join('\n'),
  workshop: read('src/workshop.html'),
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
  const [id, index] = entry.cover
  if (project.starter !== key || !project.pages.find((page) => page.id === id)?.art[index]?.src)
    throw Error('Check the gallery cover for ' + key)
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
