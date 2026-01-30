import 'dotenv/config'

import { createApp } from './app'
import { env } from './core/config/env'
import { logger } from './core/lib/logger'

const app = createApp()

const server = app.listen(Number.parseInt(env.PORT, 10), env.HOST, () => {
  logger.info(`🚀 Server is running on http://${env.HOST}:${env.PORT}`)
  logger.info(`📝 Environment: ${env.NODE_ENV}`)
  logger.info(`🔗 API Prefix: ${env.API_PREFIX}`)
})

// Graceful shutdown
const shutdown = (signal: string) => {
  logger.info(`${signal} received. Shutting down gracefully...`)
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
}

process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))

export { app, server }
