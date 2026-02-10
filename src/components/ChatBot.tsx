import { Bot, X, Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

// ----------------------------------------------------
// 💡 LINKS DE VENDA ÚNICOS (SUBSTITUA ESTES PELOS SEUS LINKS DE CHECKOUT DA CARTPANDA)
const PLAN_IMPACTO_URL = 'https://www.asaas.com/c/qwcapcud58cmg94k'; 
const PLAN_DOMINIO_URL = 'https://www.asaas.com/c/lemal90ds3505zv2'; 
// CORRIGIDO: Certificando-se que o link está correto
const PLAN_SUPREMO_URL = 'https://www.asaas.com/c/5dqt1p2ms7zvdmh5'; 
// ----------------------------------------------------

// --- DEFINIÇÕES DE TIPOS (Interfaces) ---
interface Message {
  text: string;
  isBot: boolean;
}

interface ChatBotProps {
    isOpen: boolean;
    onClose: () => void;
}


// --- BASE DE CONHECIMENTO (FAQ) ---
const FAQ_RESPONSES: { [key: string]: string } = {

  // --- Respostas para cumprimento ---
'dia' : 'Olá, Bom dia! Podemos lhe ajudar em algo?',
'tarde' : 'Olá, boa tarde. Podemos lhe ajudar?',
'noite' : 'Olá! Boa noite. Podemos lhe ajudar em algo?',
//'Olá ': 'Olá! Boa noite. Podemos lhe ajudar em algo?',
//'Ola ': 'Olá. Tudo bem?',

  // --- INFORMAÇÕES GERAIS E LOCALIZAÇÃO ---
  'quem são vocês': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  'quem são': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  'vocês': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  'quem': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  

  'quem são voces': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  'fazem': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  'voces': 'Somos a LEDMAXI, empresa especializada em veiculação publicitária em painéis LED. Trabalhamos com divulgação estratégica de marcas em locais de alta visibilidade nas praias de Niterói.',
  
  'onde ficam': 'Estamos localizados em Niterói - RJ. Nossos painéis estão estrategicamente posicionados nas areias das praias de Niterói, garantindo máximo impacto visual.',
  'onde': 'Estamos localizados em Niterói - RJ. Nossos painéis estão estrategicamente posicionados nas areias das praias de Niterói, garantindo máximo impacto visual.',
  'localização': 'Estamos localizados em Niterói - RJ. Nossos painéis estão estrategicamente posicionados nas areias das praias de Niterói, garantindo máximo impacto visual.',
  'painéis': 'Nossos painéis LED de alta resolução ficam sobre os quiosques nas areias das praias de Niterói, em locais de grande circulação. Funcionam 24/7, garantindo máxima exposição para sua marca.',

  // --- FUNCIONAMENTO E ENVIO DE VÍDEO (COM LINKS DE CHECKOUT) ---
  'como funciona': `Nos oferecemos tres tipos de planos, Impacto, de contrato mensal, Domínio, de contrato semestral, e Supremo, de contrat anual. Para contratar, clique no link desejado, e você irá receber o link com informações de como enviar seu vídeo, clique no link do plano desejado e finalize a compra: 
    \n* Plano Impacto (1 mês): ${PLAN_IMPACTO_URL}
    \n* Plano Domínio (3 meses): ${PLAN_DOMINIO_URL}
    \n* Plano Supremo (6 meses): ${PLAN_SUPREMO_URL}`,
  'funciona': `Nos oferecemos tres tipos de planos, Impacto, de contrato mensal, Domínio, de contrato semestral, e Supremo, de contrat anual. Para contratar, clique no link desejado, e você irá receber o link com informações de como enviar seu vídeo, clique no link do plano desejado e finalize a compra: 
    \n* Plano Impacto (1 mês): ${PLAN_IMPACTO_URL}
    \n* Plano Domínio (3 meses): ${PLAN_DOMINIO_URL}
    \n* Plano Supremo (6 meses): ${PLAN_SUPREMO_URL}`,
  'processo': `Nos oferecemos tres tipos de planos, Impacto, de contrato mensal, Domínio, de contrato semestral, e Supremo, de contrat anual. Para contratar, clique no link desejado, e você irá receber o link com informações de como enviar seu vídeo, clique no link do plano desejado e finalize a compra: 
    \n* Plano Impacto (1 mês): ${PLAN_IMPACTO_URL}
    \n* Plano Domínio (3 meses): ${PLAN_DOMINIO_URL}
    \n* Plano Supremo (6 meses): ${PLAN_SUPREMO_URL}`,
  
  // --- SERVIÇOS E PRODUÇÃO DE VÍDEOS (CORREÇÃO) ---
  'o que fazem': 'Somos especializados em veiculação publicitária em painéis LED. Gerenciamos a exibição da sua campanha. Se precisar de produção de vídeo, indicamos parceiros competentes.',
  'que fazem': 'Somos especializados em veiculação publicitária em painéis LED. Gerenciamos a exibição da sua campanha. Se precisar de produção de vídeo, indicamos parceiros competentes.',
  'serviços': 'Oferecemos: veiculação em painéis LED de alta visibilidade e gerenciamento de campanhas. Não fazemos a produção de vídeos/vinhetas, mas podemos indicar parceiros qualificados.',
  'vinhetas': 'Não fazemos a criação de vinhetas ou vídeos internamente. No entanto, indicamos parceiros competentes e de confiança que podem criar o material ideal para sua campanha!',
  'marcas animadas': 'Nós veiculamos seu material, incluindo marcas animadas, desde que estejam no formato de vídeo correto. Se precisar criar este material, indicamos parceiros qualificados.',
  
  // --- PLANOS E PREÇOS (COM LINKS DE CHECKOUT) ---
  'quanto custa': `Temos 3 planos. Para contratar e ir para o checkout: 
    \n* Impacto (R$ 390/mês): ${PLAN_IMPACTO_URL}
    \n* Domínio (R$ 320/mês): ${PLAN_DOMINIO_URL}
    \n* Supremo (R$ 280/mês): ${PLAN_SUPREMO_URL}
    \nClique no link do plano desejado para finalizar a compra!`,
  
  // NOVO: Adicionando 'precos' (sem acento)
  'precos': `Temos 3 planos. Para contratar e ir para o checkout: 
    \n* Impacto (R$ 390/mês): ${PLAN_IMPACTO_URL}
    \n* Domínio (R$ 320/mês): ${PLAN_DOMINIO_URL}
    \n* Supremo (R$ 280/mês): ${PLAN_SUPREMO_URL}
    \nClique no link do plano desejado para finalizar a compra!`,

   'custos': `Temos 3 planos. Para contratar e ir para o checkout: 
    \n* Impacto (R$ 390/mês): ${PLAN_IMPACTO_URL}
    \n* Domínio (R$ 320/mês): ${PLAN_DOMINIO_URL}
    \n* Supremo (R$ 280/mês): ${PLAN_SUPREMO_URL}
    \nClique no link do plano desejado para finalizar a compra!`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'preço': `Contrate seu plano no checkout: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL} . Clique no link do plano desejado.`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'valor': `Veja os links para assinar: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL} .`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'orçamento': `Para assinar imediatamente, use o link de checkout do plano desejado: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'informações': `Oferecemos os planos Impacto, Domínio e Supremo. Para assinar qualquer um, clique no link de checkout: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,

  // CORRIGIDO: Ponto final removido ou separado da URL
  'adquirir': `Para adquirir um plano, basta clicar no link de checkout correspondente abaixo: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'assinar': `Para assinar um plano, clique no link de checkout correspondente: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'contratar': `Para contratar um plano, clique no link de checkout correspondente: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'planos': `Nossos planos são: Impacto (1 mês), Domínio (3 meses) e Supremo (6 meses). Para ver preços e contratar, clique aqui: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'quais os planos': `Nossos planos são: Impacto (1 mês), Domínio (3 meses) e Supremo (6 meses). Para ver preços e contratar, clique aqui: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,

  // --- OUTRAS INFORMAÇÕES (COM LINK) ---
  'quantos clientes': 'Atendemos dezenas de empresas locais e regionais, com resultados comprovados de aumento de visibilidade e vendas. Nossos painéis impactam milhares de pessoas diariamente!',
  'clientes': 'Atendemos dezenas de empresas locais e regionais, com resultados comprovados de aumento de visibilidade e vendas. Nossos painéis impactam milhares de pessoas diariamente!',
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'como fazer negócios': `É simples! Escolha seu plano e utilize o link de checkout para contratar: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  // CORRIGIDO: Ponto final removido ou separado da URL
  'negócios': `É simples! Escolha seu plano e utilize o link de checkout para contratar: Impacto: ${PLAN_IMPACTO_URL} | Domínio: ${PLAN_DOMINIO_URL} | Supremo: ${PLAN_SUPREMO_URL}`,
  
  'contato': 'Você pode nos contatar pelo WhatsApp (21) 966779832, e-mail contato@ledmaxi.com.br ou pelo formulário na página. Estamos prontos para atender!',
  'resultados': 'Nossos clientes reportam resultados expressivos em reconhecimento de marca e atração de novos clientes devido à visibilidade constante nas praias de Niterói.',
  'horário': 'Atendimento de Segunda a Sexta das 9h às 18h, e Sábados das 9h às 13h. Mas você pode enviar mensagens pelo WhatsApp a qualquer momento!',

  'contrato': 'Ao realizar a aquisição de qualquer um dos planos, junto com as informações de envio, você receberá um contrato de p[restação de serviços, referente ao plano contratado, mensal, semestral ou anual. Devido aos preços diferenciados, o encerramento destes contratos se darão mediante regras acordadas entre o prestador e o cliente do serviço'

};

/**
 * Função utilitária para encontrar a melhor resposta no FAQ.
 * @param {string} userMessage - Mensagem digitada pelo usuário.
 * @returns {string} - Resposta do bot.
 */
const findResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();
  for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
    if (lowerMessage.includes(key)) return response;
  }
  return 'Desculpe, não entendi sua pergunta. Tente perguntar sobre: planos, preços, localização, serviços ou contato. Ou entre em contato direto pelo WhatsApp (21) 966779832.';
};


