import { useState } from "react";
import { siteData } from "../data/site-data";
import { X, ZoomIn } from "lucide-react";

export default function Galeria() {
  const [filter, setFilter] = useState<string>("Todos");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ["Todos", "Box Braids", "Knotless", "Nagô", "Kids"];

  const filteredGallery = filter === "Todos" 
    ? [...siteData.gallery, ...siteData.gallery, ...siteData.gallery] // Duplicando para ter mais volume visual na demo
    : [...siteData.gallery, ...siteData.gallery, ...siteData.gallery].filter(item => item.category === filter);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-white mb-6">Galeria de Estilos</h1>
        <p className="text-brand-white/70 max-w-2xl mx-auto text-lg mb-12">
          Explore nossos trabalhos mais recentes. Da delicadeza das knotless ao design marcante das tranças nagô.
        </p>
        
        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16 px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 sm:px-8 py-3 w-[45%] sm:w-auto text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.2em] uppercase font-bold transition-all shadow-[0_0_15px_rgba(212,175,55,0.05)] ${
                filter === cat 
                  ? "bg-brand-gold text-black border border-brand-gold" 
                  : "bg-[#141414] border border-[#D4AF37]/20 text-brand-white/70 hover:border-brand-gold hover:text-brand-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de Fotos */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredGallery.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-[4/5] overflow-hidden cursor-pointer border border-[#D4AF37]/10"
              onClick={() => setSelectedImage(item.url)}
            >
              <img 
                src={item.url} 
                alt={`${item.category} trabalho`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#0B0B0B]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <ZoomIn className="text-brand-gold w-10 h-10 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-black/90 text-[#D4AF37] border border-[#D4AF37]/30 text-[10px] px-3 py-1 uppercase tracking-widest">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Visualização Ampliada */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" onClick={() => setSelectedImage(null)}>
          <div className="absolute inset-0 bg-[#0B0B0B]/95 backdrop-blur-sm"></div>
          <button 
            className="absolute top-6 right-6 text-[#D4AF37] hover:text-[#F5E6C8] z-10 transition-colors"
            onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
          >
            <X size={32} />
          </button>
          <img 
            src={selectedImage} 
            alt="Visualização Ampliada" 
            className="relative z-10 max-h-[90vh] max-w-full object-contain border border-[#D4AF37]/20 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
