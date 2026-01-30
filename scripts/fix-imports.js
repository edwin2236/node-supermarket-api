import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve(process.cwd(), 'dist')

function addExtensionToImports(dir) {
  if (!fs.existsSync(dir)) return

  const files = fs.readdirSync(dir)

  for (const file of files) {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory()) {
      addExtensionToImports(filePath)
    } else if (file.endsWith('.js')) {
      let content = fs.readFileSync(filePath, 'utf-8')
      let modified = false

      // Match:
      // 1. from '...' (e.g. import ... from '...', export ... from '...')
      // 2. import '...' (side-effect import)
      content = content.replace(
        /(from\s+['"])(['"]+)(['"])|(import\s+['"])(['"]+)(['"])/g,
        (match, p1, p2, p3, p4, p5, p6) => {
          const prefix = p1 || p4
          const importPath = p2 || p5
          const suffix = p3 || p6

          // Only touch relative imports
          if (!importPath.startsWith('.')) {
            return match
          }

          // Already has .js extension
          if (importPath.endsWith('.js')) {
            return match
          }

          const fullDir = path.dirname(filePath)
          const resolvedPath = path.resolve(fullDir, importPath)

          // Check if it's a file
          if (fs.existsSync(resolvedPath + '.js')) {
            modified = true
            return `${prefix}${importPath}.js${suffix}`
          }

          // Check if it's a directory with index.js
          if (fs.existsSync(path.join(resolvedPath, 'index.js'))) {
            modified = true
            return `${prefix}${importPath}/index.js${suffix}`
          }

          return match
        },
      )

      if (modified) {
        fs.writeFileSync(filePath, content)
      }
    }
  }
}

console.log('Fixing imports in dist...')
addExtensionToImports(distDir)
console.log('Imports fixed.')
