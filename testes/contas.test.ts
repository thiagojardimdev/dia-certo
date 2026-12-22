import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { aliquotaEfetiva, contaSimples, custoFuncionario, SIMPLES, type Anexo } from "../lib/fiscal.ts";
import { limiteAbrindoEm, meiEm2027 } from "../lib/mei.ts";

type Casos = {
  simples: { anexo: Anexo; receita12: string; mes: string; faixa: number; das: string }[];
  fatorR: { fs12: string; rbt12: string; receita_mes: string; anexo: Anexo; das: string; no_outro_anexo: string }[];
  tabelas: Record<Anexo, [string, string, string][]>;
};
const casos = JSON.parse(readFileSync(new URL("./casos-oficiais.json", import.meta.url), "utf8")) as Casos;
const c = (v: string) => Math.round(Number(v) * 100);

test("tabelas do Simples iguais às oficiais, nos cinco anexos", () => {
  for (const [anexo, faixas] of Object.entries(casos.tabelas) as [Anexo, [string, string, string][]][]) {
    assert.deepEqual(
      SIMPLES[anexo].map((f) => [f.ate, Number((f.aliquota * 100).toFixed(2)), f.deduzir]),
      faixas.map((f) => f.map(Number)),
      anexo,
    );
  }
});

test("DAS dos casos oficiais, ao centavo", () => {
  for (const x of casos.simples) {
    const a = aliquotaEfetiva(x.anexo, c(x.receita12));
    assert.equal(a.faixa, x.faixa, JSON.stringify(x));
    assert.equal(Math.round(c(x.mes) * a.efetiva), c(x.das), JSON.stringify(x));
  }
});

test("fator R muda de anexo exatamente em 28%", () => {
  for (const x of casos.fatorR) {
    const r = contaSimples("tecnico", c(x.rbt12), c(x.receita_mes), c(x.fs12));
    assert.equal(r?.anexo, x.anexo);
    assert.equal(r?.das, c(x.das));
    assert.equal(r?.fatorR?.dasNoOutro, c(x.no_outro_anexo));
  }
});

test("Simples não responde sem receita nem acima de R$ 3,6 milhões", () => {
  assert.equal(contaSimples("comercio", 0, 100, 0), null);
  assert.equal(contaSimples("comercio", 3_600_000_01, 100, 0), null);
  assert.ok(contaSimples("comercio", 3_600_000_00, 100, 0));
});

test("MEI: viradas em R$ 81 mil, R$ 97.200 e R$ 110 mil", () => {
  const tom = (v: number) => meiEm2027(v)?.tom;
  assert.equal(meiEm2027(0), null);
  assert.deepEqual([81_000_00, 97_200_00, 97_200_01, 110_000_00, 110_000_01].map(tom), ["sim", "sim", "pedir", "pedir", "nao"]);
  assert.match(meiEm2027(81_000_00)!.texto, /dentro do limite/);
  assert.match(meiEm2027(81_000_01)!.texto, /menos de 20%/);
});

test("MEI aberto no meio do ano", () => {
  assert.equal(limiteAbrindoEm(1), 110_000_00);
  assert.equal(limiteAbrindoEm(8), 45_833_35);
  assert.equal(limiteAbrindoEm(12), 9_166_67);
});

test("custo do funcionário conferido à mão", () => {
  assert.equal(custoFuncionario("simples", 2_000_00, 0).total, 2_400_01);
  // MEI: 2.000 + 160 + 60 + 166,67 + 55,56 + 11% de 222,23
  assert.equal(custoFuncionario("mei", 2_000_00, 0).total, 2_466_68);
  // INSS à parte: 2.000 + 160 + 440 (22%) + 166,67 + 55,56 + 30% de 222,23
  assert.equal(custoFuncionario("fora", 2_000_00, 0).total, 2_888_90);
  assert.equal(custoFuncionario("simples", 2_000_00, 200_00).totalMes, 2_240_00);
  assert.equal(custoFuncionario("simples", 2_000_00, 100_00).totalMes, 2_160_00);
});
