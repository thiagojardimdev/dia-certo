import { ESCRITORIO } from "@/lib/escritorio";
import { Topo } from "./components/Topo";

export default function Pagina() {
  return (
    <>
      <Topo />
      <main>
        <section id="inicio" className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:pb-24 lg:pt-10">
          <h1 className="titulo text-[clamp(3.5rem,15vw,7.5rem)]">{ESCRITORIO.lema}</h1>
        </section>
      </main>
    </>
  );
}
