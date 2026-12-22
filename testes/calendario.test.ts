import assert from "node:assert/strict";
import { test } from "node:test";
import { proximos } from "../lib/agenda.ts";
import { ajustar, chave, diferenca, feriados, hojeEmMinas } from "../lib/datas.ts";

test("feriados móveis de 2027", () => {
  const f = feriados(2027);
  assert.equal(f.get("2027-02-08"), "Carnaval");
  assert.equal(f.get("2027-02-09"), "Carnaval");
  assert.equal(f.get("2027-03-26"), "Sexta-feira Santa");
  assert.equal(f.get("2027-05-27"), "Corpus Christi");
});

test("vencimentos do DAS no primeiro semestre de 2027", () => {
  const de = { ano: 2027, mes: 1, dia: 1 };
  const das = proximos("simples", de, 6).filter((v) => v.id === "das").map((v) => chave(v.data));
  assert.deepEqual(das.slice(0, 4), ["2027-01-20", "2027-02-22", "2027-03-22", "2027-04-20"]);
  const mei = proximos("mei", de, 9).map((v) => `${v.id} ${chave(v.data)}`);
  assert.ok(mei.includes("mei-pedido 2027-01-29") && mei.includes("dasn 2027-05-31"));
});

test("FGTS antecipa e salário sai no 5º dia útil", () => {
  assert.equal(chave(ajustar({ ano: 2027, mes: 2, dia: 20 }, "antecipa")), "2027-02-19");
  const jan = proximos("funcionario", { ano: 2027, mes: 1, dia: 1 }, 1)[0];
  assert.equal(`${jan.id} ${chave(jan.data)}`, "salario 2027-01-07");
});

test("data de hoje segue Minas, não o servidor", () => {
  assert.deepEqual(hojeEmMinas(new Date("2027-01-01T02:30:00Z")), { ano: 2026, mes: 12, dia: 31 });
  assert.equal(diferenca({ ano: 2026, mes: 12, dia: 22 }, { ano: 2027, mes: 1, dia: 20 }), 29);
});
