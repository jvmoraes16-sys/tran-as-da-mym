import { Clock, Info, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../data/site-data";

export default function Servicos() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-white mb-6">Nossos Serviços</h1>
        <p className="text-brand-white/70 max-w-2xl mx-auto text-lg">
          Trabalhamos com diversas técnicas de trançado para oferecer o resultado exato que você procura. Qualidade, leveza e durabilidade.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {siteData.services.map((service, index) => (
          <div key={service.id} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
            
            {/* Image */}
            <div className="w-full lg:w-1/2 aspect-[4/5] relative group">
              <div className="absolute inset-0 border border-brand-gold/30 transform translate-x-4 translate-y-4 hidden lg:block"></div>
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover relative z-10 grayscale-[50%] hover:grayscale-0 transition-all duration-700 shadow-[0_0_30px_rgba(212,175,55,0.05)]"
              />
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-serif text-brand-gold mb-4">{service.title}</h2>
              <p className="text-brand-white/80 text-lg leading-relaxed mb-8">
                {service.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10">
                <div className="bg-[#141414] border border-[#D4AF37]/10 p-4 flex flex-col">
                  <span className="flex items-center text-brand-white/50 text-[10px] uppercase tracking-[0.2em] mb-2">
                    <Clock size={12} className="mr-2 text-brand-gold" /> Tempo Médio
                  </span>
                  <span className="text-brand-beige font-medium text-sm">{service.time}</span>
                </div>
                <div className="bg-[#141414] border border-[#D4AF37]/10 p-4 flex flex-col">
                  <span className="flex items-center text-brand-white/50 text-[10px] uppercase tracking-[0.2em] mb-2">
                    <Info size={12} className="mr-2 text-brand-gold" /> Valor Ref.
                  </span>
                  <span className="text-[#D4AF37] font-medium text-sm">{service.price}</span>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-brand-white/60 font-medium mb-4 text-[10px] uppercase tracking-[0.2em] border-b border-[#D4AF37]/20 pb-2">Cuidados Pós-Trança</h3>
                <ul className="space-y-3">
                  {service.aftercare.map((care, i) => (
                    <li key={i} className="flex items-start text-brand-beige/70 text-sm">
                      <CheckCircle2 size={16} className="text-brand-gold mr-3 shrink-0 mt-0.5" />
                      <span>{care}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link 
                to="/agendamento" 
                className="inline-flex justify-center items-center px-8 py-4 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#F5E6C8] transition-colors shadow-[0_0_20px_rgba(212,175,55,0.2)] w-full sm:w-auto mt-6"
              >
                Agendar {service.title}
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {/* ESTILOS PERSONALIZADOS */}
      <div className="max-w-5xl mx-auto px-6 mt-32">
         <div className="bg-[#141414] border border-[#D4AF37]/30 p-10 md:p-16 text-center shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 -mr-32 -mt-32 blur-3xl rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/10 -ml-32 -mb-32 blur-3xl rounded-full"></div>
            <h3 className="text-3xl font-serif text-[#D4AF37] mb-6 relative z-10 transition-transform group-hover:scale-105 duration-500">Procurando um Estilo Personalizado?</h3>
            <p className="text-[#F5E6C8]/70 text-lg mb-10 max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
              Fazemos desenhos criativos, mescla de cores, adição de acessórios e criações exclusivas a partir de referências.
            </p>
            <Link 
              to="/contato" 
              className="inline-flex justify-center items-center px-10 py-5 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] relative z-10"
            >
              Envie sua referência
            </Link>
         </div>
      </div>
    </div>
  );
}
