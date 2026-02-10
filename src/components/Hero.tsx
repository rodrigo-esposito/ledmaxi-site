import { useState } from 'react';

export default function Hero() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const handleWhatsApp = () => {
    const phone = '5521966779832';
    const message = encodeURIComponent('Olá! Gostaria de solicitar um orçamento.');
    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, '_blank');
  };

  const scrollToSolutions = () => {
    const section = document.getElementById('solutions');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn('Seção "solutions" não encontrada!');
    }
  };

  return (
    <section className="relative bg-[#11118a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Coluna esquerda: logo e texto */}
          <div className="space-y-10 text-center lg:text-left">
            <div className="flex flex-col items-center lg:items-start space-y-6">
              <img
                src="/logotipo.png"
                alt="LEDMAXI Logo"
                className="w-60 lg:w-80 h-auto drop-shadow-2xl"
              />
              <p className="text-xl lg:text-2xl font-semibold text-blue-100 tracking-wide">
                A SUA MARCA EM MOVIMENTO
              </p>
            </div>

            <p className="text-lg lg:text-xl text-blue-50 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Soluções inteligentes para destacar sua empresa com tecnologia LED e impacto visual máximo.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button
                onClick={handleWhatsApp}
                className="bg-white text-[#11118a] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl"
              >
                Fale Conosco
              </button>

              <button
                onClick={scrollToSolutions}
                className="border-2 border-white text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#11118a] transition-all"
              >
                Porque LedMaxi
              </button>
            </div>
          </div>

          {/* Coluna direita: vídeo com proporção widescreen e 10% maior */}
          <div className="relative flex items-center justify-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-2xl w-full transform scale-[1.1] origin-center transition-transform">
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden relative flex items-center justify-center">
                <video
                  src="/VINHETA01.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  onLoadedData={() => setIsVideoLoaded(true)}
                  className={`w-full h-full object-cover transition-opacity duration-700 ${
                    isVideoLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {!isVideoLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mb-4"></div>
                    <p className="text-sm">Carregando vinheta...</p>
                  </div>
                )}
              </div>

              <p className="text-white/90 text-sm mt-4 text-center">
                A sua MARCA nos painéis LED da cidade
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
