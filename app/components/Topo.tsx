import { DEMO, whats } from "@/lib/escritorio";
import { Marca } from "./Marca";

const LINKS = [
  ["#contas", "Fazer a conta"],
  ["#mudancas", "O que muda em 2027"],
  ["#documentos", "Documentos"],
  ["#mes", "Como funciona"],
  ["#duvidas", "Dúvidas"],
];

export function Topo() {
  return (
    <>
      <p className="bg-tinta px-4 py-1.5 text-center text-sm text-folha">
        Escritório fictício. Site de demonstração feito por{" "}
        <a href={DEMO.site} className="underline underline-offset-2">
          {DEMO.autor}
        </a>
        .
      </p>
      <header className="sticky top-0 z-40 border-b-2 border-tinta bg-parede">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#inicio" aria-label="Dia Certo Contabilidade, início">
            <Marca />
          </a>
          <nav aria-label="Seções" className="hidden gap-7 font-bold lg:flex">
            {LINKS.map(([href, nome]) => (
              <a key={href} href={href} className="py-2 hover:underline hover:decoration-2 hover:underline-offset-4">
                {nome}
              </a>
            ))}
          </nav>
          <a href={whats()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center bg-petroleo px-4 font-bold text-folha hover:bg-petroleo-fundo">
            WhatsApp
          </a>
        </div>
      </header>
    </>
  );
}
