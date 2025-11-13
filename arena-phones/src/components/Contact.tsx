import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
          <p className="text-gray-700">
            Arena Phones — Your Authentic Mobile Phone Store. We’re here to assist with inquiries, repairs, and sales.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>
              <strong>Address:</strong> Circle Tip Toe Lane
            </p>
            <p>
              <strong>Phone:</strong> <a href="tel:+233554061345" className="text-red-600 hover:underline">+233 554 061 345</a>
            </p>
            <p>
              <strong>Hours:</strong> Mon–Sat 9:00–18:00
            </p>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
          >
            Get Directions
          </a>
        </div>

        {/* Contact Form */}
        <div>
          <form className="space-y-4 bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold text-gray-900">Send Us a Message</h3>
            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition"
              placeholder="Your Name"
            />
            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition"
              placeholder="Email or Phone"
            />
            <textarea
              className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition"
              placeholder="Your Message"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
