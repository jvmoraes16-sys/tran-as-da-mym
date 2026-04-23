import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../data/site-data";

export default function Home() {
  const whatsappLink = `https://wa.me/${siteData.phone}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20meu%20hor%C3%A1rio!`;

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/qFgDBZQZ/IMG-20250828-WA0180.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent" />
          <div className="absolute inset-0 bg-brand-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center md:text-left flex flex-col md:items-start items-center">
          <span className="text-brand-gold text-xs uppercase tracking-[0.5em] mb-4 block">Beleza & Estilo Urbano</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-white leading-tight mb-6 max-w-4xl drop-shadow-lg">
            Tranças incríveis <br className="hidden md:block" />
            <span className="italic text-brand-beige">que destacam</span> <br className="hidden md:block"/> sua beleza.
          </h1>
          <p className="text-lg md:text-xl text-brand-beige/60 font-light max-w-2xl mb-10 leading-relaxed font-sans">
            Tranças profissionais, duráveis e feitas sob medida para elevar sua autoestima e celebrar sua ancestralidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link 
              to="/agendamento" 
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold text-brand-black text-center font-bold uppercase tracking-widest text-[11px] outline-none shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:bg-brand-gold-light active:bg-[#C5A030] hover:-translate-y-1 transition-all duration-300"
            >
              Agendar Horário
            </Link>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-brand-beige/30 text-brand-beige text-center font-bold uppercase tracking-widest text-[11px] outline-none hover:border-brand-gold hover:text-brand-gold active:bg-brand-gold/10 transition-all duration-300"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* PORTFÓLIO SECTION */}
      <section className="py-24 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[10px] tracking-widest text-brand-gold uppercase mb-4">Inspire-se</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-white mb-6">Nosso Portfólio</h3>
            <p className="text-brand-white/70 max-w-2xl mx-auto px-4 md:px-0">
              Box Braids, Knotless, Nagô e estilos Infantis. Encontre a trança perfeita para você.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.gallery.slice(0, 6).map((item, index) => (
              <div key={index} className="group relative aspect-[4/5] overflow-hidden bg-brand-black border border-brand-gold/10">
                <img 
                  src={item.url} 
                  alt={`Trança ${item.category}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-brand-white font-serif text-xl tracking-wide border-b border-brand-gold pb-1">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/galeria" className="inline-flex items-center text-brand-gold hover:text-brand-gold-light uppercase tracking-widest text-sm font-bold transition-colors group">
              Ver Galeria Completa
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVIÇOS SECTION */}
      <section className="py-24 bg-[#0B0B0B] border-y border-[#D4AF37]/20 shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-gold/5 blur-3xl opacity-50 w-full h-[500px]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-[10px] tracking-widest text-[#D4AF37] uppercase mb-4 font-bold">Especialidades</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-brand-white">Nossos Serviços</h3>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.services.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-[#141414] border border-[#D4AF37]/20 overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                <div className="aspect-[4/3] overflow-hidden border-b border-brand-gold/10">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-serif text-brand-white mb-2 group-hover:text-brand-gold transition-colors">{service.title}</h4>
                  <p className="text-brand-white/50 text-[10px] uppercase tracking-widest mb-6 h-10">{service.shortDesc}</p>
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-medium border-t border-brand-gold/10 pt-4 mb-6">
                    <span className="text-[#F5E6C8]">{service.time}</span>
                  </div>
                  <Link 
                    to={`/agendamento`} 
                    className="block w-full py-3 border border-brand-gold/20 text-brand-gold text-center font-bold uppercase tracking-widest text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors"
                  >
                    Agendar Horário
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/servicos" className="inline-flex items-center text-[#D4AF37] hover:text-[#F5E6C8] uppercase tracking-widest text-[10px] font-bold transition-colors group">
              Ver Todos os Serviços
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SOBRE SECTION */}
      <section className="py-24 bg-[#141414] border-b border-[#D4AF37]/20 shadow-[0_0_30px_rgba(212,175,55,0.05)] relative">
        <div className="absolute inset-0 bg-brand-gold/5 blur-3xl opacity-30 -right-[50%] h-full rounded-full"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div>
            <h2 className="text-[10px] tracking-[0.5em] text-[#D4AF37] uppercase mb-4 font-bold">A Artista</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-white mb-8">Quem é a {siteData.ownerName.split(' ')[0]}</h3>
            <p className="text-[#F5E6C8]/80 text-lg leading-relaxed mb-6 px-4 sm:px-0">
              Na Tranças da Mym, cada trança é feita com atenção aos detalhes, qualidade e estilo. Nosso objetivo é oferecer penteados que valorizem sua beleza e durem por semanas.
            </p>
            <p className="text-[#F5E6C8]/60 leading-relaxed mb-10 px-4 sm:px-0">
              Com anos de experiência e paixão pela cultura estética das tranças, transformo fios em obras de arte modernas. Acredito que o cabelo é sua coroa, e meu trabalho é garantir que ela seja tecida com perfeição.
            </p>
            <div className="mt-8">
               <Link to="/sobre" className="inline-block pb-1 border-b border-[#D4AF37]/40 text-[#D4AF37] hover:text-[#F5E6C8] hover:border-[#F5E6C8] transition-colors uppercase tracking-[0.2em] text-[10px] font-bold">
                 Conheça mais sobre {siteData.ownerName.split(' ')[0]}
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS SECTION */}
      <section className="py-24 bg-[#0B0B0B] border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase mb-4 font-bold">Avaliações</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-white mb-4">O que dizem nossas clientes</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.testimonials.map((t, idx) => (
              <div key={idx} className="bg-[#141414] p-8 border border-[#D4AF37]/20 relative mt-6 hover:border-[#D4AF37]/50 transition-colors shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                <div className="absolute -top-6 left-8 bg-[#0B0B0B] p-2 border border-[#D4AF37]/40 rounded-full shadow-lg">
                  <div className="flex space-x-1 text-[#D4AF37]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-[#F5E6C8]/80 italic leading-relaxed text-[15px] mb-8 mt-4">"{t.text}"</p>
                <div className="flex items-center border-t border-[#D4AF37]/10 pt-4">
                  <div className="w-10 h-10 bg-black flex items-center justify-center text-[#D4AF37] font-serif font-bold text-xl mr-4 uppercase border border-[#D4AF37]/20 shadow-inner">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-brand-white font-medium text-sm">{t.name}</h4>
                    <p className="text-brand-gold/50 text-[10px] uppercase tracking-widest mt-1">Cliente Verificada</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="py-12 bg-black border-b border-brand-gold/10 overflow-hidden">
        <div className="max-w-[2000px] mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-serif text-brand-white flex items-center">
              Siga no Instagram <span className="ml-2 text-brand-gold font-sans font-bold">@trancasdamym</span>
            </h3>
            <a href={siteData.social.instagram} className="text-brand-white/50 hover:text-brand-gold transition-colors">
              Ver Perfil
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {[...siteData.gallery, ...siteData.gallery].slice(0, 6).map((item, idx) => (
              <a href={siteData.social.instagram} key={`ig-${idx}`} className="group relative aspect-square overflow-hidden bg-brand-black block">
                 <img 
                  src={item.url} 
                  alt="Postagem Instagram" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-white"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-32 bg-brand-gold overflow-hidden">
        <div className="absolute inset-0 bg-[#0B0B0B] opacity-5"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595426113941-6eada72e90f2?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-brand-black font-bold mb-8">Pronta para transformar seu visual?</h2>
          <p className="text-[#0B0B0B]/80 text-xl mb-12 max-w-2xl mx-auto">
            Garanta seu horário e experimente o poder e a beleza de tranças perfeitamente executadas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/agendamento" 
              className="px-10 py-5 bg-[#0B0B0B] text-[#D4AF37] text-center font-bold uppercase tracking-widest text-[10px] hover:bg-neutral-900 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:-translate-y-1"
            >
              Agendar Horário
            </Link>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-transparent border-2 border-[#0B0B0B] text-[#0B0B0B] text-center font-bold uppercase tracking-widest text-[10px] hover:bg-[#0B0B0B] hover:text-[#D4AF37] transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
