import { useEffect, useState } from 'react'

type Product = {
  id: number
  name: string
  sku: string
  quantity: number
  price: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => setProducts(data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow rounded p-6">
        <h1 className="text-2xl font-semibold mb-4">Inventory Dashboard</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="mb-4">
              <strong>Total SKUs:</strong> {products.length}
              {' • '}
              <strong>Total quantity:</strong> {products.reduce((s, p) => s + p.quantity, 0)}
            </div>

            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Name</th>
                  <th className="py-2">SKU</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2">Price</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b">
                    <td className="py-2">{p.name}</td>
                    <td className="py-2">{p.sku}</td>
                    <td className="py-2">{p.quantity}</td>
                    <td className="py-2">${p.price.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  )
}
