import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = Number(req.query.id)
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' })

  if (req.method === 'GET') {
    const product = await prisma.product.findUnique({ where: { id }, include: { transactions: true, category: true } })
    return res.status(200).json(product)
  }

  if (req.method === 'PUT') {
    const { name, sku, price, quantity, categoryId } = req.body
    try {
      const existing = await prisma.product.findUnique({ where: { id } })
      if (!existing) return res.status(404).json({ error: 'Not found' })

      // If quantity changed, record transaction
      const qtyDelta = Number(quantity) - existing.quantity
      if (qtyDelta !== 0) {
        await prisma.transaction.create({
          data: {
            productId: id,
            type: qtyDelta > 0 ? 'IN' : 'OUT',
            qty: Math.abs(qtyDelta),
            note: 'Quantity adjustment via API'
          }
        })
      }

      const updated = await prisma.product.update({
        where: { id },
        data: {
          name,
          sku,
          price: Number(price),
          quantity: Number(quantity),
          categoryId
        }
      })
      return res.status(200).json(updated)
    } catch (err: any) {
      return res.status(400).json({ error: err.message })
    }
  }

  if (req.method === 'DELETE') {
    await prisma.product.delete({ where: { id } })
    return res.status(204).end()
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
