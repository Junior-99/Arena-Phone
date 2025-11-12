import React from 'react'

export default function Hero(){
  return (
    <section id="home" className="relative h-[60vh] sm:h-[55vh] md:h-[60vh] flex items-end">
      <div className="absolute inset-0">
        {/* Replace with a looped muted background video or an image */}
        <div className="w-full h-full bg-gradient-to-r from-gray-900/30 to-transparent"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-12 relative z-10">
        <div className="bg-white/90 rounded-2xl p-6 md:p-10 shadow-lg">
          <h1 className="text-3xl md:text-4xl font-extrabold">Arena Phones</h1>
          <p className="mt-2 text-gray-700">Same-day repairs • Original 100% parts • Friendly, local service</p>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a href="#services" className="px-4 py-2 rounded-md bg-brand text-white font-semibold text-center">Book a Repair</a>
            <a href="#products" className="px-4 py-2 rounded-md border border-gray-300 text-center">See Deals</a>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            <span>Quick clip for video: </span><span className="font-medium">00:00 – Hero (Show repair timelapse)</span>
          </div>
        </div>
      </div>
    </section>
  )
}
