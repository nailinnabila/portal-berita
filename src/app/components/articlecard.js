"use client";
import { useRouter } from "next/navigation";

export default function ArticleCard({ article }) {
  const router = useRouter();

  const handleDelete = () => {
    console.log("Hapus artikel:", article.id);
    // TODO: panggil API hapus artikel
  };

  const handleEdit = () => {
    router.push(`/edit-article/${article.id}`);
  };

  return (
    <div className="bg-neutral-900 p-4 rounded-2xl shadow-lg mt-4 flex justify-between items-center">
      <div>
        <h2 className="text-white text-lg font-bold">{article.title}</h2>
        <p className="text-neutral-400">{article.content}</p>
      </div>
      <div className="flex gap-2">
        <button onClick={handleDelete} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white">
          Hapus
        </button>
        <button onClick={handleEdit} className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white">
          Edit
        </button>
      </div>
    </div>
  );
}
