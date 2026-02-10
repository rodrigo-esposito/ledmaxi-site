import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero.tsx';
import Problem from './components/Problem.tsx';
import Solutions from './components/Solutions.tsx';
import Services from './components/Services.tsx'; 
import Precos from './components/Precos.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import WhatsAppButton from './components/WhatsAppButton.tsx';
import ChatBot from './components/ChatBot.tsx';
import UploadVideo from './components/Material.tsx'; // Importando o que você acabou de criar
import { Bot } from 'lucide-react';

// Criamos uma função para a sua Landing Page não sumir
function LandingPage({ showChatBot, setShowChatBot }: any) {
  return (
    <>
      <Hero />
      <Precos />
      <Problem />
      <Solutions />
      <Services />  
      <Precos />
      <Contact />
      <Footer />
      <WhatsAppButton />
      {!showChatBot && (
        <button
          onClick={() => setShowChatBot(true)}
          className="fixed bottom-6 left-6 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full p-4 shadow-2xl transition-all transform hover:scale-110 z-40 group"
        >
          <Bot className="w-7 h-7" />
        </button>
      )}
      <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />
    </>
  );
}

function App() {
  const [showChatBot, setShowChatBot] = useState(false);

  return (
    <div className="min-h-screen bg-white relative">
      <Routes>
        {/* Quando estiver na home, mostra a Landing Page original */}
        <Route path="/" element={<LandingPage showChatBot={showChatBot} setShowChatBot={setShowChatBot} />} />
        
        {/* Quando digitar /upload, mostra a sua nova página */}
        <Route path="/upload" element={<UploadVideo />} />
      </Routes>
    </div>
  );
}

export default App;