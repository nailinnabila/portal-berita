"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";

export default function EditArticlePage() {
  const router = useRouter();
  const { id } = useParams(); // ambil ID dari URL

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState(null); // untuk menampilkan gambar lama
  const [loading, setLoading] = useState(true);

  // ambil data artikel lama dari backend
  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:5000/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
        setCurrentImage(data.image_url); // tampilkan gambar lama
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal ambil data artikel:", err);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image); // ganti gambar jika ada

      const res = await fetch(`http://localhost:5000/api/articles/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        alert("Artikel berhasil diperbarui!");
        router.push("/add-article"); // kembali ke halaman admin
      } else {
        const text = await res.text();
        console.error("Gagal update artikel:", text);
      }
    } catch (err) {
      console.error("Error saat update:", err);
    }
  };

  if (loading) return <p className="text-white text-center mt-20">Memuat artikel...</p>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8 flex items-center justify-center">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="max-w-2xl w-full backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Edit Artikel</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Input Judul */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul Artikel"
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Input Isi Artikel */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Isi Artikel..."
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 h-32"
            required
          />

          {/* Tampilkan Gambar Lama */}
          {currentImage && !image && <img src={`http://localhost:5000${currentImage}`} alt="Gambar Lama" className="w-full h-40 object-cover rounded-lg" />}

          {/* Upload Gambar Baru */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm text-gray-300">Ganti Gambar (opsional)</label>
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
            {image && <img src={URL.createObjectURL(image)} alt="Preview Upload" className="w-full h-40 object-cover rounded-lg mt-2" />}
          </div>

          {/* Tombol Simpan */}
          <button type="submit" className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-blue-500 transition duration-300 shadow-lg hover:shadow-purple-500/50">
            Simpan Perubahan
          </button>
        </form>
      </motion.div>
    </main>
  );
}
