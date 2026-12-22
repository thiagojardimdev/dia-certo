import { ajustar, chave, diaDaSemana, feriados, somarDias, type Ajuste, type Dia } from "./datas.ts";

export type Perfil = "mei" | "simples" | "funcionario";

export const PERFIS: { id: Perfil; nome: string }[] = [
  { id: "mei", nome: "Sou MEI" },
  { id: "simples", nome: "Empresa no Simples" },
  { id: "funcionario", nome: "Tenho funcionário" },
];

type Regra = { id: string; nome: string; artigo: "o" | "a"; perfis: Perfil[]; quando: (ano: number, mes: number) => Dia | null };

const noDia = (dia: number, ajuste: Ajuste, soNoMes?: number) => (ano: number, mes: number) => (soNoMes && soNoMes !== mes ? null : ajustar({ ano, mes, dia }, ajuste));

/** Quinto dia útil para salário: o sábado conta e o Carnaval também; se cair no sábado, o pagamento em banco sai na sexta. */
function quintoDiaUtil(ano: number, mes: number): Dia {
  const nacionais = feriados(ano);
  let d: Dia = { ano, mes, dia: 1 };
  let conta = 0;
  for (;;) {
    const nome = nacionais.get(chave(d));
    if (diaDaSemana(d) !== 0 && (!nome || nome === "Carnaval" || nome === "Corpus Christi")) conta++;
    if (conta === 5) return ajustar(d, "antecipa");
    d = somarDias(d, 1);
  }
}

const so = (ano: number, mes: number, dia: number) => (a: number, m: number) => (a === ano && m === mes ? { ano, mes, dia } : null);

const REGRAS: Regra[] = [
  { id: "mei-pedido", nome: "Último dia para pedir a volta ao MEI", artigo: "o", perfis: ["mei"], quando: so(2027, 1, 29) },
  { id: "defis", nome: "Declaração anual do Simples (Defis)", artigo: "a", perfis: ["simples"], quando: so(2027, 3, 31) },
  { id: "das-mei", nome: "DAS do MEI", artigo: "o", perfis: ["mei"], quando: noDia(20, "posterga") },
  { id: "dasn", nome: "Declaração anual do MEI", artigo: "a", perfis: ["mei"], quando: noDia(31, "fixo", 5) },
  { id: "das", nome: "Guia do Simples (DAS)", artigo: "a", perfis: ["simples"], quando: noDia(20, "posterga") },
  { id: "salario", nome: "Salário (5º dia útil)", artigo: "o", perfis: ["funcionario"], quando: quintoDiaUtil },
  { id: "fgts", nome: "FGTS", artigo: "o", perfis: ["funcionario"], quando: noDia(20, "antecipa") },
  { id: "inss", nome: "INSS e IR da folha", artigo: "o", perfis: ["funcionario"], quando: noDia(20, "antecipa") },
  { id: "13-1", nome: "1ª parcela do 13º", artigo: "a", perfis: ["funcionario"], quando: noDia(30, "antecipa", 11) },
  { id: "13-2", nome: "2ª parcela do 13º", artigo: "a", perfis: ["funcionario"], quando: noDia(20, "antecipa", 12) },
];

export type Vencimento = { id: string; nome: string; artigo: "o" | "a"; data: Dia };

/** "o FGTS", "a guia do Simples": minúscula só quando a palavra não é sigla. */
export function noTexto(v: Vencimento) {
  const sigla = /^[A-Z]{2}|^\d/.test(v.nome);
  return `${v.artigo} ${sigla ? v.nome : v.nome[0].toLowerCase() + v.nome.slice(1)}`;
}

function doMes(perfil: Perfil, ano: number, mes: number): Vencimento[] {
  return REGRAS.filter((r) => r.perfis.includes(perfil)).flatMap((r) => {
    const data = r.quando(ano, mes);
    return data ? [{ id: r.id, nome: r.nome, artigo: r.artigo, data }] : [];
  });
}

const seguinte = (ano: number, mes: number) => (mes === 12 ? { ano: ano + 1, mes: 1 } : { ano, mes: mes + 1 });

export function vencemEm(perfil: Perfil, dia: Dia) {
  return doMes(perfil, dia.ano, dia.mes).filter((v) => chave(v.data) === chave(dia));
}

export function proximos(perfil: Perfil, de: Dia, quantos: number) {
  const inicio = chave(de);
  const achados: Vencimento[] = [];
  let { ano, mes } = de;
  for (let i = 0; i < 14 && achados.length < quantos; i++) {
    achados.push(...doMes(perfil, ano, mes).filter((v) => chave(v.data) >= inicio));
    ({ ano, mes } = seguinte(ano, mes));
  }
  return achados.sort((a, b) => chave(a.data).localeCompare(chave(b.data))).slice(0, quantos);
}

