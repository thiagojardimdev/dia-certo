import assert from "node:assert/strict";
import { test } from "node:test";
import { lerCampo, paraCampo } from "../lib/dinheiro.ts";

function digitar(teclas: string) {
  let r = { texto: "", centavos: 0 };
  for (const t of teclas) r = lerCampo(r.texto + t, r.texto);
  return r;
}

test("digitar com vírgula guarda os centavos", () => {
  assert.deepEqual(digitar("1954,32"), { texto: "1.954,32", centavos: 1_954_32 });
  assert.deepEqual(digitar("2000"), { texto: "2.000", centavos: 2_000_00 });
  assert.deepEqual(digitar("1954,3"), { texto: "1.954,3", centavos: 1_954_30 });
  assert.deepEqual(digitar("1954,329"), { texto: "1.954,32", centavos: 1_954_32 });
  assert.deepEqual(digitar(",5"), { texto: "0,5", centavos: 50 });
});

test("ponto serve de milhar e de centavos", () => {
  assert.deepEqual(digitar("1.954,32"), { texto: "1.954,32", centavos: 1_954_32 });
  assert.deepEqual(digitar("2.000"), { texto: "2.000", centavos: 2_000_00 });
  assert.deepEqual(digitar("100.000"), { texto: "100.000", centavos: 100_000_00 });
  assert.deepEqual(digitar("1.250.000,50"), { texto: "1.250.000,50", centavos: 1_250_000_50 });
  assert.equal(digitar("1954.32").centavos, 1_954_32);
  assert.equal(paraCampo(digitar("1954.32").centavos), "1.954,32");
});

test("colar valores prontos", () => {
  for (const v of ["R$ 1.954,32", "1954,32", "1954.32", "1.954,32"]) assert.equal(lerCampo(v).centavos, 1_954_32, v);
  assert.equal(lerCampo("1954.3", "17.954,32").centavos, 1_954_30);
  assert.equal(lerCampo("100.000").centavos, 100_000_00);
  assert.equal(lerCampo("abc").centavos, 0);
});

test("apagar não transforma milhar em centavos", () => {
  assert.deepEqual(lerCampo("1.95", "1.954", true), { texto: "195", centavos: 195_00 });
  assert.deepEqual(lerCampo("1.954,", "1.954,3", true), { texto: "1.954,", centavos: 1_954_00 });
  assert.equal(lerCampo("1.954.3", "1.954.32", true).centavos, 1_954_30);
  assert.deepEqual(lerCampo("", "2", true), { texto: "", centavos: 0 });
});

test("ao sair do campo, o valor fica completo", () => {
  assert.deepEqual([0, 2_000_00, 1_954_30, 50].map(paraCampo), ["", "2.000", "1.954,30", "0,50"]);
});
