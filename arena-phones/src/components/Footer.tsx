import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Arena Phones — Your Authentic Mobile Phone Store</div>
        <div>
          <a href="https://www.tiktok.com/@arenaphonestore" target="_blank" rel="noopener noreferrer" className="underline">TikTok</a>
        </div>
      </div>
    </footer>
  )
}
