import { Star } from "lucide-react";
import { siteData } from "../data/site-data";

export default function Sobre() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      {/* HEADER / HERO SOBRE */}
      <div className="max-w-4xl mx-auto px-6 mb-20">
        <div>
          <h1 className="text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase font-bold mb-4">Sobre a Artista</h1>
          <h2 className="text-5xl md:text-6xl font-serif text-brand-white mb-8">Tradição, Arte e Cuidado.</h2>
          <div className="space-y-6 text-[#F5E6C8]/80 text-lg leading-relaxed font-light">
            <p>
              Olá, eu sou a {siteData.ownerName}. Na Tranças da Mym, cada trança é feita com atenção aos detalhes, qualidade e estilo. Nosso objetivo é oferecer penteados que valorizem sua beleza e durem por semanas.
            </p>
            <p>
              Com anos de experiência e paixão pela cultura estética das tranças, transformo fios em obras de arte modernas. Mais do que estética, trançar o cabelo é um momento de conexão, resgate de ancestralidade e elevação da autoestima.
            </p>
            <p>
              Acredito que o cabelo é sua coroa. Meu trabalho é garantir que essa coroa seja tecida com o máximo de perfeição, sem causar dores, garantindo a saúde do seu couro cabeludo e fios naturais.
            </p>
          </div>
        </div>
      </div>

      {/* MISSÃO/VISÃO */}
      <div className="bg-[#141414] py-24 mb-24 border-y border-[#D4AF37]/20 relative overflow-hidden shadow-[0_0_30px_rgba(212,175,55,0.05)]">
        <div className="absolute inset-0 bg-brand-gold/5 blur-2xl top-1/4 h-1/2 rounded-full mx-auto w-10/12"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative z-10">
          <div>
            <h3 className="text-[#D4AF37] font-serif text-2xl mb-4">Excelência</h3>
            <p className="text-[#F5E6C8]/70 leading-relaxed">Linhas precisas, nós invisíveis e finalização impecável. A técnica é refinada a cada atendimento.</p>
          </div>
          <div className="md:border-x md:border-[#D4AF37]/20 md:px-12">
            <h3 className="text-[#D4AF37] font-serif text-2xl mb-4">Cuidado</h3>
            <p className="text-[#F5E6C8]/70 leading-relaxed">Tensão controlada. Tranças muito apertadas quebram o cabelo. Nossa prioridade é a saúde capilar.</p>
          </div>
          <div>
            <h3 className="text-[#D4AF37] font-serif text-2xl mb-4">Empoderamento</h3>
            <p className="text-[#F5E6C8]/70 leading-relaxed">Sair da cadeira sentindo-se a sua melhor versão. Confiança refletida no espelho.</p>
          </div>
        </div>
      </div>

      {/* AVALIAÇÕES EXTENDIDAS */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-serif text-brand-white text-center mb-16">Histórias de Clientes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...siteData.testimonials, ...siteData.testimonials].slice(0, 6).map((t, idx) => (
            <div key={idx} className="bg-[#141414] p-8 border border-[#D4AF37]/20 hover:border-brand-gold/50 transition-colors shadow-[0_0_30px_rgba(212,175,55,0.05)]">
              <div className="flex space-x-1 text-[#D4AF37] mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-[#F5E6C8]/80 italic text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex justify-between items-end border-t border-[#D4AF37]/20 pt-4">
                <span className="text-brand-white font-medium">{t.name}</span>
                <span className="text-brand-gold/50 text-[10px] uppercase tracking-[0.2em] font-bold">Avaliação</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
