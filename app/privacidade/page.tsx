import type { Metadata } from "next";
import Link from "next/link";
import { DEMO, ESCRITORIO } from "@/lib/escritorio";
import { Marca } from "../components/Marca";

export const metadata: Metadata = {
  title: "Privacidade | Dia Certo Contabilidade (demonstração)",
  description: "O que este site de demonstração faz com os seus dados.",
  alternates: { canonical: "/privacidade" },
};

const BLOCOS = [
  { t: "Escritório fictício", d: `A ${ESCRITORIO.completo} não existe: foi criada por ${DEMO.autor} para demonstrar este site. As mensagens do WhatsApp chegam a quem fez o site. O texto abaixo mostra como seria a página de um escritório de verdade.` },
  { t: "O que você digita nas contas", d: "Faturamento, salário e as outras respostas ficam no seu aparelho enquanto a página está aberta. Nada disso é enviado nem guardado pelo site." },
  { t: "Quando você chama no WhatsApp", d: "O botão abre o WhatsApp com uma mensagem pronta, que você pode mudar ou apagar antes de enviar. A mensagem leva só o assunto e os nomes dos documentos, nunca valores, CPF ou salário." },
  { t: "Cookies e registros", d: "O site não usa cookies de propaganda nem ferramentas que acompanham a sua navegação. A empresa que hospeda o site registra dados técnicos de acesso, como o endereço de internet, por segurança." },
  { t: "Seus direitos", d: `Para perguntar sobre os seus dados ou pedir que sejam apagados, chame no WhatsApp ${ESCRITORIO.whatsappVisivel}.` },
];

export default function Privacidade() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="inline-block">
          <Marca />
          <span className="sr-only">, voltar ao início</span>
        </Link>
        <h1 className="titulo mt-14 text-7xl">Privacidade</h1>
        <p className="mt-3 text-cinza">Texto de exemplo para o escritório revisar. Atualizado em dezembro de 2026.</p>
        <div className="mt-8 border-t-2 border-tinta">
          {BLOCOS.map((b) => (
            <section key={b.t} className="border-b-2 border-tinta py-6">
              <h2 className="text-xl font-extrabold">{b.t}</h2>
              <p className="mt-1.5">{b.d}</p>
            </section>
          ))}
        </div>
        <Link href="/" className="mt-8 inline-flex min-h-14 items-center bg-petroleo px-7 text-lg font-bold text-folha">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
