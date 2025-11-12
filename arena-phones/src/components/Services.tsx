import React from 'react'

const serviceData = [
  { id: 'screen', title: 'Screen Repair', desc: 'Same-day replacement with original screens.', price: 'From GHS 150' },
  { id: 'battery', title: 'Battery Replacement', desc: 'Genuine batteries with warranty.', price: 'From GHS 80' },
  { id: 'diagnostic', title: 'Diagnostics', desc: 'Free initial diagnostic in-store.', price: 'Free' }
]

export default function Services(){
  return (
    <section id="services" className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-4">Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {serviceData.map(s => (
          <div key={s.id} className="p-4 border rounded-lg">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-brand font-medium">{s.price}</div>
              <a href="#contact" className="text-sm underline">Book</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
