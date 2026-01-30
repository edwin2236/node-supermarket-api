import 'dotenv/config'
import { defineConfig } from 'prisma/config'

const expand = (str: string | undefined) => {
  if (!str) return str
  return str.replace(/\$\{([}]+)\}/g, (_, key) => process.env[key] || '')
}
console.log('DATABASE_URL:', process.env.DATABASE_URL)

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: expand(process.env.DATABASE_URL),
  },
})
