"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState(""); // ganti dari username → email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // 🔹 Login hardcoded untuk contoh
    if (email === "nabilanailin56@gmail.com" && password === "nailin190128") {
      localStorage.setItem("role", "admin"); // simpan role admin
      router.push("/"); // redirect ke beranda
    } else {
      localStorage.setItem("role", "user"); // kalau gagal → role user
      setError("Email atau password salah!");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #0f172a, #1e3a8a)",
        padding: "2rem",
      }}
    >
      <form onSubmit={handleLogin} className="glass-card" style={{ padding: "2rem", maxWidth: "400px", width: "100%" }}>
        <h2
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "1.5rem",
            fontSize: "1.8rem",
          }}
        >
          Login Admin
        </h2>

        {/* Ganti Username → Email */}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p style={{ color: "red", fontSize: "0.9rem", marginBottom: "1rem" }}>{error}</p>}

        <button type="submit" className="glow-btn" style={{ width: "100%" }}>
          Login
        </button>
      </form>
    </div>
  );
}
