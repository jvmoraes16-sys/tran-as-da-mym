import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { siteData } from "../data/site-data";

export default function Contato() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-brand-white mb-6">Fale Conosco</h1>
          <p className="text-brand-white/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Dúvidas, orçamentos personalizados ou parcerias? Entre em contato por um de nossos canais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-[#141414] border border-[#D4AF37]/20 p-10 text-center hover:border-[#D4AF37]/40 transition-colors shadow-[0_0_30px_rgba(212,175,55,0.05)] group relative overflow-hidden">
            <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="w-16 h-16 mx-auto bg-black flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37] transition-colors mb-6 relative z-10 shadow-inner">
              <Phone className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif text-brand-white mb-4 relative z-10">WhatsApp / Telefone</h3>
            <p className="text-[#F5E6C8]/60 mb-6 text-[15px] relative z-10 tracking-wider">{siteData.displayPhone}</p>
            <a 
              href={`https://wa.me/${siteData.phone}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#F5E6C8] transition-colors relative z-10 inline-flex items-center group-hover:underline underline-offset-4"
            >
              Chamar agora
            </a>
          </div>

          <div className="bg-[#141414] border border-[#D4AF37]/20 p-10 text-center hover:border-[#D4AF37]/40 transition-colors shadow-[0_0_30px_rgba(212,175,55,0.05)] group relative overflow-hidden">
            <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="w-16 h-16 mx-auto bg-black flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37] transition-colors mb-6 relative z-10 shadow-inner">
              <MapPin className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif text-brand-white mb-4 relative z-10">Localização</h3>
            <p className="text-[#F5E6C8]/60 mb-6 text-sm relative z-10 leading-relaxed font-light">{siteData.address}</p>
            <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] relative z-10 border-t border-[#D4AF37]/20 pt-4 block">
              Atendimento com hora marcada
            </span>
          </div>

          <div className="bg-[#141414] border border-[#D4AF37]/20 p-10 text-center hover:border-[#D4AF37]/40 transition-colors shadow-[0_0_30px_rgba(212,175,55,0.05)] group md:col-span-2 lg:col-span-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <div className="w-16 h-16 mx-auto bg-black flex items-center justify-center border border-[#D4AF37]/20 group-hover:border-[#D4AF37] transition-colors mb-6 relative z-10 shadow-inner">
              <Instagram className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif text-brand-white mb-4 relative z-10">Redes Sociais</h3>
            <p className="text-[#F5E6C8]/60 mb-6 text-[15px] relative z-10 tracking-widest">@trancas_da.mym</p>
            <a 
              href={siteData.social.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#F5E6C8] transition-colors relative z-10 inline-flex items-center group-hover:underline underline-offset-4"
            >
              Seguir no Instagram
            </a>
          </div>

        </div>

        <div className="bg-[#141414] p-10 md:p-16 border border-[#D4AF37]/30 flex flex-col items-center justify-center text-center max-w-3xl mx-auto shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 -mr-16 -mt-16 blur-3xl"></div>
          <Clock className="w-12 h-12 text-[#D4AF37] mb-6 opacity-80 mix-blend-screen" />
          <h3 className="text-3xl font-serif text-[#D4AF37] mb-6">Horário de Funcionamento</h3>
          <div className="w-16 h-[1px] bg-[#D4AF37]/30 mb-8"></div>
          <p className="text-[#F5E6C8]/70 text-lg leading-relaxed font-light">
            Terça a Sábado: <strong className="text-[#F5E6C8] font-normal tracking-wider ml-2">08:00 às 19:00</strong><br />
            Domingo e Segunda: <strong className="text-[#D4AF37] font-normal tracking-wider ml-2 text-sm uppercase">Fechado</strong>
          </p>
        </div>

      </div>
    </div>
  );
}
