import { motion } from "framer-motion";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

export function Sobre() {
  return (
    <section id="sobre" className="py-0 relative bg-dark-bg min-h-[80vh] flex items-center border-t border-dark-border">
      <div className="flex flex-col lg:flex-row w-full h-full">
        {/* Lado Esquerdo - Manifesto */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden">
          {/* Efeito sutil no fundo black */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-dark-bg to-dark-bg pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-xl relative z-10"
          >
            <div className="w-16 h-1 bg-accent mb-8 shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight leading-none mb-8 text-white">
              {dadosDaAcademia.sobre.titulo}
            </h2>
            
            <h3 className="text-xl md:text-2xl font-bold text-gray-300 mb-6 uppercase tracking-wide">
              {dadosDaAcademia.sobre.textoCurto}
            </h3>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {dadosDaAcademia.sobre.textoLongo}
            </p>
          </motion.div>
        </div>

        {/* Lado Direito - Imagem Impactante */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-full relative filter grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-dark-bg/40 z-10"
            initial={{ opacity: 1 }}
            whileInView={{ opacity: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
          />
          <img 
            src={dadosDaAcademia.sobre.imagem} 
            alt="Mente e Físico" 
            className="w-full h-full object-cover"
          />
          {/* Sombra de sangria (Bleed shadow) conectando esquerdo/direito no desktop */}
          <div className="hidden lg:block absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-dark-bg to-transparent z-20" />
        </div>
      </div>
    </section>
  );
}
