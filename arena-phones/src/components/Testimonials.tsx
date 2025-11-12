import React from 'react'

const testimonials = [
  { id:1, name:'Kwame', text:'Fixed my screen same-day, original parts. Highly recommended!' },
  { id:2, name:'Afua', text:'Great service and friendly staff.' }
]

export default function Testimonials(){
  return (
    <section id="testimonials" className="max-w-5xl mx-auto px-4 py-10 bg-white">
      <h2 className="text-2xl font-semibold mb-4">What customers say</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {testimonials.map(t => (
          <blockquote key={t.id} className="p-4 border rounded-lg">
            <p className="text-gray-700">“{t.text}”</p>
            <footer className="mt-3 text-sm text-gray-500">— {t.name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
