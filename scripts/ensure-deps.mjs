// Runs before every build. If a host starts the build without installing
// packages first, install them here from the lockfile instead of failing.
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const needed = ['next', 'react', 'react-dom', 'motion', 'tailwindcss', '@tailwindcss/postcss', 'typescript']
const missing = needed.filter((name) => !existsSync(new URL(`../node_modules/${name}/package.json`, import.meta.url)))

if (missing.length) {
  console.log(`Installing packages first (missing: ${missing.join(', ')})`)
  execSync('npm ci --include=dev', { stdio: 'inherit', cwd: new URL('..', import.meta.url) })
}
