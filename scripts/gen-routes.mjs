import fs from 'node:fs'
import path from 'node:path'

const routes = path.resolve('src/routes')
const outputf = path.resolve('src/routes.generated.ts')

const files = fs.readdirSync(routes).filter((f) => f.endsWith('.ts'))

const imports = files.map((file, i) => {
  const name = file.replace('.ts', '')
  return `import r${i} from './routes/${name}'`
})

const mounts = files.map((file, i) => {
  const name = file.replace('.ts', '')
  return `  app.route('/${name}', r${i})`
})

const content = `
import type { Hono } from 'hono'
${imports.join('\n')}

export function registerRoutes(app: Hono) {
${mounts.join('\n')}
}
`

fs.writeFileSync(outputf, content)
