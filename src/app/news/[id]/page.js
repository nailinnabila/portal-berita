"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import styles from "./page.module.css";

export default function NewsDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => console.error("Error fetching article:", err));
  }, [id]);

  if (!article) return <p className="text-white p-8">Loading...</p>;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8 flex justify-center">
      <article className={`${styles.articleContainer} max-w-3xl w-full`}>
        {/* Judul */}
        <h1 className={`${styles.articleTitle} text-3xl font-bold text-center`}>{article.title}</h1>

        {/* Tanggal */}
        <p className={`${styles.articleDate} text-gray-400 text-sm text-center`}>
          {new Date(article.created_at).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

        {/* Gambar */}
        {article.image_url && <img src={`http://localhost:5000${article.image_url}`} alt={article.title} className={styles.articleImage} />}

        {/* Isi Konten */}
        <div className={styles.articleContent}>
          <p>{article.content}</p>
        </div>
      </article>
    </main>
  );
}
