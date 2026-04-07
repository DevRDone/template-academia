import { motion } from "framer-motion";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

export function Modalidades() {
  return (
    <section id="modalidades" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black font-display uppercase tracking-tighter text-white mb-4">
            Escolha seu <span className="text-accent">Campo de Batalha</span>
          </h2>
          <div className="w-24 h-1.5 bg-accent mx-auto mt-6" />
        </div>

        <div className="flex flex-col gap-16">
          {dadosDaAcademia.modalidades.map((mod, index) => {
            const isReverso = index % 2 !== 0;

            return (
              <motion.div 
                key={mod.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col ${isReverso ? 'md:flex-row-reverse' : 'md:flex-row'} gap-0 items-stretch bg-dark-card border border-white/5 hover:border-white/20 transition-colors`}
              >
                {/* Imagem */}
                <div className="w-full md:w-1/2 relative min-h-[300px] overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 z-10 hover:bg-transparent transition-colors duration-500" />
                  <img 
                    src={mod.imagem} 
                    alt={mod.nome}
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" 
                  />
                </div>

                {/* Texto */}
                <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center relative">
                  <div className="absolute top-8 right-8 text-accent/10 font-display font-black text-8xl select-none pointer-events-none">
                    0{index + 1}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 uppercase tracking-tight relative z-10">
                    {mod.nome}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8 relative z-10">
                    {mod.descricao}
                  </p>
                  
                  <div className="w-12 h-1 bg-accent/30 relative z-10" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
