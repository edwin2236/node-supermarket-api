import type { Request, Response } from 'express'
import { logger } from '../../../core/lib/logger'
import { prisma } from '../../../core/lib/prisma'

interface ProductParams {
  id: string
}

export const getAllProducts = async (_req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
    })
    res.json(products)
  } catch (error) {
    logger.error('Error fetching products:', error)
    res.status(500).json({ error: 'Failed to fetch products' })
  }
}

export const getProductById = async (req: Request<ProductParams>, res: Response) => {
  try {
    const { id } = req.params
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    })

    if (!product) {
      res.status(404).json({ error: 'Product not found' })
      return
    }

    res.json(product)
  } catch (error) {
    logger.error('Error fetching product:', error)
    res.status(500).json({ error: 'Failed to fetch product' })
  }
}

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, sku, categoryId } = req.body

    if (!name || price === undefined || !sku) {
      res.status(400).json({ error: 'Name, price, and sku are required' })
      return
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: Number.parseFloat(price),
        stock: stock ? Number.parseInt(stock, 10) : 0,
        sku,
        categoryId: categoryId || null,
      },
      include: {
        category: true,
      },
    })

    res.status(201).json(product)
  } catch (error) {
    logger.error('Error creating product:', error)
    res.status(500).json({ error: 'Failed to create product' })
  }
}

export const updateProduct = async (req: Request<ProductParams>, res: Response) => {
  try {
    const { id } = req.params
    const { name, description, price, stock, sku, categoryId } = req.body

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    })

    if (!existingProduct) {
      res.status(404).json({ error: 'Product not found' })
      return
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(price !== undefined && { price: Number.parseFloat(price) }),
        ...(stock !== undefined && { stock: Number.parseInt(stock, 10) }),
        ...(sku !== undefined && { sku }),
        ...(categoryId !== undefined && {
          categoryId: categoryId || null,
        }),
      },
      include: {
        category: true,
      },
    })

    res.json(product)
  } catch (error) {
    logger.error('Error updating product:', error)
    res.status(500).json({ error: 'Failed to update product' })
  }
}

export const deleteProduct = async (req: Request<ProductParams>, res: Response) => {
  try {
    const { id } = req.params

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    })

    if (!existingProduct) {
      res.status(404).json({ error: 'Product not found' })
      return
    }

    await prisma.product.delete({
      where: { id },
    })

    res.status(204).send()
  } catch (error) {
    logger.error('Error deleting product:', error)
    res.status(500).json({ error: 'Failed to delete product' })
  }
}
