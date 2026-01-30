/**
 * Environment variable configuration with type safety
 * Ensures all required environment variables are present at runtime
 */

import { z } from 'zod'

const expand = (str: string | undefined) => {
  if (!str) return str
  return str.replace(/\$\{([}]+)\}/g, (_, key) => process.env[key] || '')
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3000'),
  HOST: z.string().default('localhost'),
  DATABASE_URL: z.string(),
  API_PREFIX: z.string().default('/api/v1'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  npm_package_version: z.string().optional(),
})

// Parse and validate environment variables
const parseEnv = () => {
  try {
    const expandedEnv = Object.fromEntries(
      Object.entries(process.env).map(([key, value]) => [key, expand(value)]),
    )
    return envSchema.parse(expandedEnv)
  } catch (error) {
    process.stderr.write('❌ Invalid environment variables:\n')
    process.stderr.write(String(error))
    process.exit(1)
  }
}

export const env = parseEnv()

// Type-safe environment variables
export type Env = z.infer<typeof envSchema>
