import React from 'react'

const products = [
  { id: 'p1', name: 'iPhone 12 - 64GB', price: 'GHS 1,600' },
  { id: 'p2', name: 'Samsung A53 - 128GB', price: 'GHS 1,200' },
  { id: 'p3', name: 'Original Charger', price: 'GHS 60' },
]

export default function Products(){
  return (
    <section id="products" className="max-w-5xl mx-auto px-4 py-10 bg-gray-50">
      <h2 className="text-2xl font-semibold mb-4">Products & Accessories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="p-4 bg-white border rounded-lg">
            <div className="h-44 bg-gray-100 rounded mb-3 flex items-center justify-center text-gray-400">Product Image</div>
            <div className="font-medium">{p.name}</div>
            <div className="text-sm text-brand font-bold mt-1">{p.price}</div>
            <div className="mt-3">
              <a href="#contact" className="px-3 py-2 inline-block rounded bg-brand text-white text-sm">Inquire</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
