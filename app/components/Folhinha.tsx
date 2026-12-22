"use client";

import { useState } from "react";
import { noTexto, PERFIS, proximos, vencemEm, type Perfil } from "@/lib/agenda";
import { chave, deChave, diaDaSemana, diferenca, feriados, MESES, porExtenso, SEMANA, somarDias, type Dia } from "@/lib/datas";

function faltam(n: number) {
  if (n === 0) return "é hoje";
  if (n === 1) return "é amanhã";
  return `faltam ${n} dias`;
}

function Folha({ dia, hoje, perfil }: { dia: Dia; hoje: Dia; perfil: Perfil }) {
  const semana = diaDaSemana(dia);
  const feriado = feriados(dia.ano).get(chave(dia));
  const vermelho = semana === 0 || Boolean(feriado);
  const vencem = vencemEm(perfil, dia);
  const proximo = proximos(perfil, dia, 1)[0];
  const ehHoje = chave(dia) === chave(hoje);

  return (
    <div className="bloco flex h-full flex-col">
      <div className="flex items-baseline justify-between bg-vermelho px-5 py-2.5 text-folha sm:px-7">
        <span className="titulo text-3xl sm:text-4xl">{MESES[dia.mes - 1]}</span>
        <span className="titulo numeros text-3xl sm:text-4xl">{dia.ano}</span>
      </div>
      <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-3 text-center sm:px-7">
        <p className={`titulo numeros text-[clamp(13rem,58vw,25rem)] -mb-[0.09em] leading-[0.8] lg:text-[min(27rem,52vh)] ${vermelho ? "text-vermelho" : ""}`}>{dia.dia}</p>
        <p className="mt-3 text-xl font-bold">
          {SEMANA[semana]}
          {ehHoje && ", hoje"}
        </p>
        {feriado && <p className="font-bold text-vermelho">{feriado}</p>}
        <div className="mt-4 w-full border-t-2 border-tinta pt-4 text-left">
          {vencem.length > 0 ? (
            <ul className="space-y-1.5">
              {vencem.map((v) => (
                <li key={v.id} className="text-lg leading-snug">
                  <span className="bg-marca px-1 font-extrabold">{v.id === "mei-pedido" ? v.nome : `Vence ${noTexto(v)}`}</span>
                </li>
              ))}
            </ul>
          ) : proximo ? (
            <p className="text-lg leading-snug">
              Nada vence neste dia. Depois vem <strong>{noTexto(proximo)}</strong>, em {porExtenso(proximo.data)}.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function Folhinha({ hoje }: { hoje: string }) {
  const base = deChave(hoje);
  const [perfil, setPerfil] = useState<Perfil>("mei");
  const [dia, setDia] = useState(hoje);
  const [solta, setSolta] = useState<{ n: number; dia: string } | null>(null);
  const lista = proximos(perfil, base, 5);

  function ir(nova: string) {
    if (nova === dia) return;
    setSolta((s) => ({ n: (s?.n ?? 0) + 1, dia }));
    setDia(nova);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div className="order-2 lg:order-1">
        <div className="relative">
          <div aria-live="polite">
            <Folha dia={deChave(dia)} hoje={base} perfil={perfil} />
          </div>
          {solta && (
            <div key={solta.n} aria-hidden className="solta pointer-events-none absolute inset-0" onAnimationEnd={() => setSolta(null)}>
              <Folha dia={deChave(solta.dia)} hoje={base} perfil={perfil} />
            </div>
          )}
        </div>
        <div className="relative mt-7 flex gap-2">
          <button
            type="button"
            disabled={dia === hoje}
            onClick={() => ir(chave(somarDias(deChave(dia), -1)))}
            className="min-h-12 flex-1 border-2 border-tinta px-3 font-bold disabled:border-cinza/50 disabled:text-cinza"
          >
            Dia anterior
          </button>
          <button type="button" onClick={() => ir(chave(somarDias(deChave(dia), 1)))} className="min-h-12 flex-1 bg-tinta px-3 font-bold text-folha">
            Arrancar a folha
          </button>
        </div>
      </div>

      <div className="order-1 lg:order-2">
        <h1 className="titulo text-[clamp(3.5rem,15vw,7.5rem)] lg:text-[clamp(4.5rem,8vw,7.5rem)]">Cada imposto no seu dia.</h1>
        <p className="mt-5 max-w-[34rem] text-xl">Diga o que você tem, e a folhinha mostra só o que vence para você.</p>
        <div role="group" aria-label="O que você tem" className="mt-6 grid grid-cols-3 gap-2">
          {PERFIS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === perfil}
              onClick={() => setPerfil(p.id)}
              className="min-h-14 border-2 border-tinta px-2 py-1.5 text-base font-bold leading-tight sm:text-lg sm:leading-tight aria-pressed:bg-tinta aria-pressed:text-folha"
            >
              {p.nome}
            </button>
          ))}
        </div>
        <ol className="mt-7 hidden border-t-2 border-tinta lg:block" aria-label="Próximos vencimentos">
          {lista.map((v) => (
            <Linha key={v.id + chave(v.data)} v={v} hoje={base} ativo={chave(v.data) === dia} ir={ir} />
          ))}
        </ol>
      </div>

      <div className="order-3 lg:hidden">
        <h2 className="titulo text-4xl">O que vem depois</h2>
        <ol className="mt-3 border-t-2 border-tinta">
          {lista.map((v) => (
            <Linha key={v.id + chave(v.data)} v={v} hoje={base} ativo={chave(v.data) === dia} ir={ir} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function Linha({ v, hoje, ativo, ir }: { v: ReturnType<typeof proximos>[number]; hoje: Dia; ativo: boolean; ir: (d: string) => void }) {
  const n = diferenca(hoje, v.data);
  return (
    <li className="border-b border-tinta/25">
      <button type="button" onClick={() => ir(chave(v.data))} aria-current={ativo ? "date" : undefined} className="flex min-h-14 w-full items-center gap-4 py-2 text-left">
        <span className="titulo numeros w-24 shrink-0 text-3xl">
          {String(v.data.dia).padStart(2, "0")} {MESES[v.data.mes - 1].slice(0, 3)}
        </span>
        <span className="flex-1 text-lg font-bold leading-tight">{v.nome}</span>
        <span className={`numeros shrink-0 px-1.5 text-base font-bold ${n <= 5 ? "bg-marca" : ""}`}>{faltam(n)}</span>
      </button>
    </li>
  );
}
