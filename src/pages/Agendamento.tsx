import { CheckCircle2, MessageCircle } from "lucide-react";
import { siteData } from "../data/site-data";

export default function Agendamento() {
  const whatsappLink = `https://wa.me/${siteData.phone}?text=Ol%C3%A1%21%20Quero%20agendar%20um%20hor%C3%A1rio%20para%20fazer%20trancas.`;

  const steps = [
    {
      title: "1. Escolher Estilo",
      desc: "Selecione o modelo desejado em nossa Galeria ou tenha uma foto de referência pronta."
    },
    {
      title: "2. Enviar Foto do Cabelo",
      desc: "Para avaliarmos volume e comprimento do seu cabelo natural."
    },
    {
      title: "3. Confirmar Valor",
      desc: "Passaremos o orçamento exato baseado nas suas informações."
    },
    {
      title: "4. Pagar Sinal",
      desc: "Realize o Pix de 30% para garantir sua vaga na agenda."
    },
    {
      title: "5. Confirmar Horário",
      desc: "Pronto! Agendamento confirmado. Te passaremos as orientações prévias."
    }
  ];

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D4AF37]/5 blur-[100px] z-0 pointer-events-none"></div>
          <h1 className="text-5xl font-serif text-[#D4AF37] mb-6 relative z-10">Como Agendar</h1>
          <p className="text-[#F5E6C8]/70 max-w-2xl mx-auto text-lg leading-relaxed relative z-10 font-light">
            Nosso processo de agendamento é feito 100% via WhatsApp para garantir um atendimento personalizado. Explicamos tudo passo a passo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          
          <div className="space-y-12 relative">
            <div className="absolute left-[23px] top-10 bottom-10 w-[1px] bg-gradient-to-b from-[#D4AF37]/50 via-[#D4AF37]/10 to-transparent hidden sm:block"></div>
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start relative z-10 group cursor-default">
                <div className="shrink-0 w-12 h-12 bg-[#0B0B0B] border border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-colors duration-300 flex items-center justify-center text-[#D4AF37] font-serif text-xl font-bold shadow-[0_0_15px_rgba(212,175,55,0.1)] relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                  <span className="relative z-10">{index + 1}</span>
                </div>
                <div className="pt-2">
                  <h3 className="text-[#D4AF37] font-serif text-xl mb-2 group-hover:scale-[1.02] transform origin-left transition-transform duration-300">{step.title}</h3>
                  <p className="text-[#F5E6C8]/60 leading-relaxed text-[15px] font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#141414] border border-[#D4AF37]/20 p-10 lg:p-16 text-center text-brand-white shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden group">
             {/* Decorative element */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 -mr-16 -mt-16 blur-3xl group-hover:bg-[#D4AF37]/20 transition-colors duration-700"></div>
             
             <MessageCircle className="w-16 h-16 mx-auto mb-6 text-[#D4AF37] opacity-80" />
             <h3 className="text-3xl font-serif text-[#F5E6C8] font-bold mb-6 group-hover:text-[#D4AF37] transition-colors">Pronta para começar?</h3>
             <p className="text-[#F5E6C8]/70 mb-10 text-lg relative z-10">
               Estamos aguardando sua mensagem para transformar seu visual. Responderemos o mais rápido possível!
             </p>
             <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-8 py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#F5E6C8] transition-colors shadow-[0_0_30px_rgba(212,175,55,0.2)] w-full relative z-10"
              >
                Agendar pelo WhatsApp
              </a>
              
              <div className="mt-8 flex items-center justify-center text-[#D4AF37]/60 text-xs tracking-widest uppercase font-medium relative z-10">
                 <CheckCircle2 size={14} className="mr-2 text-[#D4AF37]" />
                 Atendimento online ágil
              </div>
          </div>
        </div>

      </div>
    </div>
  );
}
