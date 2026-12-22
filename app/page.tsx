import { Suspense } from "react";
import { connection } from "next/server";
import { chave, hojeEmMinas } from "@/lib/datas";
import { Calculadoras } from "./components/Calculadoras";
import { Documentos } from "./components/Documentos";
import { Folhinha } from "./components/Folhinha";
import { Mudancas } from "./components/Mudancas";
import { Contato, Duvidas, Mes, Quem } from "./components/Secoes";
import { Topo } from "./components/Topo";

async function FolhinhaDeHoje() {
  await connection();
  return <Folhinha hoje={chave(hojeEmMinas())} />;
}

export default function Pagina() {
  return (
    <>
      <Topo />
      <main>
        <section id="inicio" className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:pb-24 lg:pt-10">
          <Suspense fallback={<p className="titulo min-h-[80vh] text-[clamp(3.5rem,15vw,7.5rem)]">Cada imposto no seu dia.</p>}>
            <FolhinhaDeHoje />
          </Suspense>
        </section>

        <section id="contas" className="border-t-2 border-tinta py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="titulo max-w-5xl text-6xl sm:text-8xl">Faça a conta antes de perguntar</h2>
            <p className="mb-9 mt-4 max-w-2xl text-xl">Três perguntas que todo cliente faz ao contador. A resposta sai aqui, com a conta aberta.</p>
            <Calculadoras />
          </div>
        </section>

        <Mudancas />

        <section id="documentos" className="bg-folha py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="titulo max-w-5xl text-6xl sm:text-8xl">Chegue com tudo na mão</h2>
            <p className="mb-9 mt-4 max-w-2xl text-xl">Marque o que você já separou. A lista vira uma mensagem pronta para o escritório.</p>
            <Documentos />
          </div>
        </section>

        <Mes />
        <Quem />
        <Duvidas />
      </main>
      <Contato />
    </>
  );
}
