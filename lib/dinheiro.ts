const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const PCT = new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const reais = (centavos: number) => BRL.format(centavos / 100);
export const porcento = (n: number) => PCT.format(n);

/** Valor pronto para o campo: "2.000" ou "1.954,30". */
export function paraCampo(centavos: number) {
  if (!centavos) return "";
  return (centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: centavos % 100 ? 2 : 0 });
}

const PONTO_ABERTO = /\.\d{0,2}$/;

/**
 * Lê o que está no campo e devolve o texto arrumado e o valor em centavos.
 * Um ponto digitado fica em aberto: com até dois algarismos depois são centavos ("1954.32"); com três, milhar ("1.954").
 * Ao apagar, só continua em aberto o ponto que já estava: "1.954" menos um algarismo é 195, não 1,95.
 */
export function lerCampo(bruto: string, anterior = "", apagando = false) {
  const aberto = !bruto.includes(",") && PONTO_ABERTO.test(bruto) && (!apagando || PONTO_ABERTO.test(anterior));
  const corte = aberto ? bruto.lastIndexOf(".") : bruto.indexOf(",");
  const inteiro = (corte < 0 ? bruto : bruto.slice(0, corte)).replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 9);
  const decimal = corte < 0 ? null : bruto.slice(corte).replace(/\D/g, "").slice(0, 2);
  const milhar = inteiro.replace(/\B(?=(\d{3})+$)/g, ".");
  return {
    texto: decimal === null ? milhar : `${milhar || "0"}${aberto ? "." : ","}${decimal}`,
    centavos: Number(inteiro || 0) * 100 + Number((decimal ?? "").padEnd(2, "0")),
  };
}
