"use client";

import { useState } from "react";
import { mensagem, SERVICOS } from "@/lib/documentos";
import { whats } from "@/lib/escritorio";

export function Documentos() {
  const [id, setId] = useState(SERVICOS[0].id);
  const [marcados, setMarcados] = useState<Record<string, string[]>>({});
  const servico = SERVICOS.find((s) => s.id === id) ?? SERVICOS[0];
  const tenho = new Set(marcados[id] ?? []);
  const texto = mensagem(servico, tenho);

  function alternar(item: string) {
    setMarcados((m) => {
      const atual = m[id] ?? [];
      return { ...m, [id]: atual.includes(item) ? atual.filter((x) => x !== item) : [...atual, item] };
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <div>
        <div role="group" aria-label="O que você precisa resolver" className="flex flex-wrap gap-2">
          {SERVICOS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === id}
              onClick={() => setId(s.id)}
              className="min-h-12 border-2 border-tinta px-4 font-bold aria-pressed:bg-tinta aria-pressed:text-folha"
            >
              {s.nome}
            </button>
          ))}
        </div>
        <ul className="mt-6 border-t-2 border-tinta">
          {servico.itens.map((item) => (
            <li key={item.id} className="border-b border-linha">
              <label className="flex cursor-pointer items-start gap-4 py-3.5">
                <input
                  type="checkbox"
                  checked={tenho.has(item.id)}
                  onChange={() => alternar(item.id)}
                  className="mt-0.5 size-6 shrink-0 accent-petroleo"
                />
                <span>
                  <span className={tenho.has(item.id) ? "bg-marca font-bold" : "font-bold"}>{item.nome}</span>
                  {item.nota && <span className="block text-base text-cinza">{item.nota}</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="numeros font-bold" aria-live="polite">
          {tenho.size} de {servico.itens.length} separados
        </p>
        <p className="mt-2 max-h-96 overflow-y-auto whitespace-pre-line border-2 border-tinta bg-parede p-5 text-base">{texto}</p>
        <a
          href={whats(texto)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-14 items-center justify-center bg-petroleo px-6 text-lg font-bold text-folha hover:bg-petroleo-fundo"
        >
          Enviar a lista pelo WhatsApp
        </a>
        <p className="mt-3 text-base text-cinza">Você confere e pode mudar o texto antes de enviar. Não mande foto de documento por aqui: o escritório diz como.</p>
      </div>
    </div>
  );
}
