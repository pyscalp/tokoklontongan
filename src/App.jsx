import React from 'react';

function App() {
  const products = [
    { id: 1, name: 'Produk Digital Modern', description: 'Solusi inovatif untuk kebutuhan digital dan teknologi terkini.', image: '/images/product1.svg' },
    { id: 2, name: 'Perangkat Cerdas', description: 'Tingkatkan produktivitas dengan perangkat cerdas dan efisien dari kami.', image: '/images/product2.svg' },
    { id: 3, name: 'Layanan Terintegrasi', description: 'Layanan lengkap yang terintegrasi untuk mendukung pertumbuhan bisnis Anda.', image: '/images/product3.svg' },
  ];

  return (
    <div className="bg-gray-900 text-gray-200 font-sans">
      {/* Header */}
      <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center">
            <img src="/images/logo.svg" alt="Toko Ajat Logo" className="h-8" />
          </a>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="hover:text-teal-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-teal-400 transition-colors">Tentang Kami</a>
            <a href="#products" className="hover:text-teal-400 transition-colors">Produk</a>
            <a href="#contact" className="hover:text-teal-400 transition-colors">Kontak</a>
          </div>
          <a href="#contact" className="hidden md:block bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Hubungi Kami
          </a>
          <button className="md:hidden focus:outline-none">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative text-center py-20 md:py-32 bg-gray-900">
           <div className="absolute top-0 left-0 w-full h-full bg-grid-teal-500/[0.05] -z-1"></div>
           <div className="container mx-auto px-6 z-10">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Selamat Datang di Toko Ajat</h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">Menyediakan solusi produk dan layanan terdepan untuk segala kebutuhan modern Anda dengan kualitas dan inovasi terbaik.</p>
                <a href="#products" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                    Lihat Produk
                </a>
            </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-800">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Tentang Toko Ajat</h2>
              <p className="text-teal-400 mt-2">Inovasi - Kualitas - Kepercayaan</p>
            </div>
            <div className="max-w-4xl mx-auto text-center text-gray-300">
              <p className="mb-4">
                Toko Ajat lahir dari visi untuk menjadi jembatan antara teknologi dan kebutuhan sehari-hari. Kami percaya bahwa setiap orang berhak mendapatkan akses ke produk berkualitas yang tidak hanya fungsional, tetapi juga inspiratif. Sejak didirikan, kami berkomitmen untuk menyediakan koleksi produk pilihan yang telah melalui proses kurasi ketat untuk memastikan Anda mendapatkan yang terbaik.
              </p>
              <p>
                Tim kami terdiri dari para profesional yang bersemangat dalam inovasi dan pelayanan. Kami bukan hanya penjual, kami adalah partner Anda dalam menemukan solusi yang tepat untuk gaya hidup dan bisnis Anda di era digital ini.
              </p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Produk Unggulan Kami</h2>
              <p className="text-gray-400 mt-2">Didesain untuk memenuhi standar kualitas dan fungsionalitas tertinggi.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-teal-500/20 transition-shadow duration-300 transform hover:-translate-y-2">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover bg-gray-700"/>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-2 text-white">{product.name}</h3>
                    <p className="text-gray-400 text-base">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gray-800">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Siap Memulai?</h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
                    Kami siap membantu Anda. Hubungi kami untuk konsultasi, pertanyaan, atau sekadar menyapa. Tim kami akan merespons Anda sesegera mungkin.
                </p>
                <a href="mailto:info@tokoajat.com" className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                    Email: info@tokoajat.com
                </a>
                 <div className="mt-10 text-gray-400">
                    <p>Anda juga bisa menemukan kami di:</p>
                    <p className="font-semibold text-white">Jl. Inovasi No. 42, Jakarta, Indonesia</p>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto px-6 py-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Toko Ajat. Semua Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
