import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const types = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  md: 'text/plain',
  woff2: 'font/woff2',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  zip: 'application/zip',
  png: 'image/png',
  txt: 'text/plain',
  playroom: 'application/octet-stream',
}
const port = Number(process.env.PORT || 4178)
createServer(async (req, res) => {
  try {
    let path = new URL(req.url, 'http://localhost').pathname
    if (path.endsWith('/')) path += 'index.html'
    const type = types[path.split('.').pop()]
    if (!type || !/^\/(index\.html|(src|research|research\/checks|fonts|examples|gallery|media|learn|learn\/pilot)\/[\w.-]+)$/.test(path)) throw Error()
    const data = await readFile(new URL('.' + path, import.meta.url))
    res
      .writeHead(200, {
        'Content-Type': type + (type.startsWith('text/') ? '; charset=utf-8' : ''),
        'Cache-Control': 'no-store',
      })
      .end(data)
  } catch {
    res.writeHead(404).end('Page not found')
  }
}).listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port + '/'))
