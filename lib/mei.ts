/** Limites do MEI em centavos: LC 123/2006 (2026) e LC 238/2026 (2027 e 2028). Não vale para caminhoneiro. */
export const LIMITE_MEI = { 2026: 81_000_00, 2027: 110_000_00, 2028: 140_000_00 } as const;
export const MEI_MES_2027 = 9_166_67;
export const TOLERANCIA_2026 = 97_200_00;

export type RespostaMei = { tom: "sim" | "pedir" | "nao"; titulo: string; texto: string; passos: string[] };

/** Para quem era MEI o ano de 2026 inteiro. */
export function meiEm2027(receita2026: number): RespostaMei | null {
  if (receita2026 <= 0) return null;
  if (receita2026 <= LIMITE_MEI[2026])
    return {
      tom: "sim",
      titulo: "Pode continuar.",
      texto: "Você ficou dentro do limite de 2026, de R$ 81 mil. Não precisa pedir nada.",
      passos: ["Pagar o DAS todo mês, até o dia 20", "Entregar a declaração anual do MEI até 31 de maio"],
    };
  if (receita2026 <= TOLERANCIA_2026)
    return {
      tom: "sim",
      titulo: "Pode continuar.",
      texto: "Você passou dos R$ 81 mil, mas por menos de 20%, e cabe no limite novo.",
      passos: ["Avisar a Receita do excesso e conferir em janeiro se o cadastro segue como MEI", "Pagar o imposto sobre o que passou do limite de 2026", "Entregar a declaração anual com o valor certo"],
    };
  if (receita2026 <= LIMITE_MEI[2027])
    return {
      tom: "pedir",
      titulo: "Dá, mas precisa pedir.",
      texto: "Você passou do limite de 2026 em mais de 20%. Cabe no limite de 2027, só que a volta não é automática.",
      passos: ["Fazer o pedido no Portal do Simples entre 4 e 29 de janeiro de 2027", "Avisar a Receita do excesso, se ainda não avisou", "Acertar os impostos de 2026 como microempresa"],
    };
  return {
    tom: "nao",
    titulo: "Em 2027, não.",
    texto: "O faturamento passou de R$ 110 mil, o limite de 2027. O caminho agora é a microempresa.",
    passos: ["Passar o cadastro para microempresa", "Acertar os impostos de 2026", "Usar a conta do Simples, aqui ao lado, para ter uma ideia do valor"],
  };
}

/** Limite proporcional de quem abre em 2027. */
export function limiteAbrindoEm(mes: number) {
  return mes <= 1 ? LIMITE_MEI[2027] : Math.min(LIMITE_MEI[2027], MEI_MES_2027 * (13 - mes));
}
