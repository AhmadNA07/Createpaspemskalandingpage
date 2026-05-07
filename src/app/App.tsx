import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const certificates = [
    {
      title: 'Pasukan Upacara',
      url: 'https://drive.google.com/drive/folders/1B2pRuwkMk_yEcxdcBCLArWdkWzQQQ548?usp=sharing'
    },
    {
      title: 'Pasukan 18',
      url: 'https://drive.google.com/drive/folders/1C2NvVt1_D2YEDnLMmefMpke0hyvDtcwq?usp=sharing'
    },
    {
      title: 'Pasukan 17',
      url: 'https://drive.google.com/drive/folders/1zeT6FMhaM9_Nobvq0u7ihRHp_NCZJ1OM?usp=sharing'
    },
    {
      title: 'Pasukan 8',
      url: 'https://drive.google.com/drive/folders/17gw2b2cfxt4zPFtOZPQ660cbj7pn-uVV?usp=sharing'
    }
  ];

  const photos = [
    '../image/foto1',
    '../image/foto2',
    '../image/foto3',
    '../image/foto4',
    '../image/foto5'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="min-h-screen bg-black">
      {/* Header - Elegant & Compact */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-3 sm:px-6 py-3 flex items-center gap-2 sm:gap-3">
          <ImageWithFallback
            src="../image/logo"
            alt="Logo PASPEMSKA"
            className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
          />
          <div>
            <h1 className="text-sm sm:text-base font-bold text-white">PASPEMSKA</h1>
            <p className="text-xs text-white/80 hidden sm:block">Paskibra SMP Muh 1 Surakarta</p>
            <p className="text-xs text-white/80 sm:hidden">SMP Muh 1 Solo</p>
          </div>
        </div>
      </header>

      {/* Hero Section with Background Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {photos.map((photo, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ImageWithFallback
              src={photo}
              alt={`Background ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
          </div>
        ))}

        {/* Overlay Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
            PASPEMSKA
          </h2>
          <p className="text-base sm:text-xl md:text-2xl text-white/90 mb-2 sm:mb-3 drop-shadow-md">
            Pasukan Pengibar Bendera
          </p>
          <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-xl sm:max-w-2xl mx-auto drop-shadow-md px-4">
            Membentuk karakter disiplin, tanggung jawab, dan jiwa patriotisme
          </p>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="bg-gradient-to-b from-black via-gray-900 to-black py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">
            Sertifikat & Dokumentasi
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-6xl mx-auto">
            {certificates.map((cert, index) => (
              <a
                key={index}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg hover:bg-white/10 transition-all p-4 sm:p-6 flex flex-col items-center justify-center gap-3 sm:gap-4 hover:scale-105 hover:border-blue-400/50"
              >
                <ExternalLink className="w-8 h-8 sm:w-12 sm:h-12 text-blue-400" />
                <span className="text-xs sm:text-base font-semibold text-white text-center">
                  {cert.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs sm:text-sm text-white/60">
            © 2026 PASPEMSKA - SMP Muhammadiyah 1 Surakarta
          </p>
        </div>
      </footer>
    </div>
  );
}