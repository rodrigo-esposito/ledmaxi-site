import { Gift, Rocket, Crown } from 'lucide-react';

export default function Precos() {
  const whatsapp = "2199999999";

  const sendMessage = (plano: string) => {
    const text = `Gostaria de contratar o plano ${plano}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="precos" className="py-20 bg-gradient-to-br from-gray-50 to-[#e8eafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Nossos Planos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Escolha o plano ideal para o seu negócio e amplie seu alcance com a LEDMAXI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Plano Impacto */}
          <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-8 border-[#11118a]">
            <button
              onClick={() => sendMessage("Impacto")}
              className="absolute top-4 right-4 bg-[#11118a] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a2ad1] transition"
            >
              Clique aqui
            </button>
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#11118a] mb-4">Impacto</h3>
            <p className="text-lg text-gray-700 mb-2">Duração: <strong>1 mês</strong></p>
            <p className="text-3xl font-extrabold text-[#11118a] mb-6">R$ 390</p>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li>✓ Ideal para campanhas rápidas</li>
              <li>✓ Alta visibilidade imediata</li>
              <li>✓ Sem fidelidade</li>
            </ul>
          </div>

          {/* Plano Domínio */}
          <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-8 border-[#11118a]">
            <button
              onClick={() => sendMessage("Domínio")}
              className="absolute top-4 right-4 bg-[#11118a] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a2ad1] transition"
            >
              Clique aqui
            </button>
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#11118a] mb-4">Domínio</h3>
            <p className="text-lg text-gray-700 mb-2">Duração: <strong>6 meses</strong></p>
            <p className="text-3xl font-extrabold text-[#11118a] mb-6">R$ 320 <span className="text-lg">/mês</span></p>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li>✓ Plano intermediário com ótimo custo-benefício</li>
              <li>✓ Presença constante e consolidada</li>
              <li>✓ Relatórios de desempenho inclusos</li>
            </ul>
          </div>

          {/* Plano Supremo */}
          <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-8 border-[#11118a]">
            <button
              onClick={() => sendMessage("Supremo")}
              className="absolute top-4 right-4 bg-[#11118a] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#2a2ad1] transition"
            >
              Clique aqui
            </button>
            <div className="bg-gradient-to-br from-[#11118a] to-[#2a2ad1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#11118a] mb-4">Supremo</h3>
            <p className="text-lg text-gray-700 mb-2">Duração: <strong>12 meses</strong></p>
            <p className="text-3xl font-extrabold text-[#11118a] mb-6">R$ 280 <span className="text-lg">/mês</span></p>
            <ul className="text-gray-600 leading-relaxed space-y-2">
              <li>✓ Plano completo e de maior destaque</li>
              <li>✓ Condições exclusivas e personalização total</li>
              <li>✓ Suporte prioritário</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
