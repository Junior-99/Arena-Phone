import React from 'react'

const testimonials = [
  { id:1, name:'Kwame', text:'Fixed my screen same-day with original parts. Highly recommended!' },
  { id:2, name:'Afua', text:'Friendly staff and easy installment plan.' }
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-4 py-12 bg-[#fff7f6]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">What customers say</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {testimonials.map(t => (
          <blockquote key={t.id} className="p-4 border rounded-lg bg-white">
            <p className="text-gray-700">“{t.text}”</p>
            <footer className="mt-3 text-sm text-gray-500">— {t.name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
