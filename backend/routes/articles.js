const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");

// Setup multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});
const upload = multer({ storage });

// GET semua artikel
router.get("/", (req, res) => {
  const sql = "SELECT * FROM articles ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET artikel by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM articles WHERE id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Article not found" });
    res.json(results[0]);
  });
});

// POST tambah artikel
router.post("/", upload.single("image"), (req, res) => {
  try {
    const title = req.body.title;
    const content = req.body.content;
    const image_url = req.file ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}` : null;

    if (!title || !content) {
      return res.status(400).json({ error: "Title dan content harus diisi" });
    }

    const sql = "INSERT INTO articles (title, content, image_url, created_at) VALUES (?, ?, ?, NOW())";

    db.query(sql, [title, content, image_url], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: result.insertId,
        title,
        content,
        image_url,
        createdAt: new Date(),
        message: "✅ Article added",
      });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// UPDATE artikel by ID
router.put("/:id", upload.single("image"), (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const image_url = req.file ? `/uploads/${req.file.filename}` : null;

  if (!title || !content) {
    return res.status(400).json({ error: "Title dan content harus diisi" });
  }

  // cek apakah ingin update gambar
  let sql, params;
  if (image_url) {
    sql = "UPDATE articles SET title=?, content=?, image_url=? WHERE id=?";
    params = [title, content, image_url, id];
  } else {
    sql = "UPDATE articles SET title=?, content=? WHERE id=?";
    params = [title, content, id];
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "✅ Artikel berhasil diperbarui" });
  });
});

// DELETE artikel (kalau belum ada, tambahin juga di sini)
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM articles WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json({ message: "✅ Article deleted" });
  });
});

module.exports = router;
