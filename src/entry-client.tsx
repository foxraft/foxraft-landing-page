import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './app'
import { pageForPath } from './lib/pages'
import { loadRoute } from './lib/router'
import './styles/index.css'

const root = document.getElementById('root')!
const route = await loadRoute(pageForPath(location.pathname))

// Built pages arrive with their content. `npm run dev` starts from an empty one.
if (root.firstElementChild) hydrateRoot(root, <App initial={route} />)
else {
  document.title = route.page.title
  createRoot(root).render(<App initial={route} />)
}
