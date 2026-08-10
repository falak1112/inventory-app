const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Clear existing
  await prisma.transaction.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()

  const cat1 = await prisma.category.create({ data: { name: 'Electronics' } })
  const cat2 = await prisma.category.create({ data: { name: 'Office' } })

  const p1 = await prisma.product.create({
    data: { name: 'Wireless Mouse', sku: 'MOUSE-001', price: 12.5, quantity: 50, categoryId: cat1.id }
  })
  const p2 = await prisma.product.create({
    data: { name: 'Keyboard', sku: 'KEY-001', price: 20.0, quantity: 30, categoryId: cat1.id }
  })
  const p3 = await prisma.product.create({
    data: { name: 'Notepad', sku: 'NOTE-001', price: 2.0, quantity: 100, categoryId: cat2.id }
  })

  await prisma.transaction.createMany({
    data: [
      { productId: p1.id, type: 'IN', qty: 50, note: 'Initial stock' },
      { productId: p2.id, type: 'IN', qty: 30, note: 'Initial stock' },
      { productId: p3.id, type: 'IN', qty: 100, note: 'Initial stock' }
    ]
  })

  console.log('Seed data created.')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
