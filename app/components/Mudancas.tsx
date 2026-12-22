import { CONFERIDO_EM } from "@/lib/fiscal";

const LC238 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm";
const LC214 = "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm";

const ITENS = [
  { quem: "MEI", titulo: "O limite sobe para R$ 110 mil", texto: "E o MEI passa a poder ter até dois funcionários. A lei condiciona o aumento ao orçamento do governo.", fonte: "Lei Complementar 238/2026", link: LC238 },
  { quem: "MEI", titulo: "Parte da dívida antiga foi perdoada", texto: "Vale para o INSS das guias do MEI em aberto até 13 de outubro de 2026. Para valer, é preciso pedir a baixa e pagar em dia os seis meses seguintes à lei.", fonte: "Lei Complementar 238/2026, art. 5º", link: LC238 },
  { quem: "Simples", titulo: "Muda a soma dos 12 meses", texto: "A conta da alíquota deixa de olhar o mês anterior e recua mais um. Quem cresceu ou encolheu no fim do ano sente a diferença.", fonte: "Lei Complementar 214/2025", link: LC214 },
  { quem: "Simples", titulo: "Em março, uma escolha", texto: "Dá para continuar com tudo em uma guia só ou pagar os impostos novos, CBS e IBS, por fora. Pode valer a pena para quem vende a outras empresas.", fonte: "Lei Complementar 214/2025", link: LC214 },
];

export function Mudancas() {
  return (
    <section id="mudancas" className="bg-marca py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="titulo max-w-5xl text-6xl sm:text-8xl">O que muda em 2027</h2>
        <ul className="mt-10 border-t-2 border-tinta">
          {ITENS.map((i) => (
            <li key={i.titulo} className="grid gap-x-8 gap-y-2 border-b-2 border-tinta py-6 lg:grid-cols-[7rem_1fr_1.15fr] lg:items-baseline">
              <p className="titulo text-3xl">{i.quem}</p>
              <h3 className="titulo text-4xl sm:text-5xl">{i.titulo}</h3>
              <p className="text-lg">
                {i.texto}{" "}
                <a href={i.link} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-base font-bold underline underline-offset-2">
                  {i.fonte}
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl">
          Fora do Simples, a data em que a CBS começa a ser cobrada ainda está em discussão no Supremo. O escritório avisa quando houver decisão. Conferido em {CONFERIDO_EM}.
        </p>
      </div>
    </section>
  );
}
