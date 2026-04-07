import { forwardRef } from "react";
import { cn, gerarLinkWhatsApp } from "../../utilitarios";
import { dadosDaAcademia } from "../../configuracoes/dadosDaAcademia";
import { MessageCircle } from "lucide-react";

interface BotaoWhatsAppProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: "primario" | "secundario" | "fantasma";
  tamanho?: "padrao" | "grande" | "pequeno";
  mensagemPersonalizada?: string;
  mostrarIcone?: boolean;
}

export const BotaoWhatsApp = forwardRef<HTMLAnchorElement, BotaoWhatsAppProps>(
  ({ 
    className, 
    variante = "primario", 
    tamanho = "padrao", 
    mensagemPersonalizada, 
    mostrarIcone = true,
    children,
    ...props 
  }, ref) => {
    
    const textoMensagem = mensagemPersonalizada || dadosDaAcademia.contato.mensagemPadrao;
    const href = gerarLinkWhatsApp(dadosDaAcademia.contato.whatsapp, textoMensagem);

    const baseClasses = "inline-flex items-center justify-center gap-2 font-bold tracking-wide transition-all duration-300 ease-in-out uppercase";
    
    const variantes = {
      primario: "bg-accent hover:bg-accent-hover text-dark-bg text-glow shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]",
      secundario: "bg-white text-dark-bg hover:bg-gray-200",
      fantasma: "bg-transparent border border-white/20 text-white hover:bg-white/10"
    };

    const tamanhos = {
      pequeno: "px-4 py-2 text-xs",
      padrao: "px-6 py-3 text-sm",
      grande: "px-8 py-4 text-base"
    };

    return (
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseClasses, variantes[variante], tamanhos[tamanho], className)}
        {...props}
      >
        {mostrarIcone && <MessageCircle className={cn("flex-shrink-0", tamanho === "pequeno" ? "w-4 h-4" : tamanho === "grande" ? "w-[22px] h-[22px] sm:w-6 sm:h-6" : "w-5 h-5")} />}
        {children}
      </a>
    );
  }
);

BotaoWhatsApp.displayName = "BotaoWhatsApp";
