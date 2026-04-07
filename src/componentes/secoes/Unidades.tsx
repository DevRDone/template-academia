import { motion } from "framer-motion";
import { CopyPlus, Compass } from "lucide-react";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

export function Unidades() {
  return (
    <section id="unidades" className="py-24 bg-dark-card border-t border-dark-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-dark-border pb-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black font-display uppercase tracking-tighter text-white mb-4">
              Nossas <span className="text-accent">Bases</span>
            </h2>
            <p className="text-gray-400 text-lg uppercase tracking-widest font-bold">
              Estruturas padronizadas de alta performance perto de você.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {dadosDaAcademia.unidades.map((unidade, index) => (
            <motion.div 
              key={unidade.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative bg-dark-bg overflow-hidden border border-white/5 hover:border-accent/40 transition-colors duration-500 rounded-none cursor-pointer"
            >
              {/* Imagem com desaturação */}
              <div className="h-64 sm:h-80 w-full relative overflow-hidden">
                <div className="absolute inset-0 bg-dark-bg/60 group-hover:bg-transparent transition-all duration-500 z-10" />
                <img 
                  src={unidade.imagem} 
                  alt={unidade.nome} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Informações */}
              <div className="p-8 relative z-20 bg-gradient-to-t from-dark-bg to-transparent -mt-20 pt-20 border-t-2 border-transparent group-hover:border-accent transition-all duration-300">
                <h3 className="text-2xl font-black font-display uppercase text-white mb-2">{unidade.nome}</h3>
                <p className="text-gray-400 font-medium tracking-wide flex items-center gap-2 uppercase text-sm mb-6">
                  <Compass className="w-4 h-4 text-accent" /> {unidade.endereco}
                </p>
                <a 
                  href={unidade.linkMaps} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:text-accent font-bold uppercase tracking-widest text-xs border border-white/20 hover:border-accent py-3 px-6 transition-all duration-300 w-full justify-center"
                >
                  <CopyPlus className="w-4 h-4" /> VER NO MAPA
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
