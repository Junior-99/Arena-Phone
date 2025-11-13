import React, { useRef, useState } from "react";

const videos = [
  {
    id: 1,
    src: "/src/assets/WhatsApp Video 2025-11-13 at 10.29.39_a999f59c.mp4",
    caption: "Promotion video",
  },
  {
    id: 2,
    src: "/src/assets/WhatsApp Video 2025-11-13 at 10.29.39_a67e406b.mp4",
    caption: "Installment deals",
  },
  {
    id: 3,
    src: "/src/assets/WhatsApp Video 2025-11-13 at 10.29.35_a96be197.mp4",
    caption: "Preowned Iphone 15 🔥",
  },
  {
    id: 4,
    src: "/src/assets/WhatsApp Video 2025-11-13 at 10.29.34_29478db0.mp4",
    caption: "Costumer Review after Unboxing",
  },
];

export default function TikTokGallery() {
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  const handlePlayToggle = (id: number) => {
    const vid = videoRefs.current[id];
    if (!vid) return;

    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <section
      id="tiktok"
      className="max-w-6xl mx-auto px-4 py-16 bg-gradient-to-br from-white via-[#fff5f5] to-[#fff0f0] rounded-t-3xl"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Watch Us on TikTok</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((v) => (
          <div
            key={v.id}
            className="relative rounded-xl overflow-hidden shadow-md bg-gray-100"
            onMouseEnter={() => setHoveredVideo(v.id)}
            onMouseLeave={() => setHoveredVideo(null)}
          >
            <video
              ref={(el: HTMLVideoElement | null) => {
                videoRefs.current[v.id] = el;
              }}
              className="w-full h-full object-cover"
              loop
              playsInline
              preload="metadata"
              controls={false} // hide default controls
            >
              <source src={v.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Play overlay: show only on hover */}
            {hoveredVideo === v.id && (
              <button
                onClick={() => handlePlayToggle(v.id)}
                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-3xl hover:bg-black/60 transition"
              >
                {videoRefs.current[v.id]?.paused ? "▶" : "❚❚"}
              </button>
            )}

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/30 p-3">
              <p className="text-white text-sm">{v.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href="https://www.tiktok.com/@arenaphonestore"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
          Follow @arenaphonestore
        </a>
      </div>
    </section>
  );
}
