import React from 'react'
import { Wrench, BatteryCharging, Search, ShieldCheck } from 'lucide-react'

const services = [
  { 
    id: 'screen', 
    title: 'Screen Repair', 
    desc: 'Same-day original screen replacement for iPhones, Samsungs, and more.', 
    price: 'From GHS 150',
    icon: <Wrench className="w-8 h-8 text-orange-500" />
  },
  { 
    id: 'battery', 
    title: 'Battery Replacement', 
    desc: 'Replace weak or damaged batteries with genuine parts under warranty.', 
    price: 'From GHS 80',
    icon: <BatteryCharging className="w-8 h-8 text-orange-500" />
  },
  { 
    id: 'diagnostic', 
    title: 'Free Diagnostics', 
    desc: 'We’ll inspect and identify issues before any repair — completely free.', 
    price: 'Free',
    icon: <Search className="w-8 h-8 text-orange-500" />
  },
  { 
    id: 'warranty', 
    title: 'Warranty Support', 
    desc: 'Enjoy service warranties on all genuine repairs and replacements.', 
    price: 'Included',
    icon: <ShieldCheck className="w-8 h-8 text-orange-500" />
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-16 bg-gradient-to-b from-[#fff7f6] to-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Our Services</h2>
          <p className="text-gray-600 mt-2">Professional phone care, trusted by hundreds every month.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(s => (
            <div 
              key={s.id} 
              className="group relative bg-white/90 backdrop-blur-sm border border-orange-100 rounded-2xl shadow-sm p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-center">{s.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{s.desc}</p>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="text-orange-600 font-bold">{s.price}</div>
                <a 
                  href="#contact" 
                  className="px-3 py-1.5 bg-orange-500 text-white text-sm rounded-md font-medium hover:bg-orange-600 transition-all"
                  title={`Book ${s.title}`}
                >
                  Book
                </a>
              </div>

              {/* Subtle glow hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-orange-100/0 group-hover:bg-orange-100/30 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
