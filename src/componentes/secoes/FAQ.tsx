import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";

export function FAQ() {
  const [aberto, setAberto] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setAberto(aberto === index ? null : index);
  };

  return (
    <section className="py-24 bg-dark-card/50 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-4 text-white">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-400">
            Tire suas dúvidas e venha treinar hoje mesmo.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {dadosDaAcademia.faq.map((item, index) => {
            const isAberto = aberto === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isAberto ? "border-accent/40" : "border-white/5 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className="font-bold text-lg text-white">{item.pergunta}</span>
                  <motion.div
                    animate={{ rotate: isAberto ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${
                      isAberto ? "bg-accent text-dark-bg" : "bg-dark-bg text-gray-400"
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isAberto && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                        {item.resposta}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
