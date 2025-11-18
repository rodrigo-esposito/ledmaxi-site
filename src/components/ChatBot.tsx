import { Bot, X, Send } from 'lucide-react';
import { useState } from 'react';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  text: string;
  isBot: boolean;
}

const FAQ_RESPONSES: Record<string, string> = {
  'quem são vocês': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade em Piratininga, Niterói.',
  'quem são': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade em Piratininga, Niterói.',
  'informações': 'Somos uma empresa de veiculação publicitária especializada em painéis LED de alta resolução. Oferecemos soluções completas: desde a criação de conteúdo exclusivo até o gerenciamento estratégico de suas campanhas nos melhores pontos de Piratininga.',
  'vocês': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade em Piratiniga, Niterói.',
  'onde ficam': 'Estamos localizados em Piratininga, Niterói - RJ. Nossos painéis estão estrategicamente posicionados sobre os quiosques nas areias da praia, garantindo máximo impacto visual.',
  'onde': 'Estamos localizados em Piratininga, Niterói - RJ. Nossos painéis estão estrategicamente posicionados sobre os quiosques nas areias da praia, garantindo máximo impacto visual.',
  'localização': 'Estamos localizados em Piratininga, Niterói - RJ. Nossos painéis estão estrategicamente posicionados sobre os quiosques nas areias da praia, garantindo máximo impacto visual.',
  'como funciona': 'Funciona assim: você entra em contato e nos fornece suas necessidades. Fazemos um orçamento dimensionando perfeitamente sua campanha. Gerenciamos as grades de apresentação, criamos marcas animadas e vinhetas exclusivas conforme o orçamento combinado. Você nos envia sua marca e nós fazemos o resto!',
  'funcionamento': 'Funciona assim: você entra em contato e nos fornece suas necessidades. Fazemos um orçamento dimensionando perfeitamente sua campanha. Gerenciamos as grades de apresentação, criamos marcas animadas e vinhetas exclusivas conforme o orçamento combinado. Você nos envia sua marca e nós fazemos o resto!',
  'processo': 'Funciona assim: você entra em contato e nos fornece suas necessidades. Fazemos um orçamento dimensionando perfeitamente sua campanha. Gerenciamos as grades de apresentação, criamos marcas animadas e vinhetas exclusivas conforme o orçamento combinado. Você nos envia sua marca e nós fazemos o resto!',
  'o que fazem': 'Somos uma empresa de veiculação publicitária. Gerenciamos painéis LED, criamos vinhetas exclusivas, produzem conteúdo criativo e editam vídeos e imagens. Sua marca em movimento nos melhores pontos da cidade!',
  'fazem': 'Somos uma empresa de veiculação publicitária. Gerenciamos painéis LED, criamos vinhetas exclusivas, produzem conteúdo criativo e editam vídeos e imagens. Sua marca em movimento nos melhores pontos da cidade!',
  'serviços': 'Oferecemos: veiculação em painéis LED, gerenciamento de campanhas, produção de vinhetas exclusivas, criação de peças criativas, edição de vídeo e tratamento de imagens. Tudo conforme seu orçamento!',
  'quantos clientes': 'Atendemos dezenas de empresas locais e regionais, com resultados comprovados de aumento de visibilidade e vendas. Nossos painéis impactam mais de 10 mil pessoas diariamente!',
  'clientes': 'Atendemos dezenas de empresas locais e regionais, com resultados comprovados de aumento de visibilidade e vendas. Nossos painéis impactam mais de 10 mil pessoas diariamente!',
  'como fazer negócios': 'É simples! Entre em contato pelo WhatsApp (21) 99999-9999, e-mail contato@ledmaxi.com.br ou pelo formulário do site. Você fornece suas necessidades, fazemos o orçamento, gerenciamos tudo e criamos conteúdo exclusivo para sua marca!',
  'negócios': 'É simples! Entre em contato pelo WhatsApp (21) 99999-9999, e-mail contato@ledmaxi.com.br ou pelo formulário do site. Você fornece suas necessidades, fazemos o orçamento, gerenciamos tudo e criamos conteúdo exclusivo para sua marca!',
  'contato': 'Você pode nos contatar pelo WhatsApp (21) 99999-9999, e-mail contato@ledmaxi.com.br ou pelo formulário na página. Estamos prontos para atender!',
  'quanto custa': 'Os valores variam conforme suas necessidades: tempo de exibição, frequência, serviços adicionais de criação de vinhetas e marcas animadas. Solicite um orçamento personalizado sem compromisso!',
  'preço': 'Os valores variam conforme suas necessidades: tempo de exibição, frequência, serviços adicionais de criação de vinhetas e marcas animadas. Solicite um orçamento personalizado sem compromisso!',
  'valor': 'Os valores variam conforme suas necessidades: tempo de exibição, frequência, serviços adicionais de criação de vinhetas e marcas animadas. Solicite um orçamento personalizado sem compromisso!',
  'orçamento': 'Faremos um orçamento personalizado conforme suas necessidades. Dimensionamos a campanha, gerenciamos as grades de apresentação e criamos vinhetas e marcas animadas exclusivas. Entre em contato para uma proposta sem compromisso!',
  'painéis': 'Nossos painéis LED de alta resolução ficam sobre os quiosques nas areias da praia em Piratininga, com grande circulação de pessoas. Funcionam 24/7, garantindo máxima exposição para sua marca.',
  'vinhetas': 'Produzimos vinhetas profissionais e exclusivas com sua marca, incluindo animações e efeitos visuais. O conteúdo é otimizado para painéis LED e fica em reprodução contínua conforme seu contrato.',
  'marcas animadas': 'Criamos marcas animadas exclusivas que deixam sua marca ainda mais impactante. Trabalhamos conforme seu orçamento para garantir a melhor qualidade possível.',
  'resultados': 'Nossos clientes reportam aumento médio de 67% nas vendas após campanhas nos painéis. A visibilidade constante garantida gera reconhecimento de marca e atrai novos clientes.',
  'horário': 'Atendimento de Segunda a Sexta das 9h às 18h, e Sábados das 9h às 13h. Mas você pode enviar mensagens pelo WhatsApp a qualquer momento!',
};

export default function ChatBot({ isOpen, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    { text: 'Olá! Sou o assistente virtual da LEDMAXI. Como posso ajudar você hoje?', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const findResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
      if (lowerMessage.includes(key)) return response;
    }
    return 'Desculpe, não entendi sua pergunta. Você pode perguntar sobre: quem somos, onde ficamos, nossos serviços, clientes, como fazer negócios, preços e muito mais! Ou entre em contato direto pelo WhatsApp (21) 99999-9999.';
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage: Message = { text: input, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setTimeout(() => {
      const botResponse: Message = { text: findResponse(input), isBot: true };
      setMessages(prev => [...prev, botResponse]);
    }, 600);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 left-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
      {/* Header do ChatBot */}
      <div className="bg-gradient-to-r from-[#2a2ad1] to-[#4a4af1] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 rounded-full p-2">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">Assistente LEDMAXI</h3>
            <p className="text-xs text-blue-200">Online agora</p>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-2 transition-all">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Corpo das mensagens */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.isBot
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'bg-gradient-to-br from-[#2a2ad1] to-[#4a4af1] text-white'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input e botão */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite sua pergunta..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2a2ad1] focus:border-transparent outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-gradient-to-br from-[#2a2ad1] to-[#4a4af1] text-white rounded-lg px-4 hover:from-[#4a4af1] hover:to-[#2a2ad1] transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
