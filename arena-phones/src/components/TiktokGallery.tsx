import React from 'react'

export default function TikTokGallery(){
  // Replace the src with actual TikTok embed URLs or use the TikTok embed script
  return (
    <section id="tiktok" className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-4">Watch Us on TikTok</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="aspect-[9/16] bg-black/5 rounded overflow-hidden flex items-center justify-center">TikTok Video 1</div>
        <div className="aspect-[9/16] bg-black/5 rounded overflow-hidden flex items-center justify-center">TikTok Video 2</div>
      </div>

      <div className="mt-4">
<a
  href="https://www.tiktok.com/@arenaphonestore"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block px-3 py-2 bg-black text-white rounded"
>
  Follow @arenaphonestore
</a>
      </div>
    </section>
  )
}
