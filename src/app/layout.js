import "./globals.css";

import NavbarWrapper from "./components/NavbarWrapper";

export const metadata = {
  title: "Portal Berita",
  description: "Portal berita dengan Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavbarWrapper /> {/* Navbar otomatis hilang di /login */}
        {children}
      </body>
    </html>
  );
}
