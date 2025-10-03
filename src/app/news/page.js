"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NewsPage() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error fetching articles:", err));
  }, []);

  const timeAgo = (date) => {
    const now = new Date();
    const diff = Math.floor((now - new Date(date)) / 1000);
    if (diff < 1) return "baru saja";
    if (diff === 1) return "1 detik yang lalu";
    if (diff < 60) return `${diff} detik yang lalu`;
    if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} hari yang lalu`;
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-gray-400 via-gray-500 to-gray-400 bg-clip-text text-transparent">Kumpulan Berita</h1>

        {articles.length === 0 ? (
          <p className="text-center text-gray-300">Belum ada berita tersedia.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article, index) => (
              <motion.div
                key={article.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.2)" }}
                transition={{ duration: 0.3 }}
                className="backdrop-blur-md bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col gap-2 cursor-pointer hover:bg-white/10 transition-colors"
              >
                {article.image_url && <img src={`http://localhost:5000${article.image_url}`} alt={article.title} className="w-full h-32 md:h-40 object-cover rounded-lg mb-2" />}
                <h2 className="text-lg md:text-xl font-semibold">{article.title}</h2>
                <p className="text-gray-300 text-sm line-clamp-3">{article.content}</p>
                <p className="text-gray-400 text-xs mt-1">{timeAgo(article.created_at)}</p>

                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link
                    href={`/news/${article.id || index}`}
                    className="inline-block mt-3 px-4 py-1 bg-gradient-to-r from-yellow-500 via-gray-400 to-yellow-500 hover:from-gray-400 hover:via-gray-500 hover:to-gray-400 rounded-lg text-xs font-semibold text-white shadow-md transition-all duration-300"
                  >
                    Baca Selengkapnya→
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
