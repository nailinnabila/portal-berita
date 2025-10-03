"use client";
import { useState, useEffect } from "react";

const images = [
  { src: "/icons/smk3.png", caption: "Menyambut seluruh peserta didik dengan semangat pendidikan yang berkualitas dan inovatif" },
  { src: "/icons/IMG.smk.webp", caption: "Welcome to SMKN 8 JEMBER" },
  { src: "/icons/guru.jpeg", caption: "Membimbing generasi muda menjadi pribadi berkarakter dan siap menghadapi tantangan masa depan." },
];

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto slide tiap 3 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-64 bg-gray-200 overflow-hidden flex flex-col justify-center items-center">
      <img src={images[current].src} alt={`Slide ${current}`} className="w-full h-64 object-contain transition-all duration-700 bg-black" />
      <p className="absolute bottom-2 bg-gray-700 text-white px-4 py-2 text-center text-sm">{images[current].caption}</p>

      {/* Tombol Prev & Next */}
      <button onClick={() => setCurrent((prev) => (prev - 1 + images.length) % images.length)} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
        ‹
      </button>
      <button onClick={() => setCurrent((prev) => (prev + 1) % images.length)} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
        ›
      </button>
    </div>
  );
}
