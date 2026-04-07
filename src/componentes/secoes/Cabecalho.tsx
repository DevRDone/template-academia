import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";
import { BotaoWhatsApp } from "../ui/BotaoWhatsApp";

export function Cabecalho() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
        scrolled ? "bg-dark-bg border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.8)]" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black font-display tracking-tighter text-white uppercase">
            {dadosDaAcademia.logo}
          </span>
          <span className="w-1.5 h-1.5 bg-accent text-glow" />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
          <a href="#sobre" className="hover:text-accent transition-colors">Método</a>
          <a href="#diferenciais" className="hover:text-accent transition-colors">Diferenciais</a>
          <a href="#modalidades" className="hover:text-accent transition-colors">Modalidades</a>
          <a href="#unidades" className="hover:text-accent transition-colors">Unidades</a>
        </nav>

        <BotaoWhatsApp variante="primario" tamanho="pequeno" className="hidden sm:flex border border-accent/50 bg-black text-accent hover:bg-accent hover:text-black">
          AGENDE UMA VISITA
        </BotaoWhatsApp>
      </div>
    </motion.header>
  );
}
