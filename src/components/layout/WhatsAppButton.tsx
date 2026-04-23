import { siteData } from "../../data/site-data";

export default function WhatsAppButton() {
  const whatsappLink = `https://wa.me/${siteData.phone}?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20agendamentos.`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-16 right-8 flex items-center gap-4 bg-[#D4AF37] px-6 py-3 shadow-[0_10px_30px_rgba(212,175,55,0.2)] cursor-pointer group z-50 hover:-translate-y-1 transition-transform"
      aria-label="Falar no WhatsApp"
    >
      <div className="flex flex-col items-end">
        <span className="text-[8px] uppercase tracking-widest text-brand-black/60 font-sans">Dúvidas?</span>
        <span className="text-[11px] font-bold text-brand-black uppercase tracking-wider italic font-serif">Falar no WhatsApp</span>
      </div>
      <div className="w-8 h-8 flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="black" className="w-5 h-5 transition-transform group-hover:scale-110"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.846-2.546-2.933-2.661-.087-.116-.706-.94-.706-1.792 0-.853.43-1.273.587-1.446.113-.124.312-.174.453-.174.145 0 .29 0 .42.008.135.005.317-.05.497.39.187.456.637 1.551.694 1.667.058.116.094.253.015.41-.065.145-.116.217-.232.354l-.151.159c-.116.124-.239.253-.102.485.137.232.613.985 1.303 1.6 1.135 1.011 1.64 1.096 1.886 1.185.246.088.391.074.536-.088.145-.161.623-.724.79-.97.167-.247.334-.203.564-.116.232.088 1.463.689 1.717.818.254.13.42.195.48.303.065.109.065.623-.079 1.03z"/></svg>
      </div>
    </a>
  );
}