// Função para renderizar URLs como links clicáveis
const renderContent = (text: string): (string | JSX.Element)[] => {
    // Regex simples para encontrar URLs (http/https)
    const urlRegex = /(https?:\/\/[^\s]+)/g;

    // Divide o texto onde encontrar uma URL. O tipo de 'parts' é string[]
    const parts = text.split(urlRegex);

    return parts.map((part: string, index: number): string | JSX.Element => {
        if (part.match(urlRegex)) {
            // Se for uma URL, retorna um componente <a>
            return (
                <a 
                    key={index} 
                    href={part} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    // Estilo inline para garantir que o link se destaque no chat
                    style={{ color: '#2a2ad1', fontWeight: 'bold', textDecoration: 'underline' }}
                >
                    {/* Texto amigável, para não mostrar o link longo */}
                    {part.includes(PLAN_IMPACTO_URL) ? '[Assinar Impacto]' : 
                     part.includes(PLAN_DOMINIO_URL) ? '[Assinar Domínio]' : 
                     part.includes(PLAN_SUPREMO_URL) ? '[Assinar Supremo]' : 
                     '[Acesse o Link]'}
                </a>
            );
        }
        // Caso contrário, retorna o texto simples
        return part;
    });
};


/**
 * Componente principal do ChatBot.
 * @param {ChatBotProps} props
 * @returns {JSX.Element | null}
 */
