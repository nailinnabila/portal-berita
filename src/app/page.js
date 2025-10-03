import ImageCarousel from "./components/ImageCarousel";
import ParticlesBackground from "./components/ParticlesBackground";
import MajorsCard from "./components/MajorsCard";
import Footer from "./components/footer"; // pastikan path benar

export default function BerandaPage() {
  return (
    <main className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Partikel di belakang semua */}
      <ParticlesBackground />

      {/* Semua konten pakai z-10 biar nongol di atas partikel */}
      <div className="relative z-10">
        {/* SECTION ATAS */}
        <section className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 py-10 px-6">
          {/* Latest News */}
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl shadow-lg hover:shadow-yellow-400/20 transition">
            <h2 className="text-xl font-bold mb-4 text-yellow-400 border-b border-yellow-400/40 pb-2">Latest News</h2>
            <ul className="space-y-3">
              <li className="hover:text-yellow-300 transition cursor-pointer">📸 New camera released!</li>
              <li className="hover:text-yellow-300 transition cursor-pointer">⚽ Football finals coming soon</li>
            </ul>
          </div>

          {/* Featured News / Carousel */}
          <div className="md:col-span-2 flex flex-col justify-center items-center p-4">
            <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-gray-700/30">
              <ImageCarousel />
            </div>
          </div>

          {/* Popular News */}
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl shadow-lg hover:shadow-blue-400/20 transition">
            <h2 className="text-xl font-bold mb-4 text-blue-400 border-b border-blue-400/40 pb-2">Popular News</h2>
            <ul className="space-y-3">
              <li className="hover:text-blue-300 transition cursor-pointer">🚗 Driverless cars ready to make passengers feel like drivers</li>
              <li className="hover:text-blue-300 transition cursor-pointer">🏗️ Indian construction major seals $830M deal</li>
            </ul>
          </div>
        </section>
        {/* SECTION BAWAH */}
        <section className="bg-gray-950/60 py-12">
          <div className="container mx-auto px-6 flex flex-wrap">
            {/* Right Side - Articles */}
            <div className="w-full md:w-3/4 md:pl-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white/10 p-5 rounded-xl shadow-lg hover:scale-105 hover:shadow-yellow-500/20 transition duration-300">
                  <img src="/tech1.jpg" alt="tech1" className="w-full h-40 object-cover rounded-lg mb-3" />
                  <h4 className="font-bold text-lg mb-2">Improvements to the author earnings page</h4>
                  <p className="text-sm text-gray-300">Lorem ipsum dolor sit amet...</p>
                </div>

                <div className="bg-white/10 p-5 rounded-xl shadow-lg hover:scale-105 hover:shadow-yellow-500/20 transition duration-300">
                  <img src="/tech2.jpg" alt="tech2" className="w-full h-40 object-cover rounded-lg mb-3" />
                  <h4 className="font-bold text-lg mb-2">Introducing newest Marketplace Developer...</h4>
                  <p className="text-sm text-gray-300">Lorem ipsum dolor sit amet...</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* FOOTER */}
        <Footer /> {/* <-- ganti footer manual dengan komponen Footer */}
      </div>
    </main>
  );
}
