"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { motion } from "framer-motion";

const extracurriculars = [
  {
    title: "Pramuka",
    description: "Mengembangkan karakter dan kepemimpinan",
    content: "Ekstrakurikuler Pramuka untuk mengembangkan karakter, kemandirian, kepemimpinan, dan kemampuan bekerja sama melalui berbagai kegiatan outdoor.",
    img: "/icons/pramuka.jpg",
    coach: "Bpk. Sumardiono, S.Pd.",
  },
  {
    title: "Bola Volly",
    description: "Membangun tim dan sportivitas",
    content: "Ekstrakurikuler voli untuk melatih kerja sama tim, strategi permainan, ketangkasan, dan kekuatan fisik siswa.",
    img: "/icons/volly.jpg",
    coach: "Bpk. Ali Muhtar, S.Pd.",
  },
  {
    title: "Futsal",
    description: "Melatih kebugaran dan kerjasama tim",
    content: "Ekstrakurikuler futsal untuk meningkatkan kebugaran fisik, teknik permainan, kerja sama tim, dan sportivitas.",
    img: "/icons/futsal.jpg",
    coach: "Bpk. Yanuar Rizal Putra Utama, S.Pd.",
  },
  {
    title: "Pencak Organisasi",
    description: "Melatih kemampuan bela diri dan kompetisi",
    content: "Ekstrakurikuler pencak silat untuk melatih teknik, ketangkasan, strategi, dan persiapan mengikuti perlombaan atau kompetisi tingkat sekolah maupun daerah.",
    img: "/icons/po.jpg",
    coach: "Bpk. Sugiyanto.",
  },
  {
    title: "PSHT",
    description: "Organisasi pencak silat terbesar di Indonesia",
    content: "Ekstrakurikuler PSHT untuk melatih kemampuan bela diri, kedisiplinan, teknik pencak silat, dan persiapan kompetisi antar anggota di tingkat sekolah maupun wilayah.",
    img: "/icons/psht.jpg",
    coach: "Bpk. Komaryono",
  },
  {
    title: "Seni Musik",
    description: "Melatih seni menulis indah",
    content: "Ekstrakurikuler seni musik untuk mengasah bakat bermusik, kemampuan bermain alat musik, dan ekspresi seni.",
    img: "/icons/musik.jpg",
    coach: "Bpk. A.W. Hendro Puguh W,S.Sn.",
  },
  {
    title: "Remaja Masjid",
    description: "Mengekspresikan kreativitas visual",
    content: "Ekstrakurikuler remaja masjid untuk menanamkan nilai agama, kepemimpinan, dan kegiatan sosial di lingkungan sekolah.",
    img: "/icons/remas.jpg",
    coach: "Bpk. Ahmad Fauzi Abdillah, S.Pd.I.",
  },
  {
    title: "Hadrah",
    description: "Disiplin dan pertahanan diri",
    content: "Ekstrakurikuler hadrah untuk melatih disiplin, kemampuan bernyanyi bersama, dan kerja sama dalam grup musik tradisional.",
    img: "/icons/hadrah.jpg",
    coach: "Ibu. Nanda Nur Ekowanti, M.Pd.I.",
  },
  {
    title: "UKS dan PMR",
    description: "Latihan keterampilan medis dasar",
    content: "Ekstrakurikuler UKS dan PMR untuk membangun kepedulian, kesehatan, serta keterampilan pertolongan pertama bagi siswa.",
    img: "/icons/pmr.jpg",
    coach: "Ibu. Ely Indrawati, S.Pd.",
  },
  {
    title: "Paskibra",
    description: "Kerjasama tim dan kekuatan fisik",
    content: "Ekstrakurikuler paskibra untuk melatih kedisiplinan, fisik, dan kerja sama tim dalam pengibaran bendera.",
    img: "/icons/paskibra.jpg",
    coach: "Bpk. Yanuar Rizal Putra Utama, S.Pd.",
  },
  {
    title: "Sepak Bola",
    description: "Melatih teknik dan kerjasama tim",
    content: "Ekstrakurikuler sepak bola untuk meningkatkan teknik, strategi permainan, kerja sama tim, dan sportivitas siswa.",
    img: "/icons/sepakbola.jpg",
    coach: "Joko Subiantoro, S.T.",
  },
  {
    title: "Seni Tari",
    description: "Mengembangkan ekspresi dan koordinasi",
    content: "Ekstrakurikuler seni tari untuk melatih ekspresi tubuh, ritme, koordinasi, dan kerjasama kelompok.",
    img: "/icons/tari.jpg",
    coach: "Koni Kunariyono",
  },
  {
    title: "Pramuka Wajib",
    description: "Pengembangan karakter dan disiplin",
    content: "Ekstrakurikuler Pramuka Wajib untuk membangun disiplin, kepemimpinan, dan kemampuan bekerja sama siswa melalui kegiatan rutin.",
    img: "/icons/pramuka2.jpg",
    coach: "Devangga Sukma",
  },
  {
    title: "Jurnalistik",
    description: "Mengasah kemampuan menulis dan meliput",
    content: "Ekstrakurikuler Jurnalistik untuk melatih keterampilan menulis berita, wawancara, fotografi dokumentasi, dan publikasi artikel di media sekolah.",
    img: "/icons/jurnalistik.jpg",
    coach: "Abdul Manan, S.Si.",
  },
];

export default function ExtracurricularPage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particleCount = 130;
    const maxDistance = 130;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: Math.random() * 2 + 1,
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "gold";
      ctx.strokeStyle = "rgba(255,215,0,0.3)";
      ctx.lineWidth = 0.8;

      // gambar garis penghubung
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // gambar partikel
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black p-8 overflow-hidden">
      {/* Partikel */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full"></canvas>

      {/* Konten */}
      <div className="relative z-10 max-w-7xl mx-auto pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {extracurriculars.map((ekstra, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Card
                className="relative h-full overflow-hidden group border border-transparent shadow-lg 
                hover:shadow-2xl transition-all duration-500 rounded-2xl bg-white"
              >
                {/* Efek garis berkilau */}
                <div
                  className="absolute inset-0 rounded-2xl border-2 border-white
                  before:absolute before:inset-0 before:rounded-2xl 
                  before:border-2 before:border-transparent 
                  before:bg-gradient-to-r before:from-gray-400 before:via-yellow-200 before:to-gray-400 
                  before:opacity-0 group-hover:before:opacity-100 
                  before:animate-pulse pointer-events-none transition-colors duration-500"
                ></div>

                <div className="relative aspect-video overflow-hidden">
                  <img src={ekstra.img} alt={ekstra.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                <CardHeader className="p-6 relative z-10">
                  <CardTitle className="text-xl font-bold text-sky-600">{ekstra.title}</CardTitle>
                  <CardDescription className="text-gray-700">{ekstra.description}</CardDescription>
                </CardHeader>

                <CardContent className="px-6 pb-6 relative z-10">
                  <p className="text-sm text-gray-700 leading-relaxed">{ekstra.content}</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <Badge variant="outline" className="w-fit">
                      👨‍🏫 {ekstra.coach}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
