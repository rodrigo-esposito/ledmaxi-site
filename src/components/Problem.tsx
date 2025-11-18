import { Eye, TrendingUp, Users, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Problem() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Você sabia que quem não é visto não é lembrado?
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Em um mercado cada vez mais competitivo, sua marca precisa estar presente nos locais
            onde seus clientes estão. Os painéis LED em pontos estratégicos garantem que sua
            mensagem chegue ao público certo, no momento certo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-[#11118a0f] to-[#11118a20] p-8 rounded-2xl text-center transform hover:scale-105 transition-all hover:shadow-[0_0_20px_#2a2aff30]">
            <div className="bg-[#11118a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-[#11118a] mb-2">85%</h3>
            <p className="text-gray-700">das empresas aumentam visibilidade com painéis locais</p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-[#11118a0f] to-[#11118a20] p-8 rounded-2xl text-center transform hover:scale-105 transition-all hover:shadow-[0_0_20px_#11118a40]">
            <div className="bg-[#2a2aff] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-[#2a2aff] mb-2">67%</h3>
            <p className="text-gray-700">de aumento médio nas vendas após campanhas visuais</p>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-[#11118a0f] to-[#11118a20] p-8 rounded-2xl text-center transform hover:scale-105 transition-all hover:shadow-[0_0_20px_#2a2aff30]">
            <div className="bg-[#11118a] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-[#11118a] mb-2">20K+</h3>
            <p className="text-gray-700">pessoas veem seus anúncios anualmente</p>
          </div>

          {/* Card 4 */}
          <div className="bg-gradient-to-br from-[#11118a0f] to-[#11118a20] p-8 rounded-2xl text-center transform hover:scale-105 transition-all hover:shadow-[0_0_20px_#11118a40]">
            <div className="bg-[#2a2aff] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-[#2a2aff] mb-2">Seja visto</h3>
            <p className="text-gray-700">sua marca visível em pontos estratégicos</p>
          </div>
        </div>

        {/* Bloco escuro com vídeo */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                Painéis Estrategicamente Localizados em Piratininga
              </h3>
              <p className="text-gray-300 text-lg mb-6">
                Nossos painéis LED estão posicionados sobre os quiosques nas areias da praia
                de Piratininga. Sua marca em movimento, impactando milhares de pessoas diariamente
                em um dos pontos mais concorridos da região.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#2a2aff] rounded-full"></div>
                  Sobre quiosques em região de altíssima circulação
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#2a2aff] rounded-full"></div>
                  Visibilidade garantida para clientes e turistas
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#2a2aff] rounded-full"></div>
                  Funcionamento 24 horas por dia, 7 dias por semana
                </li>
              </ul>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-2xl w-full transform scale-[1.1] origin-center transition-transform">
                <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden relative flex items-center justify-center">
                  <video
                    src="/KIOSKE.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={() => setIsVideoLoaded(true)}
                    className={`w-full h-full object-cover transition-opacity duration-700 ${
                      isVideoLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    Seu navegador não suporta a tag de vídeo.
                  </video>
                  {!isVideoLoaded && (
                    <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                      <MapPin className="w-10 h-10 text-white animate-pulse" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


