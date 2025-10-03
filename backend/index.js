// backend/index.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const nodemailer = require("nodemailer"); // ✅ tambahkan
const articlesRoutes = require("./routes/articles");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ serving folder uploads agar gambar bisa diakses publik
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/articles", articlesRoutes);

// ✅ Route Contact Form
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Semua field wajib diisi." });
  }

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail", // bisa pakai SMTP lain
      auth: {
        user: "emailkamu@gmail.com", // ganti dengan email kamu
        pass: "app_password", // gunakan App Password (bukan password asli)
      },
    });

    await transporter.sendMail({
      from: `"Portal Berita" <${email}>`,
      to: "emailkamu@gmail.com", // tujuan (email kamu)
      subject: `Pesan baru dari ${name}`,
      html: `
        <p><b>Nama:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Pesan:</b><br/>${message}</p>
      `,
    });

    res.status(200).json({ success: true, message: "Pesan berhasil dikirim!" });
  } catch (err) {
    console.error("Email error:", err);
    res.status(500).json({ success: false, message: "Gagal mengirim pesan." });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
