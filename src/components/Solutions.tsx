import { Lightbulb, Megaphone, BarChart } from 'lucide-react';

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="py-20 bg-gradient-to-br from-gray-50 to-[#e8eafc]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Por que escolher a LEDMAXI?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transformamos sua marca em destaque com soluções que realmente funcionam
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Estratégia Visual Inteligente
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Criamos campanhas visuais impactantes que capturam a atenção do seu público-alvo
              nos momentos mais importantes do dia.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Megaphone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Alcance Máximo Garantido
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Painéis posicionados em locais estratégicos garantem que sua mensagem seja
              vista por milhares de pessoas diariamente.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <BarChart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Resultados Mensuráveis
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Acompanhe o impacto das suas campanhas com relatórios de visibilidade e
              retorno sobre investimento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
