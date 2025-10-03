"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AddArticlePage() {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [, setTick] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  // cek role user
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role && role === "admin") {
      setIsAdmin(true);
    } else if (role && role !== "admin") {
      router.push("/news");
    } else {
      router.push("/login");
    }
  }, [router]);

  // load artikel dari backend
  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error fetch articles:", err));
  }, []);

  // auto update waktu setiap detik
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  // simpan artikel ke backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      const res = await fetch("http://localhost:5000/api/articles", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const saved = await res.json();
        setArticles([saved, ...articles]);

        // reset form
        setTitle("");
        setContent("");
        setImage(null);
      } else {
        console.error("Gagal menyimpan artikel:", res.status);
      }
    } catch (err) {
      console.error("Error saat simpan:", err);
    }
  };

  // hapus artikel
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/articles/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setArticles(articles.filter((a) => a.id !== id));
      }
    } catch (err) {
      console.error("Gagal hapus artikel:", err);
    }
  };

  // format waktu
  const timeAgo = (date) => {
    if (!date) return "";
    const now = new Date();
    const parsed = new Date(date);
    if (isNaN(parsed)) return "";
    const diff = Math.floor((now - parsed) / 1000);

    if (diff < 1) return "baru saja";
    if (diff === 1) return "1 detik yang lalu";
    if (diff < 60) return `${diff} detik yang lalu`;
    if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} hari yang lalu`;
    return parsed.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (!isAdmin) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Form Tambah Artikel */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl shadow-2xl space-y-4"
        >
          <h2 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Tambah Artikel</h2>

          <input
            type="text"
            placeholder="Judul Artikel"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            placeholder="Isi Artikel"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            rows="4"
            required
          />

          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Unggah Gambar (opsional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="block w-full text-sm text-gray-300 
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-gradient-to-r file:from-pink-500 file:to-purple-600
                file:text-white hover:file:from-purple-600 hover:file:to-pink-500
                transition duration-300 shadow-md hover:shadow-pink-500/40"
            />
          </div>

          {image && <img src={URL.createObjectURL(image)} alt="Preview Upload" className="w-full h-40 object-cover rounded-lg mt-2" />}

          <button type="submit" className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 transition duration-300 shadow-lg hover:shadow-purple-500/50">
            Simpan Artikel
          </button>
        </motion.form>

        {/* List Artikel */}
        <section className="space-y-4">
          {articles.length === 0 ? (
            <p className="text-center text-gray-400">Belum ada artikel ditambahkan.</p>
          ) : (
            articles.map((article) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-2xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <p className="text-gray-400 text-xs mb-1">{timeAgo(article.created_at || article.createdAt)}</p>
                  <h3 className="text-xl font-bold">{article.title}</h3>
                  <p className="text-gray-300 text-sm mt-2">{article.content}</p>
                </div>

                {article.image_url && <img src={`http://localhost:5000${article.image_url}`} alt={article.title} className="w-full md:w-32 h-40 md:h-20 object-cover rounded-md" />}

                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 hover:from-pink-600 hover:to-red-500 transition duration-300 text-white shadow-md hover:shadow-red-500/40"
                  >
                    Hapus
                  </button>
                  <button
                    onClick={() => router.push(`/edit-article/${article.id}`)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 hover:from-teal-600 hover:to-green-500 transition duration-300 text-white shadow-md hover:shadow-green-500/40"
                  >
                    Edit
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
