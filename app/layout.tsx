import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { ESCRITORIO } from "@/lib/escritorio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const texto = Sofia_Sans({ variable: "--font-sofia", subsets: ["latin"] });
const estreita = Sofia_Sans_Extra_Condensed({ variable: "--font-sofia-estreita", subsets: ["latin"], weight: "900" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Dia Certo Contabilidade | Escritório fictício (demonstração)",
  description: "Site de demonstração para escritório de contabilidade: folhinha de vencimentos, calculadoras e lista de documentos pronta para o WhatsApp.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  openGraph: { title: ESCRITORIO.completo, description: ESCRITORIO.lema, locale: "pt_BR", type: "website", siteName: ESCRITORIO.completo },
  twitter: { card: "summary_large_image", title: ESCRITORIO.completo, description: ESCRITORIO.lema },
};

export const viewport: Viewport = { themeColor: "#c9dee6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${estreita.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
