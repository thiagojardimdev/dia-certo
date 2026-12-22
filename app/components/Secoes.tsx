import { DEMO, ESCRITORIO, whats } from "@/lib/escritorio";
import { Marca } from "./Marca";

const ROTINA = [
  { semana: "1ª semana", titulo: "Você manda, a gente confere", texto: "Notas de venda, compras e o ponto dos funcionários. Se faltar papel, o escritório avisa agora, não na véspera." },
  { semana: "2ª semana", titulo: "Fecha a folha e o imposto", texto: "Salários, INSS e FGTS calculados. O valor do Simples sai antes do vencimento." },
  { semana: "3ª semana", titulo: "As guias chegam no seu celular", texto: "Cada guia com valor, vencimento e o que ela paga, escrito em português." },
  { semana: "4ª semana", titulo: "Você entende o mês", texto: "Quanto vendeu, quanto pagou de imposto e o que precisa de atenção no mês seguinte." },
];

export function Mes() {
  return (
    <section id="mes" className="no-petroleo bg-petroleo-fundo py-20 text-folha sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="titulo max-w-4xl text-6xl sm:text-8xl">O mês de quem é cliente</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {ROTINA.map((r) => (
            <li key={r.semana} className="border-t-4 border-marca pt-4">
              <p className="titulo text-4xl text-marca">{r.semana}</p>
              <h3 className="mt-3 text-xl font-extrabold leading-snug">{r.titulo}</h3>
              <p className="mt-2 text-folha/85">{r.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const EQUIPE = [
  { nome: "Helena Prates", papel: "Contadora responsável", cuida: "Impostos, abertura de empresa e reforma tributária" },
  { nome: "Davi Rocha", papel: "Departamento pessoal", cuida: "Admissão, folha, férias e rescisão" },
  { nome: "Lúcia Amaral", papel: "Atendimento", cuida: "MEI, imposto de renda e produtor rural" },
];

export function Quem() {
  return (
    <section id="quem" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="titulo text-6xl sm:text-8xl">Quem assina embaixo</h2>
          <p className="mt-5 max-w-md text-lg">Você sabe com quem fala, e o nome de quem responde pelas contas fica à vista.</p>
          <p className="mt-4 max-w-md text-base text-cinza">Nomes de exemplo. No site do escritório entram a equipe real, as fotos e o número de cada registro no conselho.</p>
        </div>
        <ul className="border-t-2 border-tinta">
          {EQUIPE.map((p) => (
            <li key={p.nome} className="grid gap-1 border-b-2 border-tinta py-6 sm:grid-cols-[1fr_1.1fr] sm:gap-6">
              <div>
                <h3 className="titulo text-4xl">{p.nome}</h3>
                <p className="mt-1 font-bold">{p.papel}</p>
              </div>
              <div>
                <p>{p.cuida}</p>
                <p className="mt-1 text-base text-cinza">{ESCRITORIO.registro}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const DUVIDAS = [
  { p: "Preciso ir ao escritório?", r: "Só se quiser. Os documentos podem ser entregues no balcão ou pelo canal que o escritório indicar, e as guias chegam no celular." },
  { p: "Já tenho contador. Como faço para trocar?", r: "Você avisa o escritório atual, e os dois combinam a passagem dos documentos. A lista de documentos desta página mostra o que separar." },
  { p: "Sou MEI. Preciso de contador?", r: "A lei não obriga o MEI a ter contador. Ele costuma fazer falta quando o faturamento chega perto do limite, na primeira contratação e na hora de virar microempresa." },
  { p: "As contas deste site valem como cálculo oficial?", r: "Não. São estimativas para você chegar à conversa sabendo do que se trata. O valor certo sai com os documentos na mão." },
  { p: "O site guarda o que eu digito?", r: "Não. A conta é feita no seu aparelho e some quando você fecha a página." },
];

export function Duvidas() {
  return (
    <section id="duvidas" className="bg-folha py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="titulo text-6xl sm:text-8xl">Dúvidas de balcão</h2>
        <div className="mt-10 border-t-2 border-tinta">
          {DUVIDAS.map((d) => (
            <details key={d.p} className="group border-b-2 border-tinta">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-extrabold [&::-webkit-details-marker]:hidden">
                {d.p}
                <span aria-hidden className="titulo text-4xl text-vermelho transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-lg">{d.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contato() {
  return (
    <footer id="contato" className="no-petroleo bg-tinta pt-20 text-folha sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="titulo max-w-5xl text-6xl sm:text-8xl lg:text-9xl">Fale antes do vencimento.</h2>
        <a href={whats()} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-16 items-center bg-marca px-8 text-xl font-extrabold text-tinta hover:bg-folha">
          Chamar no WhatsApp
        </a>
        <dl className="mt-14 grid gap-8 border-t border-folha/30 py-10 sm:grid-cols-3">
          <div>
            <dt className="font-extrabold">Onde fica</dt>
            <dd className="mt-1 text-folha/80">
              {ESCRITORIO.endereco}
              <br />
              {ESCRITORIO.cidade}
            </dd>
          </div>
          <div>
            <dt className="font-extrabold">Quando atende</dt>
            <dd className="mt-1 text-folha/80">{ESCRITORIO.horario}</dd>
          </div>
          <div>
            <dt className="font-extrabold">Registro no conselho</dt>
            <dd className="mt-1 text-folha/80">{ESCRITORIO.registro}</dd>
          </div>
        </dl>
        <div className="flex flex-col gap-4 border-t border-folha/30 py-8 text-base text-folha/80 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex self-start bg-parede px-3 py-2 text-tinta">
            <Marca />
          </span>
          <p className="max-w-xl">
            Escritório fictício, criado por{" "}
            <a href={DEMO.site} className="underline underline-offset-2">
              {DEMO.autor}
            </a>{" "}
            para demonstração. As mensagens chegam a quem fez o site.{" "}
            <a href="/privacidade" className="underline underline-offset-2">
              Privacidade
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
