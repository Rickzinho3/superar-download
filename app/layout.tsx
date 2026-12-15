import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://superar-download.vercel.app"),
  title: "Superar — Baixar o app",
  description:
    "Baixe o app Superar e organize as salas e a agenda da clínica direto do celular.",
  icons: {
    icon: "/logo-superar.svg",
  },
  openGraph: {
    title: "Superar — Baixar o app",
    description:
      "As salas da clínica, organizadas num só lugar. Baixe o app e organize a agenda direto do celular.",
    url: "https://superar-download.vercel.app",
    siteName: "Superar",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-superar.png",
        width: 1200,
        height: 630,
        alt: "Superar — As salas da clínica, organizadas num só lugar.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Superar — Baixar o app",
    description:
      "As salas da clínica, organizadas num só lugar. Baixe o app e organize a agenda direto do celular.",
    images: ["/og-superar.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06231b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
