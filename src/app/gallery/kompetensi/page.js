"use client";
import Link from "next/link";
import Image from "next/image";
import styles from "./kompetensi.module.css";

const majors = [
  {
    id: 1,
    name: "Rekayasa Perangkat Lunak (RPL)",
    desc: "Jurusan yang mempelajari pemrograman, pembuatan aplikasi, website, dan sistem informasi.",
    img: "/icons/rpl.png",
    slug: "rpl",
  },
  {
    id: 2,
    name: "Teknik Komputer dan Jaringan (TKJ)",
    desc: "Jurusan yang fokus pada jaringan komputer, server, dan perakitan perangkat keras.",
    img: "/icons/tkj.jpg",
    slug: "tkj",
  },
  {
    id: 3,
    name: "Desain Komunikasi Visual (DKV)",
    desc: "Jurusan yang mengajarkan desain grafis, animasi, video editing, dan konten digital.",
    img: "/icons/dkv.jpg",
    slug: "dkv",
  },
  {
    id: 4,
    name: "Teknik Kendaraan Ringan (TKR)",
    desc: "Jurusan yang berfokus pada perbaikan dan perawatan kendaraan mulai dari mobil hingga sepeda motor.",
    img: "/icons/tkr.png",
    slug: "tkr",
  },
  {
    id: 5,
    name: "Teknik Sepeda Motor (TSM)",
    desc: "Jurusan yang mengajarkan teknik servis dan perawatan sepeda motor.",
    img: "/icons/tsm.jpg",
    slug: "tsm",
  },
  {
    id: 6,
    name: "Agribisnis Perbenihan Tanaman (APT)",
    desc: "Jurusan yang fokus pada produksi dan pengelolaan benih tanaman.",
    img: "/icons/apt.jpg",
    slug: "apt",
  },
  {
    id: 7,
    name: "Agribisnis Tanaman Pangan Dan Hortikultura (ATPH)",
    desc: "Jurusan yang mempelajari budidaya tanaman pangan dan hortikultura.",
    img: "/icons/atph.jpg",
    slug: "atph",
  },
];

export default function KompetensiPage() {
  return (
    <main className="min-h-screen bg-black-100 py-10 px-6">
      <div className={styles.majorsContainer}>
        {majors.map((m) => (
          <Link key={m.id} href={`/gallery/kompetensi/${m.slug}`} className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image src={m.img} alt={m.name} width={800} height={450} className={styles.cardImage} />
            </div>
            <h3 className={styles.cardTitle}>{m.name}</h3>
            <p className={styles.cardDesc}>{m.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
