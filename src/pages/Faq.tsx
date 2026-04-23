import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { siteData } from "../data/site-data";

export default function Faq() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#0B0B0B]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-brand-white mb-6">Dúvidas Frequentes</h1>
          <p className="text-brand-white/70 text-lg">
            Tudo o que você precisa saber antes de agendar o seu horário com a {siteData.ownerName.split(' ')[0]}.
          </p>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {siteData.faqs.map((faq, index) => (
            <Accordion.Item 
              key={index} 
              value={`item-${index}`}
              className="bg-[#141414] border border-[#D4AF37]/20 shadow-[0_0_30px_rgba(212,175,55,0.05)] overflow-hidden data-[state=open]:border-[#D4AF37]/40 transition-colors"
            >
              <Accordion.Header className="flex">
                <Accordion.Trigger className="flex flex-1 items-center justify-between py-6 px-6 text-left font-serif text-lg text-brand-white hover:text-[#D4AF37] transition-colors group">
                  {faq.question}
                  <ChevronDown 
                    className="text-[#D4AF37]/50 group-hover:text-[#D4AF37] transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180 shrink-0 ml-4" 
                    aria-hidden
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-[#F5E6C8]/70 text-[15px] leading-relaxed data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up font-light">
                <div className="px-6 pb-8 pt-0 border-t border-[#D4AF37]/10 mx-6 mt-2">
                  <div className="mt-4">{faq.answer}</div>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <div className="mt-20 text-center bg-[#141414] p-10 md:p-16 border border-[#D4AF37]/30 shadow-[0_0_30px_rgba(212,175,55,0.05)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-[#D4AF37]/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/10 -mr-24 -mt-24 blur-3xl rounded-full"></div>
          <h3 className="text-3xl font-serif text-[#D4AF37] mb-6 relative z-10 transition-transform group-hover:scale-105 duration-500">Ainda tem dúvidas?</h3>
          <p className="text-[#F5E6C8]/70 mb-10 text-lg relative z-10 font-light">
            Nossa equipe de atendimento está pronta para ajudar você a escolher o melhor estilo e tirar todas as suas dúvidas.
          </p>
          <Link 
            to="/contato" 
            className="inline-flex justify-center items-center px-10 py-5 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#D4AF37] hover:text-black transition-colors shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] relative z-10"
          >
            Fale Conosco
          </Link>
        </div>
      </div>
    </div>
  );
}
