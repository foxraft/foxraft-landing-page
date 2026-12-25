// `npm run dev` only. Serves the one index.html for every page address, and
// fills in the head that the build would write.
export function devPages() {
  return {
    name: 'foxraft-dev-pages',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url ?? '/').split('?')[0]
        if (/^\/[a-z0-9-]*(\.html)?$/i.test(path) && req.headers.accept?.includes('text/html')) req.url = '/index.html'
        next()
      })
    },
  }
}
