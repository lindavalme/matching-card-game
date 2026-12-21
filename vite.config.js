import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function listFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? listFiles(path) : [path]
  })
}

// After a build, tells public/sw.js which files to save for offline play and gives it a
// version, so a new build replaces the old saved copy.
function offlineSupport() {
  let outDir
  return {
    name: 'twinzy-offline-support',
    apply: 'build',
    configResolved(config) { outDir = resolve(config.root, config.build.outDir) },
    closeBundle() {
      const skip = new Set(['sw.js', 'og.png'])
      const found = listFiles(outDir)
        .map(path => ({ path, url: '/' + relative(outDir, path).split(sep).join('/') }))
        .filter(({ url }) => !skip.has(url.slice(1)) && !url.endsWith('.map'))
      const hash = createHash('sha1')
      found.forEach(({ path, url }) => hash.update(url).update(readFileSync(path)))
      const build = { version: hash.digest('hex').slice(0, 10), files: ['/', ...found.map(f => f.url)] }

      const swPath = join(outDir, 'sw.js')
      const sw = readFileSync(swPath, 'utf8')
      writeFileSync(swPath, sw.replace(/^self\.__BUILD__ = .*$/m, `self.__BUILD__ = ${JSON.stringify(build)}`))
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    offlineSupport(),
  ],
  server: {
    port: 5173,
  },
})
