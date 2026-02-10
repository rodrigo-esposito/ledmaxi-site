import { useState } from 'react';
import { Upload, CheckCircle, User, Mail, FileText, Megaphone } from 'lucide-react';

export default function Material() { 
  const [file, setFile] = useState<File | null>(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [documento, setDocumento] = useState(''); 
  const [campanha, setCampanha] = useState(''); 
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Selecione um vídeo!");
    setLoading(true);

    const formData = new FormData();
    // 'video' é o nome que o n8n vai procurar no campo de dados binários
    formData.append('video', file);
    formData.append('nome_cliente', nome);
    formData.append('email_cliente', email);
    formData.append('documento_cliente', documento);
    formData.append('nome_campanha', campanha);

    try {
      // URL de PRODUÇÃO
      const response = await fetch('https://ledimaxi.app.n8n.cloud/webhook/upload-video', {
        method: 'POST',
        body: formData,
      });

      // Se o n8n retornar sucesso (Status 200)
      if (response.ok) {
        setEnviado(true);
      } else {
        // Tenta ler a mensagem de erro personalizada enviada pelo nó "Respond to Webhook"
        try {
          const errorData = await response.json();
          alert(errorData.message || "Erro ao validar seus dados. Verifique o CPF/CNPJ.");
        } catch (jsonError) {
          // Caso o n8n não retorne um JSON (erro de servidor bruto)
          alert("O servidor encontrou um problema. Verifique se o n8n está Ativo.");
        }
      }
    } catch (error) {
      console.error("Erro conexão:", error);
      alert("Erro na conexão. Verifique sua internet ou se o n8n está Ativo.");
    } finally {
      setLoading(false);
    }
  };

  const formularioValido = file && nome && email && documento && campanha;

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-4 py-12">
      <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Cabeçalho LedMaxi */}
        <div className="bg-[#11118a] py-10 px-8 text-center relative">
          <img src="/logotipo.png" alt="LedMaxi Logo" className="h-20 mx-auto mb-4 drop-shadow-lg" />
          <h2 className="text-white text-xl font-bold tracking-wide uppercase">Configurar Anúncio</h2>
        </div>

        <div className="bg-[#f8fafc] p-8">
          {enviado ? (
            <div className="text-center py-10 animate-in fade-in duration-500">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sucesso!</h2>
              <p className="text-gray-600">Material enviado com sucesso. Em breve você verá <strong>{campanha}</strong> em nossas telas!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-center text-gray-500 text-sm mb-6 font-medium">Preencha os dados abaixo para ativar seu plano</p>

              <div className="space-y-3">
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input required type="text" value={nome} onChange={(e) => setNome(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all shadow-sm"
                    placeholder="Nome Completo / Empresa" />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all shadow-sm"
                    placeholder="E-mail de cadastro" />
                </div>

                <div className="relative">
                  <FileText className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input required type="text" value={documento} onChange={(e) => setDocumento(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all shadow-sm"
                    placeholder="CPF ou CNPJ (apenas números)" />
                </div>

                <div className="relative">
                  <Megaphone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input required type="text" value={campanha} onChange={(e) => setCampanha(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all shadow-sm"
                    placeholder="Nome da Campanha" />
                </div>
              </div>

              <div className="pt-2">
                <input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" id="file-upload" />
                <label htmlFor="file-upload" 
                  className={`flex flex-col items-center justify-center w-full h-28 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                    file ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-white hover:bg-gray-50'
                  }`}>
                  <Upload className={`w-8 h-8 mb-2 ${file ? 'text-green-500' : 'text-gray-400'}`} />
                  <p className="text-[11px] text-gray-500 px-4 text-center font-bold">
                    {file ? <span className="text-green-600 uppercase">{file.name}</span> : "SELECIONE O VÍDEO DO ANÚNCIO"}
                  </p>
                </label>
              </div>

              <button 
                type="submit" 
                disabled={loading || !formularioValido}
                className="w-full bg-[#11118a] text-white py-4 rounded-xl font-extrabold text-lg shadow-xl hover:bg-blue-900 transform active:scale-95 transition-all disabled:opacity-30 disabled:grayscale"
              >
                {loading ? 'ENVIANDO MATERIAL...' : 'FINALIZAR E ATIVAR'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}