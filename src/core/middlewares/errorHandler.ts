import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env'
import { logger } from '../lib/logger'

export interface AppError extends Error {
  statusCode?: number
  status?: string
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const statusCode = err.statusCode || 500
  const status = err.status || 'error'

  logger.error(`[Error] ${err.message}`, { stack: err.stack })

  res.status(statusCode).json({
    status,
    message: err.message || 'Internal Server Error',
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction): void => {
  const error: AppError = new Error(`Not Found - ${req.originalUrl}`)
  error.statusCode = 404
  error.status = 'fail'
  next(error)
}

export const createError = (message: string, statusCode: number): AppError => {
  const error: AppError = new Error(message)
  error.statusCode = statusCode
  error.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error'
  return error
}
