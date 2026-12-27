import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync(file, 'utf8')
const theme = 'node_modules/playroom-theme/'
if (JSON.parse(read(theme + 'package.json')).version !== '0.13.0')
  throw Error('Run npm ci to restore Playroom 0.13.0')
const faces = ['fredoka-700', 'nunito-400', 'nunito-700'].map((key) => {
  const [family, weight] = key.split('-')
  const bytes = readFileSync('fonts/' + key + '.woff2')
  return `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${bytes.toString(
    'base64'
  )})}`
})
const notices = [
  'Playroom connected layout engine 0.13.0',
  read(theme + 'LICENSE'),
  'Sample Playroom illustrations and branding are separate from the MIT code. All rights reserved to the extent permitted by law. No trademark rights granted. Keep sample artwork private unless you have permission to distribute it.',
  read('fonts/fredoka-OFL.txt'),
  read('fonts/nunito-OFL.txt'),
].join('\n')
const blocks = {
  story: JSON.stringify(JSON.parse(read('examples/Midnight-Garden.playroom'))).replaceAll('<', '\\u003c'),
  runtime: [...faces, read(theme + 'dist/connected.css'), read('src/site.css')].join('\n'),
  engine: read(theme + 'dist/connected.js'),
  common: read('src/site.js'),
  notices,
}
writeFileSync(
  'index.html',
  read('src/index.html').replace(/@@(\w+)@@/g, (_, key) => blocks[key])
)
