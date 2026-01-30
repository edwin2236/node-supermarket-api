import type { Router as RouterType } from 'express'
import { Router } from 'express'
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from './controllers/products.controller'

const router: RouterType = Router()

// GET /api/products - Get all products
router.get('/', getAllProducts)

// GET /api/products/:id - Get a single product by ID
router.get('/:id', getProductById)

// POST /api/products - Create a new product
router.post('/', createProduct)

// PUT /api/products/:id - Update a product
router.put('/:id', updateProduct)

// DELETE /api/products/:id - Delete a product
router.delete('/:id', deleteProduct)

export default router
