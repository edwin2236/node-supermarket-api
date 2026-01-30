import cors from 'cors'
import express, { type Express, type Request, type Response } from 'express'
import helmet from 'helmet'
import { router } from './routes'
import { env } from '../core/config/env'
import { errorHandler, notFoundHandler } from '../core/middlewares/errorHandler'

export function createApp(): Express {
  const app = express()

  // Security middleware
  app.use(helmet())
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  )

  // Body parsing middleware
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  // Health check endpoint
  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: env.NODE_ENV,
    })
  })

  // Routes
  app.use(env.API_PREFIX, router)

  // Error handling
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}

export default createApp
