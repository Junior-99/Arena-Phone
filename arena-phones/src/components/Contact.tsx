import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-semibold mb-4">Contact & Location</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-700">Address: Arena Shopping — Accra (example)</p>
          <p className="text-sm text-gray-700 mt-2">Phone: <a href="tel:+233000000000" className="text-brand">+233 0XX XXX XXXX</a></p>
          <p className="text-sm text-gray-700 mt-2">Hours: Mon–Sat 9:00–18:00</p>

          <div className="mt-4">
<a
  href="https://maps.google.com"
  target="_blank"
  rel="noopener noreferrer"
  className="px-3 py-2 rounded bg-brand text-white"
>
  Get Directions
</a>
          </div>
        </div>

        <div>
          <form className="space-y-3">
            <input className="w-full border rounded px-3 py-2" placeholder="Your name" />
            <input className="w-full border rounded px-3 py-2" placeholder="Phone or email" />
            <textarea className="w-full border rounded px-3 py-2" placeholder="Message (issue / inquiry)"></textarea>
            <button type="submit" className="px-4 py-2 bg-brand text-white rounded">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
