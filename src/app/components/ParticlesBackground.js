"use client";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { useEffect, useState } from "react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 -z-10 w-full h-full"
      options={{
        background: { color: "transparent" },
        fpsLimit: 60,
        particles: {
          number: { value: 120, density: { enable: true, area: 800 } }, // 🔹 lebih banyak
          color: { value: "#FFD700" }, // 🔹 gold
          shape: { type: "circle" }, // bisa circle atau edge
          opacity: {
            value: 0.8,
            random: true, // 🔹 berkilau
            animation: { enable: true, speed: 1, minimumValue: 0.3 },
          },
          size: {
            value: { min: 1, max: 4 },
            random: true,
          },
          move: { enable: true, speed: 1.2, outModes: "out" },
          links: {
            enable: true,
            color: "#FFD700",
            distance: 120,
            opacity: 0.4,
            width: 1,
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: { repulse: { distance: 100 }, push: { quantity: 4 } },
        },
        detectRetina: true,
      }}
    />
  );
}
