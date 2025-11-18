import { Lightbulb, Megaphone } from 'lucide-react';

export default function Services() {
  // Função para rolar até o formulário de contato
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn('Seção de contato não encontrada! Verifique o ID no Contact.tsx.');
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bloco de destaque principal: O Valor da Exposição */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 text-white mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Megaphone className="w-10 h-10 text-[#2a2ad1]" />
              <h2 className="text-4xl lg:text-5xl font-extrabold">
                Foco Total na Sua Exposição
              </h2>
            </div>
            <p className="text-xl text-gray-300 leading-relaxed">
              Nossa especialidade é garantir que sua marca seja vista nos melhores pontos de Piratininga. 
              Concentramos 100% dos nossos esforços em <strong>otimizar seu tempo de tela e impacto visual</strong> 
              nos nossos painéis LED.
            </p>
          </div>
        </div>

        {/* Grid de Serviços Reduzido: 2 Caixas de Informação + 1 Contato */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Caixa 1: O Material Necessário */}
          <div className="group bg-gradient-to-br from-[#e8eafc] to-[#cdd0f9] rounded-2xl p-8 hover:shadow-xl transition-all">
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Lightbulb className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Requisitos de Mídia
            </h3>
            <p className="text-gray-600">
              Para iniciarmos a exposição, o cliente deve fornecer o material (vinhetas, imagens) pronto, 
              seguindo as especificações técnicas de resolução e formato dos nossos painéis.
            </p>
          </div>

          {/* Caixa 2: Indicação de Profissionais */}
          <div className="group bg-gradient-to-br from-[#e8eafc] to-[#cdd0f9] rounded-2xl p-8 hover:shadow-xl transition-all">
            <div className="bg-gradient-to-br from-[#2a2ad1] to-[#11118a] w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Megaphone className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Precisa de Produção? Indicamos Parceiros
            </h3>
            <p className="text-gray-600">
              Se você não tiver o material pronto, podemos <strong>indicar profissionais e agências parceiras</strong> 
              altamente qualificadas para criar suas vinhetas e peças.
            </p>
          </div>

          {/* 👉 Caixa de Contato (Botão) */}
          <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] rounded-2xl p-8 text-white flex flex-col justify-center shadow-lg">
            <h3 className="text-2xl font-bold mb-4">
              Inicie Sua Campanha
            </h3>
            <p className="mb-6">
              Fale conosco para qualquer dúvida sobre o tipo de arquivo a ser enviado para a exposição.
            </p>
            <button
              onClick={scrollToContact}
              className="bg-white text-[#11118a] px-6 py-3 rounded-lg font-semibold hover:bg-[#e8eafc] transition-all shadow-md"
            >
              Entre em Contato
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
