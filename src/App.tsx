import { useState } from 'react';
import Hero from './components/Hero.tsx';
import Problem from './components/Problem.tsx';
import Solutions from './components/Solutions.tsx';
import Services from './components/Services.tsx'; 
import Precos from './components/Precos.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';
import ChatBot from './components/ChatBot.tsx';
import { Bot } from 'lucide-react';

function App() {
  const [showChatBot, setShowChatBot] = useState(false);

  return (
    <div className="min-h-screen bg-white relative">
      <Hero />

      {/* Seção de Preços duplicada */}
      <Precos />

      <Problem />
      <Solutions />
      <Services />  

      {/* Seção de Preços original */}
      <Precos />

      <Contact />
      <Footer />
      <WhatsAppButton />

      {/* Botão flutuante do ChatBot */}
      {!showChatBot && (
        <button
          onClick={() => setShowChatBot(true)}
          className="fixed bottom-6 left-6 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full p-4 shadow-2xl transition-all transform hover:scale-110 z-40 group"
        >
          <Bot className="w-7 h-7" />
          <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Tire suas dúvidas aqui!
          </span>
        </button>
      )}

      {/* Janela do ChatBot */}
      <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />
    </div>
  );
}

export default App;
