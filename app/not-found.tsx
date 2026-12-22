import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <main className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <h1 className="titulo text-6xl sm:text-8xl">Esta folha já foi arrancada.</h1>
        <p className="mt-4 text-xl">A página que você procurou não existe ou mudou de lugar.</p>
        <Link href="/" className="mt-8 inline-flex min-h-14 items-center bg-petroleo px-7 text-lg font-bold text-folha">
          Voltar para hoje
        </Link>
      </div>
    </main>
  );
}
