// Post-build finalisation.
//
//   node scripts/finalize.mjs         → dist/app.html becomes dist/index.html
//   node scripts/finalize.mjs --root  → also publish the site at the repo root
//
// The repo root is what GitHub Pages serves when the deploy source is the
// branch root ("/"). Publishing wipes the previously published artifacts
// first so stale hashed bundles don't pile up.
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'

cpSync('dist/app.html', 'dist/index.html')

if (process.argv.includes('--root')) {
  for (const item of ['index.html', 'assets', 'img', 'favicon.svg']) {
    rmSync(item, { recursive: true, force: true })
  }
  cpSync('dist/index.html', 'index.html')
  cpSync('dist/assets', 'assets', { recursive: true })
  if (existsSync('dist/img')) cpSync('dist/img', 'img', { recursive: true })
  if (existsSync('dist/favicon.svg')) cpSync('dist/favicon.svg', 'favicon.svg')
  writeFileSync('.nojekyll', '')
  console.log('Published the site to the repo root.')
}
