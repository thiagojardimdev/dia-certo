"use client";

import { useId, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { lerCampo, paraCampo, porcento, reais } from "@/lib/dinheiro";
import { ATIVIDADES, CONFERIDO_EM, contaSimples, custoFuncionario, LIMITE_CONTA_SIMPLES, PATROES, type Atividade, type LinhaConta, type Patrao } from "@/lib/fiscal";
import { whats } from "@/lib/escritorio";
import { LIMITE_MEI, limiteAbrindoEm, meiEm2027 } from "@/lib/mei";
import { MESES } from "@/lib/datas";

const CONTAS = [
  { id: "mei", nome: "Ainda posso ser MEI em 2027?" },
  { id: "funcionario", nome: "Quanto custa um funcionário?" },
  { id: "simples", nome: "Quanto pago no Simples?" },
] as const;

export function Calculadoras() {
  const [conta, setConta] = useState<(typeof CONTAS)[number]["id"]>("mei");
  return (
    <>
      <div role="group" aria-label="Escolha a conta" className="grid gap-2 lg:grid-cols-3">
        {CONTAS.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === conta}
            onClick={() => setConta(c.id)}
            className="titulo min-h-16 border-2 border-tinta px-5 py-3 text-left text-3xl aria-pressed:bg-vermelho aria-pressed:text-folha"
          >
            {c.nome}
          </button>
        ))}
      </div>
      <div className="mt-8">
        {conta === "mei" && <Mei />}
        {conta === "funcionario" && <Funcionario />}
        {conta === "simples" && <Simples />}
      </div>
    </>
  );
}

function Duas({ campos, folha }: { campos: ReactNode; folha: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
      <div className="space-y-7">{campos}</div>
      <div>{folha}</div>
    </div>
  );
}

/** Campo de valor com milhar automático e centavos opcionais; quem usa recebe centavos. */
function Dinheiro({ rotulo, ajuda, valor, mudar }: { rotulo: string; ajuda?: string; valor: number; mudar: (v: number) => void }) {
  const id = useId();
  const [texto, setTexto] = useState(() => paraCampo(valor));
  const campo = useRef<HTMLInputElement>(null);
  const cursor = useRef<number | null>(null);

  // o ponto de milhar entra e sai sozinho: conta algarismos e vírgula para o cursor não pular
  useLayoutEffect(() => {
    if (cursor.current === null || !campo.current) return;
    let pos = 0;
    for (let faltam = cursor.current; faltam > 0 && pos < texto.length; pos++) if (texto[pos] !== ".") faltam--;
    campo.current.setSelectionRange(pos, pos);
    cursor.current = null;
  }, [texto]);

  function digitar(e: ChangeEvent<HTMLInputElement>) {
    const { value, selectionStart } = e.target;
    const apagando = e.nativeEvent instanceof InputEvent && e.nativeEvent.inputType.startsWith("delete");
    const lido = lerCampo(value, texto, apagando);
    const fim = selectionStart === null || selectionStart === value.length;
    cursor.current = fim ? lido.texto.length : value.slice(0, selectionStart).replace(/[^\d,]/g, "").length;
    setTexto(lido.texto);
    mudar(lido.centavos);
  }

  return (
    <div>
      <label htmlFor={id} className="text-lg font-extrabold">
        {rotulo}
      </label>
      {ajuda && (
        <p id={`${id}-a`} className="text-base text-cinza">
          {ajuda}
        </p>
      )}
      <div className="campo mt-2 flex items-center border-2 border-tinta bg-folha">
        <span aria-hidden className="titulo pl-4 text-3xl text-cinza">
          R$
        </span>
        <input
          id={id}
          aria-describedby={ajuda ? `${id}-a` : undefined}
          ref={campo}
          inputMode="decimal"
          autoComplete="off"
          value={texto}
          onChange={digitar}
          onBlur={() => setTexto(paraCampo(valor))}
          className="titulo numeros w-full bg-transparent px-3 py-2.5 text-5xl"
        />
      </div>
    </div>
  );
}

