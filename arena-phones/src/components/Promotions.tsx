import React from 'react'

export default function Promotions(){
  return (
    <section id="promotions" className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Deals & Installments</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-4 rounded-xl border bg-gradient-to-r from-[#fff4eb] to-white">
          <h3 className="font-semibold">Buy on Installment</h3>
          <p className="text-sm text-gray-700 mt-2">
            Bring your Ghana Card, sign documents, pay <strong>40% upfront</strong>, then pay the remainder in monthly installments over a year.
          </p>
          <div className="mt-4">
            <a href="#contact" className="px-3 py-2 rounded bg-brand text-white">Start Installment</a>
          </div>
        </div>

        <div className="p-4 rounded-xl border">
          <h3 className="font-semibold">Limited Offers</h3>
          <p className="text-sm text-gray-700 mt-2">Seasonal discounts on selected iPhones and accessory bundles. Follow our TikTok for flash deals.</p>
          <div className="mt-4">
            <a href="https://www.tiktok.com/@arenaphonestore" target="_blank" rel="noopener noreferrer" className="px-3 py-2 rounded bg-black text-white">See TikTok Deals</a>
          </div>
        </div>
      </div>
    </section>
  )
}
