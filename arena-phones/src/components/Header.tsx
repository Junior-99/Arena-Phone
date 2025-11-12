import React from 'react'
import { FaTiktok } from 'react-icons/fa'

export default function Header(){
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-brand flex items-center justify-center text-white font-bold">AP</div>
          <div>
            <div className="text-lg font-semibold">Arena Phones</div>
            <div className="text-xs text-gray-500">Original 100% • Repairs & Sales</div>
          </div>
        </div>

        <nav className="hidden md:flex gap-4 items-center text-sm">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#products" className="hover:underline">Products</a>
          <a href="#tiktok" className="hover:underline">TikTok</a>
          <a href="#contact" className="hover:underline">Contact</a>
<a
  href="https://www.tiktok.com/@arenaphonestore"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-1 px-3 py-1 rounded-md bg-black text-white"
>
  <FaTiktok /> Follow
</a>

        </nav>
      </div>
    </header>
  )
}
