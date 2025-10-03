"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function NavbarWrapper() {
  const pathname = usePathname();

  // Jangan render Navbar kalau halaman sekarang /login
  if (pathname === "/login") {
    return null;
  }

  return <Navbar />;
}
