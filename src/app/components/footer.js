"use client";

import { FaPhone, FaHome, FaEnvelope, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#243b7c] text-white py-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Kiri - Logo + Nama Sekolah */}
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <img src="/icons/LOGO_SMK.png" alt="Logo SMKN 8 Jember" className="w-14 h-14" />
          <div>
            <h2 className="text-lg font-bold">SMKN 8 JEMBER</h2>
            <p className="text-sm text-gray-200">SMK Negeri 8 Jember! Bisa dan Hebat</p>
          </div>
        </div>

        {/* Tengah - Kontak */}
        <div className="flex flex-col md:flex-row md:items-center md:space-x-8 text-sm mb-4 md:mb-0">
          <div className="flex items-center space-x-2">
            <FaPhone className="text-white" />
            <span>(0336)444112</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-white" />
            <span>smknegeri08jember@gmail.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaHome className="text-white" />
            <span>Jl. Pelita no 27 Sidomekar - Semboro - Jember</span>
          </div>
        </div>

        {/* Kanan - Sosial Media */}
        <div className="flex space-x-4 text-2xl">
          <a href="https://www.instagram.com/smkn8_official?igsh=dnhyeno0dmNkdjY5" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition">
            <FaInstagram />
          </a>
          <a href="https://youtube.com/@smkn8jemberofficial?si=Rs_8J1YgaWBO6zQq" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">
            <FaYoutube />
          </a>
          <a href="https://www.tiktok.com/@smkn.8.jember.off?_t=ZS-90F7M6Bjqa1&_r=1" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition">
            <FaTiktok />
          </a>
        </div>
      </div>
    </footer>
  );
}
