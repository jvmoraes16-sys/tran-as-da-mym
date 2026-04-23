import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const links = [
    { name: "Início", path: "/" },
    { name: "Serviços", path: "/servicos" },
    { name: "Galeria", path: "/galeria" },
    { name: "Preços", path: "/precos" },
    { name: "Sobre", path: "/sobre" },
    { name: "FAQ", path: "/faq" },
    { name: "Contato", path: "/contato" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b border-[#D4AF37]/10 ${
        scrolled ? "bg-[#0B0B0B]/95 backdrop-blur-md shadow-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Link to="/" className="text-[#D4AF37] text-2xl tracking-[0.2em] font-serif font-bold uppercase transition-transform hover:scale-105">
            MYM
          </Link>
          <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.4em] text-[#F5E6C8]/60 border-l border-[#D4AF37]/40 pl-3">
            Tranças Profissionais
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[11px] font-medium tracking-[0.2em] uppercase transition-colors hover:text-[#D4AF37] ${
                location.pathname === link.path ? "text-[#D4AF37] border-b border-[#D4AF37]" : "text-brand-white/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/agendamento"
            className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] font-bold text-[10px] uppercase tracking-widest rounded-none hover:bg-[#D4AF37] hover:text-black transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)]"
          >
            Agendar
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-brand-white hover:text-[#D4AF37] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Alternar menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#D4AF37]/10 shadow-lg py-4 flex flex-col items-center animate-in slide-in-from-top-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`w-full text-center py-4 text-[12px] font-bold tracking-[0.2em] uppercase transition-colors ${
                location.pathname === link.path ? "text-[#D4AF37] bg-white/5" : "text-brand-white/80 active:bg-white/5"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="w-full px-6 pt-4 pb-2">
            <Link
              to="/agendamento"
              className="block w-full text-center py-4 bg-[#D4AF37] text-black font-bold text-[12px] uppercase tracking-widest rounded-none hover:bg-[#F5E6C8] transition-colors shadow-[0_0_20px_rgba(212,175,55,0.2)]"
            >
              Agendar Agora
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
