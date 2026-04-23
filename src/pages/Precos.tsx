import { Info } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../data/site-data";

export default function Precos() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-brand-white mb-6">Tabela de Preços Base</h1>
          <p className="text-brand-white/70 text-lg">
            Valores de referência para Box Braids e Knotless. O valor final pode variar de acordo com a espessura, quantidade de cabelo natural e detalhes extra do design escolhido.
          </p>
        </div>

        <div className="bg-[#141414] border border-[#D4AF37]/20 overflow-hidden mb-12 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
          <div className="grid grid-cols-3 bg-[#0B0B0B]/80 border-b border-[#D4AF37]/20 text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] p-4 sm:p-6 backdrop-blur-sm">
            <div className="col-span-1">Comprimento</div>
            <div className="col-span-1 text-center">Tempo Est.</div>
            <div className="col-span-1 text-right">Valor</div>
          </div>
          
          <div className="divide-y divide-[#D4AF37]/10">
            {siteData.pricing.map((item, idx) => (
              <div key={idx} className="grid grid-cols-3 p-4 sm:p-6 hover:bg-[#D4AF37]/5 transition-colors items-center group relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#D4AF37] scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                <div className="col-span-1 font-medium text-brand-white group-hover:text-[#D4AF37] transition-colors pl-2">{item.length}</div>
                <div className="col-span-1 text-center text-[#F5E6C8]/50 text-[11px] font-mono tracking-widest">{item.times}</div>
                <div className="col-span-1 text-right font-serif text-xl sm:text-2xl text-[#D4AF37] drop-shadow-[0_0_10px_rgba(212,175,55,0.2)]">{item.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#141414] border border-[#D4AF37]/30 p-6 sm:p-8 mb-16 shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 -mr-16 -mt-16 blur-2xl"></div>
          <h3 className="flex items-center text-[#D4AF37] font-bold mb-6 uppercase tracking-[0.2em] text-[10px] border-b border-[#D4AF37]/10 pb-4 relative z-10">
            <Info size={14} className="text-[#D4AF37] mr-3" />
            Informações Importantes
          </h3>
          <ul className="space-y-4 text-[#F5E6C8]/70 text-[15px] relative z-10">
            <li className="flex items-start">
              <span className="text-[#D4AF37] mr-3 font-serif">I.</span> 
              <span><strong className="text-brand-white font-medium">Inclusão de Cabelo:</strong> Podemos incluir o cabelo sintético (Jumbo) no valor final ou você pode trazer o seu material. Consulte as opções no WhatsApp.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#D4AF37] mr-3 font-serif">II.</span> 
              <span><strong className="text-brand-white font-medium">Sinal de Agendamento:</strong> É necessário o pagamento de 30% de sinal para reserva de horário. O valor é abatido do total no dia.</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#D4AF37] mr-3 font-serif">III.</span> 
              <span><strong className="text-brand-white font-medium">Outros Estilos:</strong> Para Nagô, Stitch Braids e desenhos, o valor é passado mediante avaliação de foto/referência.</span>
            </li>
          </ul>
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/agendamento" 
            className="inline-block px-10 py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#F5E6C8] transition-colors shadow-[0_0_30px_rgba(212,175,55,0.2)]"
          >
            Fazer Orçamento Exato
          </Link>
        </div>
      </div>
    </div>
  );
}
