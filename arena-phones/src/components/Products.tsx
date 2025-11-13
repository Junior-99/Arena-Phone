import React, { useEffect, useState } from 'react'

type Product = {
  id: string
  title: string
  desc: string
  price: string
  images: string[]
}

const products: Product[] = [
  {
    id: 'iphone',
    title: 'iPhone',
    desc: 'Original iPhones in every color — brand new and pre-owned. Pay in installments and get Apple warranty assurance.',
    price: 'From GHS 3,000',
    images: [
      '/src/assets/iphone_16__drr03yfz644m_large.jpg',
      '/src/assets/oamsfd.jpg',
      '/src/assets/kans.jpg',
    ],
  },
  {
    id: 'samsung',
    title: 'Samsung',
    desc: 'Experience high-end performance with Samsung Galaxy and Note series. Pay in installments and pick your favorite color.',
    price: 'From GHS 3,500',
    images: [
      '/src/assets/galaxy-s24-ultra-highlights-color-titanium-orange-back-mo.jpg',
      '/src/assets/jaifasn.jpg',
      '/src/assets/africa-en-galaxy-s25-s938-534322-sm-s938bztoafb-544984576.jpg',
    ],
  },
  {
    id: 'applewatch',
    title: 'Apple Watch',
    desc: 'Stay connected and track your fitness with the latest Apple Watch models. Installment payment available.',
    price: 'From GHS 500',
    images: [
      '/src/assets/s-l1200.jpg',
      '/src/assets/iasn.jpg',
      '/src/assets/rBVaE2L26M6AXnAzAATEP8_pZGw074.jpg'
    ],
  },
  {
    id: 'macbook',
    title: 'MacBook',
    desc: 'Lightweight, powerful, and elegant. Perfect for work or school — pay in flexible installments.',
    price: 'From GHS 4,000',
    images: [
      '/src/assets/40x-Apple-MacBook-Air-Pro-Laptops-2015–2020-Grade-B-C-Job-Lot-Wholesale.jpg',
      '/src/assets/img-0579-500x500.webp',
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    desc: 'PlayStation 4 and 5, gaming pads, and accessories — all available at unbeatable prices.',
    price: 'From GHS 500',
    images: [
      '/src/assets/ps5-slim.webp',
      '/src/assets/maxresdefault.jpg',
      '/src/assets/maosf.jpg',
    ],
  },
  {
    id: 'audio',
    title: 'Audio & Accessories',
    desc: 'Premium sound gear: AirPods, Bluetooth speakers, and original Apple chargers & cables.',
    price: 'From GHS 100',
    images: [
      '/src/assets/maxresdefault (1).jpg',
      '/src/assets/b295e45c97e349adb24088e000cd840a.jpg',
    ],
  },
]

export default function Products() {
  return (
    <section
      id="products"
      className="max-w-6xl mx-auto px-4 py-12 bg-[#fff7f6] rounded-tl-3xl rounded-tr-3xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Products & Accessories</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % product.images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [product.images.length])

  return (
    <div
      className="group relative p-4 bg-white border rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image carousel */}
      <div className="relative h-48 mb-3 overflow-hidden rounded-lg">
        <img
          src={product.images[index]}
          alt={product.title}
          className="w-full h-full object-cover transition-opacity duration-700"
        />
        {/* Manual selectors */}
<div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
  {product.images.map((_, i) => (
    <button
      key={i}
      onClick={() => setIndex(i)}
      aria-label={`Show image ${i + 1} for ${product.title}`}
      title={`Show image ${i + 1}`}
      className={`w-2.5 h-2.5 rounded-full ${
        i === index ? 'bg-brand' : 'bg-gray-300'
      }`}
    ></button>
  ))}
</div>

      </div>

      <div className="font-semibold text-gray-900 group-hover:text-brand transition-colors">
        {product.title}
      </div>
      <p className="text-sm text-gray-600 mt-1 leading-snug">
        {product.desc}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-brand font-bold">{product.price}</div>
        <a
          href="#contact"
          className="px-3 py-2 rounded bg-brand text-white text-sm hover:bg-black transition-colors"
        >
          Inquire
        </a>
      </div>
    </div>
  )
}
