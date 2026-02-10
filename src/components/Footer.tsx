export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">LEDMAXI</h3>
            <p className="text-gray-400">
              A sua marca em movimento. Soluções inteligentes de publicidade em painéis LED.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <div className="space-y-2 text-gray-400">
              {/* CÓDIGO CORRIGIDO E CONVERTIDO PARA LINK FUNCIONAL DO WHATSAPP */}
              <p>
                <a 
                  href="https://wa.me/5521966779832" // Formato DDI(55) + DDD(21) + Número
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: (21) 96677-9832
                </a>
              </p>
              {/* FIM DA CORREÇÃO */}
              <p>contato@ledmaxi.com.br</p>
              <p>instagram: ledmaxi_rio</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Horário de Atendimento</h4>
            <div className="space-y-2 text-gray-400">
              <p>Segunda a Sexta: 9h às 18h</p>
              <p>Sábado: 9h às 13h</p>
              <p>Domingo: Fechado</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} LEDMAXI. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}