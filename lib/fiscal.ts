/** Tabelas e contas. Tudo em centavos inteiros na entrada e na saída; cada tabela tem a vigência ao lado. */
export const CONFERIDO_EM = "22/12/2026";

export type FaixaSimples = { ate: number; aliquota: number; deduzir: number };
export type Anexo = "I" | "II" | "III" | "IV" | "V";

/** LC 123/2006, Anexos I a V, faixas 1 a 5 (até R$ 3,6 milhões): iguais em 2026 e 2027. Valores em reais. */
export const SIMPLES: Record<Anexo, FaixaSimples[]> = {
  I: [
    { ate: 180_000, aliquota: 0.04, deduzir: 0 },
    { ate: 360_000, aliquota: 0.073, deduzir: 5_940 },
    { ate: 720_000, aliquota: 0.095, deduzir: 13_860 },
    { ate: 1_800_000, aliquota: 0.107, deduzir: 22_500 },
    { ate: 3_600_000, aliquota: 0.143, deduzir: 87_300 },
  ],
  II: [
    { ate: 180_000, aliquota: 0.045, deduzir: 0 },
    { ate: 360_000, aliquota: 0.078, deduzir: 5_940 },
    { ate: 720_000, aliquota: 0.1, deduzir: 13_860 },
    { ate: 1_800_000, aliquota: 0.112, deduzir: 22_500 },
    { ate: 3_600_000, aliquota: 0.147, deduzir: 85_500 },
  ],
  III: [
    { ate: 180_000, aliquota: 0.06, deduzir: 0 },
    { ate: 360_000, aliquota: 0.112, deduzir: 9_360 },
    { ate: 720_000, aliquota: 0.135, deduzir: 17_640 },
    { ate: 1_800_000, aliquota: 0.16, deduzir: 35_640 },
    { ate: 3_600_000, aliquota: 0.21, deduzir: 125_640 },
  ],
  IV: [
    { ate: 180_000, aliquota: 0.045, deduzir: 0 },
    { ate: 360_000, aliquota: 0.09, deduzir: 8_100 },
    { ate: 720_000, aliquota: 0.102, deduzir: 12_420 },
    { ate: 1_800_000, aliquota: 0.14, deduzir: 39_780 },
    { ate: 3_600_000, aliquota: 0.22, deduzir: 183_780 },
  ],
  V: [
    { ate: 180_000, aliquota: 0.155, deduzir: 0 },
    { ate: 360_000, aliquota: 0.18, deduzir: 4_500 },
    { ate: 720_000, aliquota: 0.195, deduzir: 9_900 },
    { ate: 1_800_000, aliquota: 0.205, deduzir: 17_100 },
    { ate: 3_600_000, aliquota: 0.23, deduzir: 62_100 },
  ],
};

export const LIMITE_CONTA_SIMPLES = 3_600_000_00;

export function aliquotaEfetiva(anexo: Anexo, receita12: number) {
  const faixas = SIMPLES[anexo];
  const reais = receita12 / 100;
  const i = faixas.findIndex((f) => reais <= f.ate);
  const n = i === -1 ? faixas.length - 1 : i;
  const f = faixas[n];
  return { faixa: n + 1, nominal: f.aliquota, deduzir: f.deduzir, efetiva: reais <= 0 ? f.aliquota : (reais * f.aliquota - f.deduzir) / reais };
}

export type Atividade = "comercio" | "industria" | "servico" | "tecnico" | "obra";

export const ATIVIDADES: { id: Atividade; nome: string; exemplo: string }[] = [
  { id: "comercio", nome: "Comércio", exemplo: "loja, mercado, farmácia, restaurante" },
  { id: "industria", nome: "Fábrica", exemplo: "móveis, confecção, produção própria" },
  { id: "servico", nome: "Serviço do dia a dia", exemplo: "oficina, salão, escola, conserto" },
  { id: "tecnico", nome: "Serviço técnico", exemplo: "clínica, engenharia, programação, publicidade" },
  { id: "obra", nome: "Obra, limpeza ou vigilância", exemplo: "construção, faxina, segurança, advocacia" },
];

export type ContaSimples = {
  anexo: Anexo;
  faixa: number;
  nominal: number;
  deduzir: number;
  efetiva: number;
  das: number;
  fatorR?: { valor: number; folhaPara28: number; dasNoOutro: number };
};

export function contaSimples(atividade: Atividade, receita12: number, receitaMes: number, folha12: number): ContaSimples | null {
  if (receita12 <= 0 || receita12 > LIMITE_CONTA_SIMPLES) return null;
  const direto: Partial<Record<Atividade, Anexo>> = { comercio: "I", industria: "II", servico: "III", obra: "IV" };
  // comparação em inteiros: folha / receita >= 28%
  const passou = folha12 * 100 >= receita12 * 28;
  const anexo = direto[atividade] ?? (passou ? "III" : "V");
  const a = aliquotaEfetiva(anexo, receita12);
  const conta: ContaSimples = { anexo, ...a, das: Math.round(receitaMes * a.efetiva) };
  if (atividade === "tecnico") {
    conta.fatorR = {
      valor: Math.floor((folha12 * 10_000) / receita12) / 10_000,
      folhaPara28: Math.max(0, Math.ceil((receita12 * 28) / 100) - folha12),
      dasNoOutro: Math.round(receitaMes * aliquotaEfetiva(passou ? "V" : "III", receita12).efetiva),
    };
  }
  return conta;
}

export type Patrao = "mei" | "simples" | "fora";

export const PATROES: { id: Patrao; nome: string; exemplo: string }[] = [
  { id: "mei", nome: "MEI", exemplo: "até dois funcionários em 2027, com salário mínimo ou piso da categoria" },
  { id: "simples", nome: "Simples", exemplo: "comércio, fábrica e a maior parte dos serviços" },
  { id: "fora", nome: "Simples de obra, limpeza ou vigilância", exemplo: "paga o INSS do patrão à parte" },
];

export type LinhaConta = { nome: string; valor: number; nota?: string };

/** Custo mensal médio: o que sai no mês mais a parte de 13º e férias que precisa ser guardada. */
export function custoFuncionario(patrao: Patrao, salario: number, valeTransporte: number, rat = 0.02) {
  const taxaInss = patrao === "mei" ? 0.03 : patrao === "fora" ? 0.2 + rat : 0;
  const encargos = 0.08 + taxaInss;
  const decimo = Math.round(salario / 12);
  const ferias = Math.round(salario / 12 / 3);
  const passagem = Math.max(0, valeTransporte - Math.round(salario * 0.06));
  const fgts = Math.round(salario * 0.08);
  const inss = Math.round(salario * taxaInss);
  const sobre = Math.round((decimo + ferias) * encargos);
  const mes: LinhaConta[] = [
    { nome: "Salário", valor: salario },
    { nome: "FGTS (8%)", valor: fgts },
  ];
  if (inss) mes.push({ nome: patrao === "mei" ? "INSS do patrão (3%)" : "INSS do patrão e seguro de acidente", valor: inss });
  if (passagem) mes.push({ nome: "Vale-transporte", valor: passagem, nota: "já sem os 6% descontados do salário" });
  const guardar: LinhaConta[] = [
    { nome: "13º salário (1/12)", valor: decimo },
    { nome: "Adicional de férias (1/3)", valor: ferias },
    { nome: "Encargos sobre 13º e férias", valor: sobre },
  ];
  const soma = (l: LinhaConta[]) => l.reduce((t, x) => t + x.valor, 0);
  return { mes, guardar, totalMes: soma(mes), totalGuardar: soma(guardar), total: soma(mes) + soma(guardar) };
}