function Opcoes<T extends string>({ rotulo, itens, valor, mudar }: { rotulo: string; itens: { id: T; nome: string; exemplo?: string }[]; valor: T; mudar: (v: T) => void }) {
  const nome = useId();
  return (
    <fieldset>
      <legend className="text-lg font-extrabold">{rotulo}</legend>
      <div className="mt-2 border-t-2 border-tinta">
        {itens.map((i) => (
          <label key={i.id} className="flex cursor-pointer items-center gap-3.5 border-b border-tinta/25 py-2.5">
            <input type="radio" name={nome} checked={i.id === valor} onChange={() => mudar(i.id)} className="size-5 shrink-0 accent-petroleo" />
            <span className="leading-snug">
              <span className="font-bold">{i.nome}</span>
              {i.exemplo && <span className="block text-base text-cinza">{i.exemplo}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function FolhaConta({ assunto, children }: { assunto: string; children: ReactNode }) {
  return (
    <div className="lg:sticky lg:top-24">
      <div className="bloco relative">
        <div aria-hidden className="serrilha h-3" />
        <div className="px-5 pb-6 pt-3 sm:px-8" aria-live="polite">
          {children}
        </div>
        <div className="border-t-2 border-dashed border-tinta/40 px-5 py-5 sm:px-8">
          <a
            href={whats(`Olá! Fiz uma conta no site e quero conversar sobre isto: ${assunto}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center bg-petroleo px-5 text-center text-lg font-bold text-folha hover:bg-petroleo-fundo"
          >
            Conferir com o escritório
          </a>
          <p className="mt-3 text-base text-cinza">Estimativa. A mensagem leva só o assunto, sem os valores. Tabelas conferidas em {CONFERIDO_EM}.</p>
        </div>
      </div>
    </div>
  );
}

function Linhas({ itens }: { itens: LinhaConta[] }) {
  return (
    <ul>
      {itens.map((l) => (
        <li key={l.nome} className="flex items-baseline justify-between gap-4 border-b border-linha py-2">
          <span>
            {l.nome}
            {l.nota && <span className="block text-base text-cinza">{l.nota}</span>}
          </span>
          <span className="numeros shrink-0 font-bold">{reais(l.valor)}</span>
        </li>
      ))}
    </ul>
  );
}

function Vazia({ texto }: { texto: string }) {
  return <p className="titulo py-10 text-4xl text-cinza">{texto}</p>;
}

function Regua({ valor }: { valor: number }) {
  const teto = LIMITE_MEI[2028];
  const pos = (v: number) => `${Math.min(100, (v / teto) * 100)}%`;
  return (
    <div className="mb-2 mt-7" aria-hidden>
      <div className="relative h-7 border-2 border-tinta bg-parede">
        <div className="absolute inset-y-0 left-0 bg-marca transition-[width] duration-300 motion-reduce:transition-none" style={{ width: pos(valor) }} />
        <div className="absolute inset-y-0 w-0.5 bg-tinta" style={{ left: pos(LIMITE_MEI[2026]) }} />
        <div className="absolute inset-y-0 w-0.5 bg-vermelho" style={{ left: pos(LIMITE_MEI[2027]) }} />
      </div>
      <div className="numeros relative mt-1 h-11 text-sm font-bold leading-tight">
        <span className="absolute -translate-x-full whitespace-nowrap pr-1 text-right" style={{ left: pos(LIMITE_MEI[2026]) }}>
          2026
          <br />
          R$ 81 mil
        </span>
        <span className="absolute right-0 whitespace-nowrap text-right text-vermelho sm:right-[21.4%] sm:pr-1">
          2027
          <br />
          R$ 110 mil
        </span>
        <span className="absolute right-0 hidden text-right sm:block">
          2028
          <br />
          R$ 140 mil
        </span>
      </div>
    </div>
  );
}

function Mei() {
  const [quem, setQuem] = useState<"sou" | "vou">("sou");
  const [receita, setReceita] = useState(100_000_00);
  const [mes, setMes] = useState(3);
  const id = useId();
  const r = quem === "sou" ? meiEm2027(receita) : null;
  const limite = limiteAbrindoEm(mes);
  return (
    <Duas
      campos={
        <>
          <Opcoes
            rotulo="Qual é o seu caso?"
            itens={[
              { id: "sou", nome: "Fui MEI em 2026", exemplo: "o ano inteiro" },
              { id: "vou", nome: "Vou abrir um MEI em 2027" },
            ]}
            valor={quem}
            mudar={setQuem}
          />
          {quem === "sou" ? (
            <Dinheiro rotulo="Quanto você faturou em 2026?" ajuda="Tudo o que entrou de venda e serviço, sem descontar as despesas." valor={receita} mudar={setReceita} />
          ) : (
            <div>
              <label htmlFor={id} className="text-lg font-extrabold">
                Em que mês você vai abrir?
              </label>
              <select id={id} value={mes} onChange={(e) => setMes(Number(e.target.value))} className="mt-2 block min-h-14 w-full border-2 border-tinta bg-folha px-4 text-xl font-bold">
                {MESES.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          )}
          <p className="text-base text-cinza">Não vale para caminhoneiro, que tem limite próprio. O aumento do limite está na Lei Complementar 238, de 2026, e depende do orçamento do governo.</p>
        </>
      }
      folha={
        <FolhaConta assunto="ser MEI em 2027">
          {quem === "vou" ? (
            <div key="vou" className="imprime">
              <p className="text-lg font-bold">Abrindo em {MESES[mes - 1]}, seu limite em 2027 é</p>
              <p className="titulo numeros mt-1 text-6xl sm:text-7xl">{reais(limite)}</p>
              <p className="mt-4">No primeiro ano o limite conta só os meses de empresa aberta: R$ 9.166,67 por mês, contando o mês da abertura.</p>
            </div>
          ) : r ? (
            <>
              <div key={r.titulo + r.texto} className="imprime">
                <p className={`titulo text-6xl sm:text-7xl ${r.tom === "nao" ? "text-vermelho" : ""}`}>
                  <span className={r.tom === "pedir" ? "box-decoration-clone bg-marca px-1.5" : ""}>{r.titulo}</span>
                </p>
                <p className="mt-4 text-lg">{r.texto}</p>
              </div>
              <Regua valor={receita} />
              <h3 className="mt-5 font-extrabold">O que fazer</h3>
              <ul className="mt-1">
                {r.passos.map((p) => (
                  <li key={p} className="border-b border-linha py-2">
                    {p}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <Vazia texto="Digite o faturamento de 2026." />
          )}
        </FolhaConta>
      }
    />
  );
}

function Funcionario() {
  const [patrao, setPatrao] = useState<Patrao>("simples");
  const [salario, setSalario] = useState(2_000_00);
  const [vale, setVale] = useState(0);
  const c = custoFuncionario(patrao, salario, vale);
  return (
    <Duas
      campos={
        <>
          <Dinheiro rotulo="Salário combinado" ajuda="O valor da carteira, antes dos descontos." valor={salario} mudar={setSalario} />
          <Opcoes rotulo="Sua empresa é" itens={PATROES} valor={patrao} mudar={setPatrao} />
          <Dinheiro rotulo="Vale-transporte por mês" ajuda="Deixe vazio se o funcionário não usa." valor={vale} mudar={setVale} />
        </>
      }
      folha={
        <FolhaConta assunto="quanto custa contratar um funcionário">
          {salario > 0 ? (
            <>
              <p className="text-lg font-bold">Custa por mês, em média</p>
              <p className="titulo numeros mt-1 text-6xl sm:text-7xl">{reais(c.total)}</p>
              <p className="mt-2">
                São <strong>{porcento(c.total / salario - 1)}</strong> a mais que o salário.
              </p>
              <div aria-hidden className="mt-5 flex h-7 border-2 border-tinta">
                <div className="bg-tinta" style={{ width: `${(salario / c.total) * 100}%` }} />
                <div className="bg-petroleo" style={{ width: `${((c.totalMes - salario) / c.total) * 100}%` }} />
                <div className="flex-1 bg-marca" />
              </div>
              <h3 className="mt-5 flex justify-between gap-4 font-extrabold">
                <span>Sai todo mês</span>
                <span className="numeros">{reais(c.totalMes)}</span>
              </h3>
              <Linhas itens={c.mes} />
              <h3 className="mt-5 flex justify-between gap-4 font-extrabold">
                <span className="bg-marca px-1">Guarde para 13º e férias</span>
                <span className="numeros">{reais(c.totalGuardar)}</span>
              </h3>
              <Linhas itens={c.guardar} />
              <p className="mt-4 text-base text-cinza">
                Não entram hora extra, rescisão nem o que a convenção da categoria exigir.
                {patrao === "fora" && " O seguro de acidente foi estimado em 2%; ele varia de 1% a 3%."}
              </p>
            </>
          ) : (
            <Vazia texto="Digite o salário." />
          )}
        </FolhaConta>
      }
    />
  );
}

function Simples() {
  const [atividade, setAtividade] = useState<Atividade>("comercio");
  const [ano, setAno] = useState(300_000_00);
  const [mes, setMes] = useState(25_000_00);
  const [folha, setFolha] = useState(60_000_00);
  const c = contaSimples(atividade, ano, mes, folha);
  const f = c?.fatorR;
  return (
    <Duas
      campos={
        <>
          <Opcoes rotulo="O que a empresa faz?" itens={ATIVIDADES} valor={atividade} mudar={setAtividade} />
          <Dinheiro rotulo="Faturamento de 12 meses" ajuda="Em 2027 a soma pula o mês anterior: para a guia de janeiro, vai de dezembro de 2025 a novembro de 2026." valor={ano} mudar={setAno} />
          <Dinheiro rotulo="Faturamento do mês" valor={mes} mudar={setMes} />
          {atividade === "tecnico" && (
            <Dinheiro rotulo="Folha de 12 meses" ajuda="Salários, pró-labore, INSS do patrão e FGTS. É ela que decide a tabela do serviço técnico." valor={folha} mudar={setFolha} />
          )}
        </>
      }
      folha={
        <FolhaConta assunto="quanto minha empresa paga no Simples">
          {c ? (
            <>
              <p className="text-lg font-bold">Imposto do mês, na guia do Simples</p>
              <p className="titulo numeros mt-1 text-6xl sm:text-7xl">{reais(c.das)}</p>
              <p className="mt-2">
                De cada R$ 100 vendidos, <strong className="numeros">{reais(Math.round(c.efetiva * 10_000))}</strong> vão para a guia.
              </p>
              <h3 className="mt-6 font-extrabold">De onde sai esse número</h3>
              <ul className="numeros">
                {[
                  ["Tabela", `Anexo ${c.anexo}, faixa ${c.faixa}`],
                  ["Alíquota da faixa", porcento(c.nominal)],
                  ["Parcela que a lei desconta", reais(c.deduzir * 100)],
                  ["Alíquota que vale para você", porcento(c.efetiva)],
                ].map(([a, b]) => (
                  <li key={a} className="flex justify-between gap-4 border-b border-linha py-2">
                    <span>{a}</span>
                    <span className="font-bold">{b}</span>
                  </li>
                ))}
              </ul>
              {f && (
                <div className="mt-5 bg-marca p-4">
                  <p className="font-extrabold">
                    A folha é {porcento(f.valor)} do faturamento. {f.folhaPara28 ? "Precisa chegar a 28% para a tabela mais baixa." : "Passou dos 28%, e a tabela mais baixa já vale."}
                  </p>
                  <p className="mt-1">
                    {f.folhaPara28
                      ? `Faltam ${reais(f.folhaPara28)} de folha em 12 meses. Com isso, a guia deste mês seria de ${reais(f.dasNoOutro)}. Aumentar a folha também custa INSS e imposto de renda: faça a conta inteira antes.`
                      : `Abaixo de 28%, a guia deste mês seria de ${reais(f.dasNoOutro)}.`}
                  </p>
                </div>
              )}
              <p className="mt-4 text-base text-cinza">
                {atividade === "obra" ? "O INSS do patrão é pago em outra guia e não está aqui. " : ""}
                Conta para empresa com 12 meses ou mais. Produto com imposto já recolhido na compra, como bebida e remédio, pode pagar menos.
              </p>
            </>
          ) : (
            <Vazia texto={ano > LIMITE_CONTA_SIMPLES ? "Acima de R$ 3,6 milhões, parte do imposto sai da guia. Essa conta é com o escritório." : "Digite o faturamento de 12 meses."} />
          )}
        </FolhaConta>
      }
    />
  );
}
