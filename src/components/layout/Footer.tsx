import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../../data/site-data";

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4AF37]/20 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 blur-3xl rounded-full"></div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 relative z-10">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-3xl font-serif font-bold text-[#D4AF37] mb-6 block uppercase tracking-[0.2em] transition-transform hover:scale-105 origin-left inline-block">
            MYM
          </Link>
          <p className="text-[#F5E6C8]/70 text-xs uppercase tracking-wider leading-relaxed mb-6 font-medium">
            Especialista em tranças modernas. Beleza, profissionalismo e cuidado em cada detalhe.
          </p>
          <div className="flex space-x-4">
            <a href={siteData.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Links Rápidos</h4>
          <ul className="space-y-4">
            <li><Link to="/servicos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Nossos Serviços</Link></li>
            <li><Link to="/galeria" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Galeria de Estilos</Link></li>
            <li><Link to="/precos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Tabela de Preços</Link></li>
            <li><Link to="/sobre" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Sobre {siteData.ownerName.split(' ')[0]}</Link></li>
            <li><Link to="/faq" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Serviços Populares</h4>
          <ul className="space-y-4">
            <li><Link to="/servicos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Box Braids</Link></li>
            <li><Link to="/servicos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Knotless Braids</Link></li>
            <li><Link to="/servicos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Cornrows (Nagô)</Link></li>
            <li><Link to="/servicos" className="text-brand-white/50 hover:text-[#D4AF37] text-[10px] uppercase tracking-widest transition-colors flex items-center group"><span className="w-0 overflow-hidden group-hover:w-2 group-hover:mr-2 transition-all block h-[1px] bg-[#D4AF37]"></span>Stitch Braids</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Contato</h4>
          <ul className="space-y-4">
            <li className="flex items-start text-brand-white/50 text-[10px] uppercase tracking-widest group cursor-default">
              <MapPin size={14} className="text-[#D4AF37] mr-3 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-brand-white transition-colors">{siteData.address}</span>
            </li>
            <li className="flex items-center text-brand-white/50 text-[10px] uppercase tracking-widest group cursor-default">
              <Phone size={14} className="text-[#D4AF37] mr-3 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-brand-white transition-colors">{siteData.displayPhone}</span>
            </li>
            <li className="flex items-center text-brand-white/50 text-[10px] uppercase tracking-widest group cursor-default">
              <Mail size={14} className="text-[#D4AF37] mr-3 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-brand-white transition-colors">{siteData.email}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-[#D4AF37]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.2em] text-[#F5E6C8]/40 relative z-10">
        <p>&copy; {new Date().getFullYear()} Tranças da Mym. Todos os direitos reservados.</p>
        <p className="mt-4 md:mt-0 text-[#D4AF37]/60">Localizado em: {siteData.address}</p>
      </div>
    </footer>
  );
}
