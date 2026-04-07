import { MapPin } from "lucide-react";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";
import { BotaoWhatsApp } from "../ui/BotaoWhatsApp";

export function Rodape() {
  return (
    <footer className="bg-black pt-0 pb-12 relative overflow-hidden border-t-4 border-accent">
      
      {/* Banner CTA Brutal - Quebrando o layout */}
      <div className="w-full bg-accent py-16 px-6 relative z-20 shadow-[0_-10px_40px_rgba(239,68,68,0.3)]">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-4xl md:text-6xl font-black font-display uppercase tracking-tighter text-black mb-6">
            Chega de desculpas.
          </h2>
          <p className="text-black/80 font-bold mb-10 max-w-2xl mx-auto text-lg uppercase tracking-wider">
            Sua transformação começa com a decisão de não aceitar mais a mediocridade. Matrículas abertas por tempo limitado.
          </p>
          <BotaoWhatsApp tamanho="grande" className="bg-black text-white hover:bg-dark-card border-2 border-black w-full sm:w-auto px-16 h-16 shadow-2xl">
            COMEÇAR AGORA
          </BotaoWhatsApp>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Coluna 1: Marca */}
          <div>
            <span className="text-3xl font-black font-display tracking-tighter text-white uppercase mb-6 block">
              {dadosDaAcademia.logo}<span className="text-accent text-glow">.</span>
            </span>
            <p className="text-gray-500 font-medium text-sm leading-relaxed max-w-sm">
              Um ambiente projetado para a alta performance física e mental. Sem atalhos, apenas trabalho duro estruturado.
            </p>
          </div>

          {/* Coluna 2: Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent inline-block" /> Navegação
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li><a href="#sobre" className="hover:text-accent transition-colors">Sobre Nós</a></li>
              <li><a href="#diferenciais" className="hover:text-accent transition-colors">Estrutura</a></li>
              <li><a href="#modalidades" className="hover:text-accent transition-colors">Programas</a></li>
              <li><a href="#unidades" className="hover:text-accent transition-colors">Localização</a></li>
            </ul>
          </div>

          {/* Coluna 3: Contatos */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent inline-block" /> Contato Integrado
            </h4>
            <div className="space-y-4 text-gray-400 text-sm">
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent" />
                Matriz: São Paulo, SP
              </p>
              
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center md:flex justify-between items-center text-xs text-gray-600 font-medium uppercase pt-8 border-t border-white/5 tracking-widest">
          <p>© {new Date().getFullYear()} {dadosDaAcademia.nome}. Todos os direitos reservados.</p>
          <p className="mt-4 md:mt-0">Criado para Performance.</p>
        </div>
      </div>
    </footer>
  );
}
