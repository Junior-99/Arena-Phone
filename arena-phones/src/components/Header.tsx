import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo & branding */}
        <div className="flex items-center gap-3">
          {/* Logo: gradient background, rounded, subtle shadow */}
          <div className="h-12 w-12 rounded-md bg-gradient-to-tr from-red-600 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
            AP
          </div>
          <div className="leading-tight">
            <div className="text-lg font-semibold text-gray-900">Arena Phones</div>
            <div className="text-xs text-gray-500">Your Authentic Mobile Phone Store</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6 items-center text-sm font-medium text-gray-700">
          <a href="#services" className="hover:text-red-600 transition-colors">Services</a>
          <a href="#products" className="hover:text-red-600 transition-colors">Products</a>
          <a href="#promotions" className="hover:text-red-600 transition-colors">Deals</a>
          <a href="#tiktok" className="hover:text-red-600 transition-colors">TikTok</a>
          <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
          <a
            href="https://www.tiktok.com/@arenaphonestore"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-4 py-2 rounded-md bg-red-600 text-white text-sm font-semibold shadow hover:bg-red-700 transition"
          >
            Follow @arenaphonestore
          </a>
        </nav>
      </div>
    </header>
  );
}
