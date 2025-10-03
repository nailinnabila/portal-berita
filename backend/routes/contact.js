const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail", // bisa juga smtp lain
      auth: {
        user: "emailkamu@gmail.com", // ganti dengan email kamu
        pass: "passwordaplikasi", // gunakan App Password, bukan password biasa
      },
    });

    await transporter.sendMail({
      from: `"Portal Berita" <${email}>`,
      to: "emailkamu@gmail.com", // email tujuan (kamu)
      subject: `Pesan dari ${name}`,
      text: message,
      html: `<p><b>Nama:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Pesan:</b><br/>${message}</p>`,
    });

    res.status(200).json({ success: true, message: "Pesan berhasil dikirim!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Gagal mengirim pesan" });
  }
});

module.exports = router;
