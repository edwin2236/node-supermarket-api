import path from 'node:path'
import winston from 'winston'
import { env } from '../config/env'

const { combine, timestamp, printf, colorize, errors, json } = winston.format

// Custom format for development (readable)
const devFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
  const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : ''
  return `${timestamp} [${level}]: ${stack || message}${metaStr}`
})

// Development configuration
const developmentConfig: winston.LoggerOptions = {
  level: 'debug',
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), errors({ stack: true }), json()),
  transports: [
    new winston.transports.Console({
      format: combine(colorize({ all: true }), timestamp({ format: 'HH:mm:ss' }), devFormat),
    }),
    // Error logs
    new winston.transports.File({
      filename: path.join('generated', 'logs', 'error.log'),
      level: 'error',
    }),
    // Combined logs
    new winston.transports.File({
      filename: path.join('generated', 'logs', 'combined.log'),
    }),
  ],
}

// Production configuration
const productionConfig: winston.LoggerOptions = {
  level: 'info',
  format: combine(timestamp(), errors({ stack: true }), json()),
  defaultMeta: {
    service: 'supermarket-api',
    version: env.npm_package_version || '1.0.0',
  },
  transports: [
    // Console transport (JSON for log aggregators)
    new winston.transports.Console(),
    // Error logs
    new winston.transports.File({
      filename: path.join('generated', 'logs', 'error.log'),
      level: 'error',
      maxsize: 5 * 1024 * 1024, // 5MB
      maxFiles: 5,
    }),
    // Combined logs
    new winston.transports.File({
      filename: path.join('generated', 'logs', 'combined.log'),
      maxsize: 5 * 1024 * 1024, // 5MB
      maxFiles: 5,
    }),
  ],
  // Don't exit on uncaught exceptions
  exitOnError: false,
}

// Test configuration (silent)
const testConfig: winston.LoggerOptions = {
  level: 'silent',
  silent: true,
  transports: [new winston.transports.Console()],
}

// Select configuration based on environment
const getConfig = (): winston.LoggerOptions => {
  switch (env.NODE_ENV) {
    case 'production':
      return productionConfig
    case 'test':
      return testConfig
    default:
      return developmentConfig
  }
}

// Create Winston logger instance
export const logger = winston.createLogger(getConfig())

export default logger
