import { motion } from "framer-motion";
import { Dumbbell, Users, Flame, HeartPulse, ShieldCheck, Trophy, ArrowRight } from "lucide-react";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

const IconesMapa: Record<string, React.ElementType> = {
  Dumbbell,
  Users,
  Flame,
  HeartPulse,
  ShieldCheck,
  Trophy
};

export function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black font-display uppercase tracking-tighter text-white mb-6 leading-none">
              <span className="text-accent">—</span> Superioridade<br/>Comprovada
            </h2>
            <p className="text-gray-400 text-lg uppercase tracking-widest font-bold max-w-2xl">
              Nossa estrutura isola você de distrações. Construído para quem treina de verdade.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {dadosDaAcademia.diferenciais.map((item, index) => {
            const IconeComponente = IconesMapa[item.icone] || Dumbbell;

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-dark-card p-10 border border-white/5 hover:border-accent group transition-all duration-300 flex flex-col justify-between min-h-[320px] rounded-sm"
              >
                <div>
                  <div className="mb-8 p-4 bg-dark-bg inline-block border border-white/10 group-hover:border-accent transition-colors duration-300">
                    <IconeComponente className="w-8 h-8 text-gray-500 group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-4 font-display uppercase">{item.titulo}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm font-medium">{item.descricao}</p>
                </div>
                
                <div className="mt-8 flex justify-end">
                  <ArrowRight className="w-5 h-5 text-dark-bg group-hover:text-accent transition-colors duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
