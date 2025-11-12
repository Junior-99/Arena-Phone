import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import Promotions from './components/Promotions'
import TikTokGallery from './components/TiktokGallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>
        <Hero />
        <section id="about" className="max-w-5xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-semibold mb-2">About Arena Phones</h2>
          <p className="text-sm text-gray-700">
            Neighborhood phone experts — same-day repairs, original parts, and friendly service.
          </p>
        </section>

        <Services />
        <Products />
        <Promotions />
        <TikTokGallery />
        <Testimonials />
        <Contact />
      </main>

      <footer className="bg-gray-50 border-t mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} Arena Phones — Original 100% • Follow us @arenaphonestore
        </div>
      </footer>
    </div>
  )
}
