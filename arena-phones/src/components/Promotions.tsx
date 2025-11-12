import React from 'react'

export default function Promotions(){
  return (
    <section id="promotions" className="max-w-5xl mx-auto px-4 py-8">
      <div className="p-4 rounded-lg bg-gradient-to-r from-yellow-50 to-white border">
        <h3 className="font-semibold">Current Offer</h3>
        <p className="text-sm text-gray-700 mt-1">This week: 15% off screens when you mention our TikTok video.</p>
        <div className="mt-3">
          <a href="#contact" className="inline-block px-3 py-2 bg-brand rounded text-white text-sm">Claim Offer</a>
        </div>
      </div>
    </section>
  )
}
