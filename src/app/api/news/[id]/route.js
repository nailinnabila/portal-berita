import { db } from "@/lib/db";

export async function GET(req, { params }) {
  try {
    const [rows] = await db.query("SELECT * FROM news WHERE id = ?", [params.id]);
    if (rows.length === 0) {
      return new Response(JSON.stringify({ error: "Berita tidak ditemukan" }), { status: 404 });
    }
    return new Response(JSON.stringify(rows[0]), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
