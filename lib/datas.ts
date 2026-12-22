export type Dia = { ano: number; mes: number; dia: number };

export const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export const SEMANA = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

const MS_DIA = 86_400_000;

function utc({ ano, mes, dia }: Dia) {
  return Date.UTC(ano, mes - 1, dia);
}

function deUtc(ms: number): Dia {
  const d = new Date(ms);
  return { ano: d.getUTCFullYear(), mes: d.getUTCMonth() + 1, dia: d.getUTCDate() };
}

export function somarDias(d: Dia, n: number): Dia {
  return deUtc(utc(d) + n * MS_DIA);
}

export function diferenca(de: Dia, ate: Dia) {
  return Math.round((utc(ate) - utc(de)) / MS_DIA);
}

export function diaDaSemana(d: Dia) {
  return new Date(utc(d)).getUTCDay();
}

export function chave(d: Dia) {
  return `${d.ano}-${String(d.mes).padStart(2, "0")}-${String(d.dia).padStart(2, "0")}`;
}

export function deChave(c: string): Dia {
  const [ano, mes, dia] = c.split("-").map(Number);
  return { ano, mes, dia };
}

/** Data de hoje no fuso de Minas, qualquer que seja o relógio de quem abre o site. */
export function hojeEmMinas(agora = new Date()): Dia {
  return deChave(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(agora));
}

function pascoa(ano: number): Dia {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  return { ano, mes, dia: ((h + l - 7 * m + 114) % 31) + 1 };
}

const FIXOS: [number, number, string][] = [
  [1, 1, "Confraternização Universal"],
  [4, 21, "Tiradentes"],
  [5, 1, "Dia do Trabalho"],
  [9, 7, "Independência"],
  [10, 12, "Nossa Senhora Aparecida"],
  [11, 2, "Finados"],
  [11, 15, "Proclamação da República"],
  [11, 20, "Consciência Negra"],
  [12, 25, "Natal"],
];

const guardados = new Map<number, Map<string, string>>();

/** Feriados nacionais e dias sem expediente bancário (Carnaval e Corpus Christi). Feriado municipal não entra. */
export function feriados(ano: number) {
  const pronto = guardados.get(ano);
  if (pronto) return pronto;
  const p = pascoa(ano);
  const lista = new Map<string, string>(FIXOS.map(([mes, dia, nome]) => [chave({ ano, mes, dia }), nome]));
  lista.set(chave(somarDias(p, -48)), "Carnaval");
  lista.set(chave(somarDias(p, -47)), "Carnaval");
  lista.set(chave(somarDias(p, -2)), "Sexta-feira Santa");
  lista.set(chave(somarDias(p, 60)), "Corpus Christi");
  guardados.set(ano, lista);
  return lista;
}

export function diaUtil(d: Dia) {
  const s = diaDaSemana(d);
  return s !== 0 && s !== 6 && !feriados(d.ano).has(chave(d));
}

export type Ajuste = "posterga" | "antecipa" | "fixo";

export function ajustar(d: Dia, regra: Ajuste): Dia {
  if (regra === "fixo") return d;
  let r = d;
  while (!diaUtil(r)) r = somarDias(r, regra === "posterga" ? 1 : -1);
  return r;
}

export function ultimoDia(ano: number, mes: number): Dia {
  return somarDias(mes === 12 ? { ano: ano + 1, mes: 1, dia: 1 } : { ano, mes: mes + 1, dia: 1 }, -1);
}

export function porExtenso(d: Dia) {
  return `${d.dia} de ${MESES[d.mes - 1]}`;
}
