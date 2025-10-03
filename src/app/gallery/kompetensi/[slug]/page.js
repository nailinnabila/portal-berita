"use client";
import { useParams } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./kompetensi.module.css"; // pastikan di folder yang sama

export default function KompetensiDetail() {
  const { slug } = useParams();
  const canvasRef = useRef(null);
  const data = {
    rpl: {
      title: "Rekayasa Perangkat Lunak (RPL)",
      description: `Konsentrasi Keahlian Rekayasa Perangkat Lunak (RPL) adalah salah satu kompetensi keahlian dalam bidang Teknologi Komputer dan Informatika yang secara khusus mempelajari tentang pemrograman komputer. Lulusan RPL dewasa ini sangat dibutuhkan untuk menjawab banyaknya kebutuhan industri bagi ketersediaan tenaga Teknisi dalam bidang pengembangan software. Beberapa ruang lingkup pekerjaan di bidang RPL adalah Software Developer, Game Development, Software Tester, Software Engineering , Software Analis dan Integrator, Konsultan IT dan Programmer.

Jurusan RPL adalah sebuah jurusan yang mempelajari dan mendalami semua cara-cara pengembangan perangkat lunak termasuk pembuatan, pemeliharaan, manajemen organisasi pengembangan perangkat lunak dan manajemen kualitas.

Dengan memanfaatkan kemampuan, kompetensi, pengalaman dan berbagai peluang yang ada, lulusan Program Keahlian Rekayasa Perangkat Lunak diharapkan akan bisa menjadi :

1. Web Application Programmer
2. Database Programmer
3. Interfacing Programmer
4. Mobile Application Programmer (Android)
5. Desktop Application Programmer
6. Phyton Programmer
7. Game Programmer
8. Hardware and Software Technicians
9. IT Support and IT Staff
10. Pekerjaan-pekerjaan lainnya yang berbasis komputer`,
      youtube: "https://www.youtube.com/embed/ZTmp69uUaC0",
    },
    tkj: {
      title: "Teknik Komputer & Jaringan (TKJ)",
      description: `Teknik Komputer & Jaringan (TKJ) merupakan salah satu program keahlian di SMKN 8 Jember yang bergerak di bidang Teknologi Informasi dan Komunikasi. Jurusan TKJ adalah suatu jurusan yang terdapat di SMK yang mempelajari seluk – beluk dunia komputer dan jaringan komputer, seperti cara instalasi Sistem Operasi, menangani masalah pada PC, memperbaiki PC, menangani jaringan, membuat WEB dan sebagainya.

Program keahlian ini bertujuan untuk membekali peserta didik dengan keterampilan dan pengetahuan tersebut agar kompeten sehingga mampu bekerja sebagai teknisi komputer maupun administrator jaringan di berbagai perusahaan, perkantoran, bank ataupun ISP.

Agar peserta didik kompeten di bidangnya, maka jurusan TKJ di SMK Negeri 8 Jember telah dilengkapi dengan sarana dan prasarana yang mumpuni baik untuk penyediaan komputer maupun perangkat jaringan yang sudah disesuaikan dengan dunia kerja, seperti perangkat jaringan yang telah menggunakan Mikrotik.

Mikrotik banyak digunakan pada jaringan skala kecil hingga skala menengah. Di Indonesia, mikrotik berkembang dengan sangat pesat. Hampir seluruh Internet Service Provider (Penyedia layanan internet) lokal menggunakan mikrotik sebagai perangkat jaringan utama. Selain itu, mikrotik juga banyak digunakan di perhotelan, perkantoran, jaringan sekolahan, dll.`,
      youtube: "https://www.youtube.com/embed/7KSfPCwF1k0",
    },
    dkv: {
      title: "Desain Komunikasi Visual (DKV)",
      description: `Desain Komunikasi Visual (DKV) adalah cabang ilmu desain yang mempelajari konsep komunikasi dan ungkapan kreatif, teknik dan media dengan memanfaatkan elemen-elemen visual ataupun rupa untuk menyampaikan pesan untuk tujuan tertentu (tujuan informasi ataupun tujuan persuasi yaitu mempengaruhi perilaku).
Banyak hal-hal mendasar yang dipelajari di program studi DKV. Mengembangkan bentuk bahasa visual (bermain gambar), mengolah pesan (bermain kata) keduanya untuk tujuan sosial maupun komersial, dari individu atau kelompok yang ditujukan kepada kelompok lainnya. Visual berwujud kreatif dan inovatif, sementara inti pesan harus komunikatif, efisien dan efektif saling mendukung agar tersampaikan dengan baik pada sasaran.
Cakupan pekerjaan desain komunikasi sangat luas, antara lain: mulai dari label produk / makanan, desain logo yang mencitrakan sebuah lembaga / perusahaan (branding), paket promosi dan kampanye sebuah program, hingga membuat iklan di media massa, dsb.`,
      youtube: "https://www.youtube.com/embed/0V-NWXMqA7U?list=PLjJ4mzKnaDy4oIVgS3DCDAfMfhJB3qNeW",
    },
    tkr: {
      title: "Teknik Kendaraan Ringan (TKR)",
      description: `Teknik Kendaraan Ringan adalah ilmu yang mempelajari tentang alat-alat transportasi darat yang menggunakan mesin, terutama mobil yang mulai berkembang sebagai cabang ilmu seiring dengan diciptakannya mesin mobil. Dalam perkembangannya, mobil semakin menjadi alat transportasi yang kompleks yang terdiri dari ribuan komponen yang tergolong dalam puluhan system dan subsistem. Oleh karena itu, Teknik Kendaraan Ringan pun berkembang menjadi ilmu yang luas dan mencakup semua system dan subsistem.

Teknik Kendaraan Ringan yang dulunya adalah Teknik Otomotif, membekali peserta didik dengan ilmu kendaraan ringan  agar mampu melaksanakan perawatan dan perbaikan komponen – komponen mobil secara mandiri, merawat dan memperbaiki mobil sesuai dengan standar yang ditentukan oleh pabrik, merawat dan memperbaiki mobil pada bengkel atau perusahaan dimana tempat ia bekerja, serta menciptakan lapangan kerja baru bagi dirinya dan orang lain.

Tujuan Kompetensi keahlian Teknik Kendaraan Ringan SMKN 8 JEMBER yaitu membekali peserta didik dengan pengetahuan, sikap, perilaku dan keterampilan agar kompeten dalam :

1. Bidang kompetensi keahlian Teknik Kendaraan Ringan yang diberikan, sehingga mampu mengembangkan dan mengaplikasikan dalam pekerjaanya secara mandiri dan dapat mengisi lowongan pekerjaan yang ada di dunia usaha dan dunia industry sebagai tenaga kerja tingkat menengah yang handal.
2. Memiliki karakter, mampu berkompetisi dan mengembangkan sikap professional dalam kompetensi keahlianTeknik Kendaraan Ringan.
3. Menciptakan Lapangan Kerja sendiri atau berwirausaha dalam bidang kompetensi keahlian teknik Kendaraan Ringan.
4. Melanjutkan ke jenjang Pendidikan yang lebih tinggi sesuai kompetensi yang dimiliki.
Lulusan kompetensi keahlian Teknik Kendaraan Ringan SMKN 8 JEMBER bekali dengan ilmu pengetahuan dan keterampilan dalam perawatan dan perbaikan motor otomotif, Perawatan dan perbaikan system pemindah tenaga otomotif,  Perawatan dan perbaikan chasis dan suspense otomotif, Perawatan dan perbaikan system kelistrikan otomotif serta dibekali kemampuan dalam berwirausaha sesuai dengan perkembangan kebutuhan masyarakat, dunia industry.`,
      youtube: "https://www.youtube.com/embed/4_YcgaZIXu0",
    },
    tsm: {
      title: "Teknik Sepeda Motor (TSM)",
      description: `Teknik Sepeda Motor (TSM) adalah kompetensi keahlian pada Bidang Studi Keahlian Teknologi dan Rekayasa Program Studi Keahlian Teknik Otomotif yang menekankan pada keterampilan pelayanan jasa mekanik kendaraan sepeda motor roda dua. Kompetensi Keahlian Teknik Sepeda Motor (TSM) menyiapkan peserta didik untuk bekerja pada bidang pekerjaan yang dikelola oleh badan, instansi atau perusahaan pribadi (wirausaha).
Di SMKN 8 JEMBER jurusan ini sudah bekerjasama dengan Yamaha dalam pengembangan kurikulumnya.
Tujuan Kompetensi Keahlian Teknik Sepeda Motor (TSM) secara umum mengacu padaisi Undang Undang Sistem Pendidikan Nasional (UU SPN) pasal 3 mengenai Tujuan Pendidikan Nasional dan penjelasan pasal 15 yang menyebutkan bahwa pendidikan kejuruan merupakan pendidikan menengah yang mempersiapkan peserta didik terutama untuk bekerja dalam bidang tertentu. Secara khusus tujuan Kompetensi Keahlian Teknik Sepeda Motor (TSM) adalah membekali pesertadidik dengan keterampilan, pengetahuan dan sikap agar kompeten dalam hal berikut:
-Perawatan dan perbaikan engine sepeda motor
-Perawatan dan perbaikan sistem pemindah tenaga sepeda motor
-Perawatan dan perbaikan chasis dan suspensi sepeda motor
-Perawatan dan perbaikan sistem kelistrikan sepeda motor
 `,
      youtube: "https://www.youtube.com/embed/mqffAsi5k4w",
    },
    apt: {
      title: "Agribisnis Perbenihan Tanaman (APT)",
      description: `Agribisnis Perbenihan Tanaman (APT) merupakan salah satu program keahlian di  SMKN 8 Jember . Fokus jurusan APT adalah mempelajari perbenihan, yang merupakan proses awal dari budidaya tanaman. Perbenihan tanaman merupakan aktivitas awal dan krusial bagi keseluruhan proses penanaman. Dengan pengetahuan dan keahlian perbenihan tanaman, dapat diperoleh tanaman dan benih dengan kualitas yang baik serta berbagai variasi genetik. Nah, salah satu tantangan industri agribisnis Indonesia adalah menghasilkan hasil tanaman yang unggul. Jika hasil tanaman negara kita memiliki kualitas yang baik dan unggul, maka bisa memenangkan persaingan global.

Di dalam program keahlian APT juga dipelajari tentang perbenihan atau produksi benih tanaman serta teknik perbanyakan tanaman dengan cara kultur jaringan, dimana teknik kultur jaringan ini merupakan teknik perbanyakan tanaman yang sangat modern.

Para peserta didik yang ada di program keahlian APT mempelajari tentang Dasar-dasar Budidaya Tanaman, Pembiakan Tanaman, Alat Mesin Pertanian, Fisiologi Tumbuhan, Produksi Pengolahan dan Pemasaran Benih, Pemuliaan Tanaman, Manajemen Pertanian, Agribisnis Perbanyakan dan Kultur Jaringan Tanaman dan Pengujian Mutu Benih.`,
      youtube: "https://www.youtube.com/embed/EohF00JrLeQ",
    },
    atph: {
      title: "Agribisnis Tanaman Pangan & Hortikultura (ATPH)",
      description: `Agribisnis Tanaman Pangan dan Hortikultura (ATPH) merupakan salah satu kompetensi keahlian di SMK N 8 Jember. Tujuan Kompetensi Keahlian ATPH adalah menghasilkan lulusan dibidang Agribisnis Tanaman Pangan dan Hortikultura yang memiliki karakter kerja yang profesional, berwawasan kebangsaan dan lingkungan hidup yang kuat, mampu beradaptasi dengan kemajuan teknologi dan informasi serta berjiwa wirausaha yang handal.

Proses pembelajaran diciptakan dalam suasana yang menyenangkan dan selalu dinanti peserta didik dengan menjalin  komunikasi yang efektif, kolaborasi yang harmonis antara siswa dan gurunya, melakukan pembelajaran praktik dengan  inovasi, kreasi teknologi baru. Dengan didukung suasana alam  pedesaan yang sejuk dan hangat, lahan praktik yang luas dan fasilitas penunjang diantaranya greenhouse tanaman hias, greenhouse hidroponik sayur, greenhouse tanaman anggrek, pembibitan tanaman buah, rumah kompos dan laboratorium kultur jaringan, laboratorium hama dan penyakit, ruang tutorial praktik yang memadai, dan ruang kelas yang nyaman untuk belajar. Pemanfaatkan lahan yang ada semaksimal mungkin  dan peningkatkan produktifitas dengan aneka teknologi modern dengan mempertimbangkan keseimbangan ekosistem sekitar (pupuk berimbang)

Mengoptimalkan penerapan model pembelajaran  Teaching Factory/Project Base Learning/Kewirausahaan. Langkah ini ditempuh untuk mengoptimalkan pengolahan lahan yang luas, pemeliharaan tanaman dilahan / kebun, greenhouse dan pemeliharaan lingkungan serta lainnya. Pada setiap kelas mendapatkan pembagian lahan sesuai komoditasnya / kegiatan produksi baik itu mengacu standar produk atau berdasar order pelanggan atau berasa peluang pasar. Pada penerapan ini ditunjuk seorang penanggungjawab untuk mengatur, memonitor kegiatan.

Pembinaan peserta didik dengan ATPH BERKARATER (Bersih, Rapi, Kreatif, Ramah, Komunikasit, Tanggap Perubahan) dalam suasana kerohaniaan dan kekeluargaan (hubungan orang tua –anak) terbukti mampu mencetak lulusan yang unggul. Alumni ATPH pun siap untuk melanjutkan kuliah, bekerja, wiarausaha dengan krakter unggul dimana saja. 

Kompetensi yang dipelajari:
1. Alat dan Mesin Pertanian
2. Dasar-Dasar Budidaya Tanaman
3. Pembiakan Tanaman
4. Agribisnis Tanaman Pangan dan Palawija
5. Agribisnis Tanaman Sayuran
6. Agribisnis Tanaman Buah
7. Agribisnis Tanaman Hias
8. Pembibitan dan Kultur Jaringan Tanaman
9. Produk Kreatif dan Kewirausahaan`,
      youtube: "https://www.youtube.com/embed/Ih0WPvyonOc?si=BS3CbJ7zfZK5SmsB",
    },
  };

  const jurusan = data[slug];
  if (!jurusan) return <h1 className={styles.notFound}>Jurusan tidak ditemukan</h1>;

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

    const particleCount = 80;
    const maxDistance = 130;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: Math.random() * 2 + 1,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "gold";
      ctx.strokeStyle = "rgba(255,215,0,0.3)";
      ctx.lineWidth = 0.8;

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

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const interval = setInterval(draw, 30);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className={styles.container}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.content}>
        <div className={styles.left}>
          <h1 className={styles.title}>{jurusan.title}</h1>
          <p className={styles.description}>{jurusan.description}</p>
        </div>
        <div className={styles.right}>
          <iframe className={styles.videoFrame} src={jurusan.youtube} title="Video Jurusan" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  );
}
