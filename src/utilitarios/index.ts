import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Função utilitária para mesclar classes Tailwind condicionalmente.
 * Evita conflitos de classes e mantém o código limpo.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formata um número de telefone para incluir no link do WhatsApp.
 * Remove caracteres que não sejam números.
 */
export function formatarNumeroWhatsApp(numero: string): string {
  return numero.replace(/\D/g, '');
}

/**
 * Gera o link do WhatsApp com mensagem codificada para a URL.
 */
export function gerarLinkWhatsApp(numero: string, mensagem: string): string {
  const numeroFormatado = formatarNumeroWhatsApp(numero);
  const mensagemCodificada = encodeURIComponent(mensagem);
  return `https://wa.me/55${numeroFormatado}?text=${mensagemCodificada}`;
}
