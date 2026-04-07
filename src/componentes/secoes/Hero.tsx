import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";
import { BotaoWhatsApp } from "../ui/BotaoWhatsApp";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const tituloOriginal = dadosDaAcademia.hero.headline;
  const palavras = tituloOriginal.split(" ");

  const containerTittle = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const wordVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Cinematográfico e Overlay Fade */}
      <motion.div 
        style={{ scale: scaleImage }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={dadosDaAcademia.hero.imagemBackground} 
          alt="Ambiente Elite Academia" 
          className="w-full h-full object-cover filter grayscale opacity-60"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-transparent to-dark-bg z-0" />
      <div className="absolute inset-0 bg-dark-bg/60 z-0" />

      {/* Conteúdo Centralizado */}
      <motion.div 
        style={{ opacity: yOpacity }}
        className="relative z-10 container mx-auto px-6 max-w-5xl flex flex-col items-center text-center mt-12 md:mt-10"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-none border border-accent/40 bg-accent/5 backdrop-blur-sm"
        >
          <span className="w-2 h-2 bg-accent animate-pulse" />
          <span className="text-xs font-bold text-accent tracking-[0.2em] uppercase">Status: Matrículas Abertas</span>
        </motion.div>
        
        {/* Título com Stagger Animado */}
        <motion.h1 
          variants={containerTittle}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-8xl lg:text-[7.5rem] font-black font-display uppercase leading-[0.85] tracking-tighter mb-8 text-white"
        >
          {palavras.map((palavra, index) => (
            <motion.span key={index} variants={wordVariant} className="inline-block mr-4 mb-2">
              {palavra === "TITÃS" || palavra === "RESULTADOS" || index === palavras.length - 1 ? (
                <span className="text-accent text-glow">{palavra}</span>
              ) : (
                palavra
              )}
            </motion.span>
          ))}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed tracking-wide"
        >
          {dadosDaAcademia.hero.subheadline}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full sm:w-auto"
        >
          <BotaoWhatsApp tamanho="grande" variante="primario" className="w-[90%] max-w-[340px] sm:max-w-none sm:w-auto h-14 sm:h-16 px-6 sm:px-12 text-base sm:text-lg">
            {dadosDaAcademia.hero.cta}
          </BotaoWhatsApp>
          <a href="#sobre" className="text-white hover:text-accent font-bold uppercase tracking-widest text-sm transition-colors border-b border-transparent hover:border-accent pb-1">
            EXPLORAR O MÉTODO
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
