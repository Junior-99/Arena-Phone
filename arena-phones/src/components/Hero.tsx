import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="relative h-[60vh] flex items-end overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/src/assets/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Subtle gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/80 via-[#fff7f2]/80 to-[#fff0f0]/70" />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 pb-14 relative z-10">
        <div className="bg-white/95 rounded-2xl p-6 md:p-10 shadow-2xl">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold" data-timestamp="00:00">
                Arena Phones
              </h1>
              <p className="mt-2 text-gray-700">
                Your Authentic Mobile Phone Store — Same-day repairs, original parts, and flexible installment plans.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a href="#services" className="px-4 py-2 rounded-md bg-brand text-white font-semibold">
                  Book Repair
                </a>
                <a href="#products" className="px-4 py-2 rounded-md border border-gray-200">
                  Shop Products
                </a>
                <a href="#contact" className="px-4 py-2 rounded-md bg-brand-light text-black">
                  Installment Info
                </a>
              </div>
            </div>

            {/* Logo area */}
            <div className="mt-6 md:mt-0 md:w-1/3 flex items-center justify-center">
              <img
                src="/src/assets/WhatsApp Image 2025-11-13 at 10.08.46_ac47238b.jpg"
                alt="Arena Phones Logo"
                className="h-40 md:h-48 object-contain drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
