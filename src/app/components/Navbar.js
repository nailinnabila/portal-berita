"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const r = localStorage.getItem("role");
      setRole(r);
    }
  }, []);

  return (
    <header className="bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] text-white shadow sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-xl font-bold">Portal Berita</h1>

        <nav>
          <ul className="flex items-center space-x-6">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/news">News</Link>
            </li>
            <li className="relative group">
              <button className="hover:text-gray-300">Gallery ▼</button>
              <ul className="absolute left-0 mt-2 hidden group-hover:block bg-blue-800 rounded shadow-lg w-56 z-50">
                <li>
                  <Link href="/gallery/kompetensi" className="block px-4 py-2 hover:bg-blue-700">
                    Kompetensi Keahlian
                  </Link>
                </li>
                <li>
                  <Link href="/gallery/ekstrakurikuler" className="block px-4 py-2 hover:bg-blue-700">
                    Ekstrakurikuler
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>

            {role === "admin" && (
              <>
                <li>
                  <Link href="/add-article">Add Article</Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
