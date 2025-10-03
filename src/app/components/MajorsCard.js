"use client";
import "../styles/cards.css";
import Image from "next/image";
import Link from "next/link";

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
    desc: "Jurusan yang berfokus pada perawatan dan perbaikan kendaraan bermotor.",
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

export default function MajorsCard() {
  return (
    <div className="majors-container">
      <h3 className="font-bold mb-6 text-lg text-center">SMKN 8 Jember punya jurusan apa aja sih?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {majors.map((major) => (
          <Link key={major.id} href={`/jurusan/${major.slug}`}>
            <div className="card overflow-hidden rounded-lg shadow hover:shadow-lg transition">
              {/* Biar gambar tidak gepeng */}
              <div className="relative w-full aspect-video">
                <Image src={major.img} alt={major.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg">{major.name}</h3>
                <p className="text-sm text-gray-600">{major.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
