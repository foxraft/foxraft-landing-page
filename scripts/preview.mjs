// Serves dist/ the way a static host does: exact files, folder index pages, 404.html for the rest.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const root = new URL('../dist', import.meta.url).pathname
const port = Number(process.env.PORT ?? 4320)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' }

createServer((request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname))
  let file = join(root, path)
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return response.writeHead(301, { Location: `${path}/` }).end()
    file = join(file, 'index.html')
  }
  const found = existsSync(file)
  if (!found) file = join(root, '404.html')
  const type = types[extname(file)] ?? 'application/octet-stream'
  // Browsers ask for video in pieces.
  const range = found && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '')
  if (range) {
    const { size } = statSync(file)
    const start = Number(range[1])
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    if (start > end) return response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end()
    response.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 })
    return createReadStream(file, { start, end }).pipe(response)
  }
  response.writeHead(found ? 200 : 404, { 'Content-Type': type, 'Accept-Ranges': 'bytes' })
  createReadStream(file).pipe(response)
}).listen(port, () => console.log(`http://localhost:${port}`))
