import { Suspense } from "react";
import { connection } from "next/server";
import { chave, hojeEmMinas } from "@/lib/datas";
import { Folhinha } from "./components/Folhinha";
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
      </main>
    </>
  );
}
