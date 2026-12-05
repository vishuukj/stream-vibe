import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function threeuiBundlePlugin() {
  const emptyRawId = '\0threeui-empty-raw.js'

  return {
    name: 'threeui-bundle-resolver',
    enforce: 'pre',
    resolveId(source, importer) {
      if (!importer || !source.endsWith('.html?raw')) return null
      const cleanImporter = importer.split('?')[0]
      const relPath = source.slice(0, -4)
      const resolved = path.resolve(path.dirname(cleanImporter), relPath)
      if (!fs.existsSync(resolved)) {
        return emptyRawId
      }
      return null
    },
    load(id) {
      if (id === emptyRawId) {
        return 'export default "";'
      }
      return null
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [threeuiBundlePlugin(), react()],
  resolve: {
    alias: [
      {
        find: '@designcodeio/threeui/style.css',
        replacement: path.resolve(__dirname, 'src/shaders/threeui.css'),
      },
      {
        find: '@designcodeio/threeui',
        replacement: path.resolve(__dirname, 'src/shaders/shader-buttons/ShaderButtons.tsx'),
      },
    ],
  },
})