export default function App({ isOpen = true, onClose = () => {} }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    { text: 'Olá! Sou o assistente virtual da LEDMAXI. Como posso ajudar você hoje?', isBot: true }
  ]);
  const [input, setInput] = useState('');
  // CORRIGIDO: Tipagem do useRef para um elemento HTMLDivElement
  const messagesEndRef = useRef<HTMLDivElement>(null); 

  // 1. Função de scroll simplificada
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ 
            behavior: "smooth", 
            block: "end" 
        });
    }
  };

  // 💡 NOVO: useEffect para limpar o chat quando ele é aberto
  useEffect(() => {
    if (isOpen) {
        // Redefine o estado de mensagens para a mensagem inicial
        setMessages([
            { text: 'Olá! Sou o assistente virtual da LEDMAXI. Como posso ajudar você hoje?', isBot: true }
        ]);
        // Garante que o scroll inicial ocorra na mensagem de boas-vindas
        setTimeout(scrollToBottom, 0); 
    }
  }, [isOpen]); 


  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { text: input, isBot: false };
    
    // 1. Adiciona a mensagem do usuário (e faz um scroll rápido para a dele)
    setMessages(prev => {
        const newMessages = [...prev, userMessage];
        setTimeout(scrollToBottom, 0); 
        return newMessages;
    });
    
    const query = input;
    setInput('');

    // 2. Simulação de delay para a resposta do bot
    setTimeout(() => {
      const botResponseText = findResponse(query);
      const botResponse: Message = { text: botResponseText, isBot: true };

      // Chama o scroll APÓS o estado ser atualizado 
      setMessages(prev => {
        const newMessages = [...prev, botResponse];
        
        // Faz o scroll APÓS o React ter a nova mensagem na fila para renderização.
        setTimeout(scrollToBottom, 0); 

        return newMessages;
      });
      
    }, 600);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 left-6 w-[calc(100vw-3rem)] sm:w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden font-sans">
      
      {/* Header do ChatBot */}
      <div className="bg-gradient-to-r from-[#2a2ad1] to-[#4a4af1] text-white p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 rounded-full p-2">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Assistente LEDMAXI</h3>
            <p className="text-xs text-blue-200">Online | Pronto para te ajudar</p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="hover:bg-white/20 rounded-full p-2 transition-all focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Fechar Chat"
        >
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
              className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-md transition-all duration-300 ${
                message.isBot
                  ? 'bg-white text-gray-800 rounded-tl-none' // Bot message style
                  : 'bg-gradient-to-br from-[#2a2ad1] to-[#4a4af1] text-white rounded-br-none' // User message style
              }`}
            >
              {/* 💡 AQUI: O conteúdo é renderizado pela função renderContent */}
              <p className="leading-relaxed whitespace-pre-wrap">
                {renderContent(message.text)}
              </p>
            </div>
          </div>
        ))}
        {/* CORRIGIDO: Elemento vazio para scroll com ref tipado */}
        <div ref={messagesEndRef} /> 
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
            aria-label="Campo de mensagem"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2a2ad1] focus:border-[#2a2ad1] outline-none transition-shadow"
            disabled={!isOpen}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-gradient-to-br from-[#2a2ad1] to-[#4a4af1] text-white rounded-xl px-4 py-3 flex items-center justify-center hover:from-[#4a4af1] hover:to-[#2a2ad1] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}