import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { id: 'asc' }
    })
    return res.status(200).json(products)
  }

  if (req.method === 'POST') {
    const { name, sku, price = 0, quantity = 0, categoryId } = req.body
    try {
      const product = await prisma.product.create({
        data: { name, sku, price: Number(price), quantity: Number(quantity), categoryId }
      })
      if (quantity > 0) {
        await prisma.transaction.create({
          data: { productId: product.id, type: 'IN', qty: Number(quantity), note: 'Initial stock' }
        })
      }
      return res.status(201).json(product)
    } catch (err: any) {
      return res.status(400).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
