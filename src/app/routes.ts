import { Router, type Router as RouterType } from 'express'
import productsRouter from './product/router'

export const router: RouterType = Router()

// Mount routes
router.use('/products', productsRouter)

export default router
