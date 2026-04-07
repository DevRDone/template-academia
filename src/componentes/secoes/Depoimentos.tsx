import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

export function Depoimentos() {
  return (
    <section id="depoimentos" className="py-24 bg-dark-bg border-t border-dark-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black font-display uppercase tracking-tighter text-white mb-4">
            A Prova Está nos <span className="text-accent">Resultados</span>
          </h2>
          <p className="text-gray-400 text-lg uppercase tracking-widest font-bold">Não seja apenas mais um número. Seja a exceção.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dadosDaAcademia.depoimentos.map((dep, index) => (
            <motion.div 
              key={dep.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-card p-8 border-l-4 border-accent flex flex-col justify-between"
            >
              <div>
                <div className="flex text-accent mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-8 relative z-10 text-lg font-medium leading-relaxed">
                  "{dep.texto}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-6">
                <div className="w-12 h-12 bg-dark-bg border border-white/20 flex items-center justify-center font-bold text-gray-500 font-display">
                  {dep.nome.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-white uppercase text-sm">{dep.nome}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{dep.papel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
