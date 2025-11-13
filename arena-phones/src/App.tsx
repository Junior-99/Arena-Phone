import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import Promotions from './components/Promotions'
import TikTokGallery from './components/TiktokGallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen text-gray-900 bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Products />
        <Promotions />
        <TikTokGallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
