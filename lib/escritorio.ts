/** Escritório fictício. As mensagens do site vão para o WhatsApp de quem fez a demonstração. */
export const ESCRITORIO = {
  nome: "Dia Certo",
  completo: "Dia Certo Contabilidade",
  lema: "Cada imposto no seu dia.",
  cidade: "Vale do Jequitinhonha/MG",
  endereco: "Rua da Folhinha, 20 (endereço fictício)",
  horario: "Segunda a sexta, das 8h às 18h (exemplo)",
  registro: "CRCMG a confirmar",
  whatsapp: "5531983202569",
  whatsappVisivel: "(31) 98320-2569",
} as const;

export const DEMO = { autor: "Thiago Jardim", site: "https://www.thiagojardim.dev" } as const;

export function whats(texto = `Olá! Vim pelo site da ${ESCRITORIO.completo} e quero falar com o escritório.`) {
  return `https://wa.me/${ESCRITORIO.whatsapp}?text=${encodeURIComponent(texto)}`;
}
