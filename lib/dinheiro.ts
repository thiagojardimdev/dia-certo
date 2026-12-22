const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const PCT = new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const reais = (centavos: number) => BRL.format(centavos / 100);
export const porcento = (n: number) => PCT.format(n);
