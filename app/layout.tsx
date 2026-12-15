import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Superar — Baixar o app",
  description:
    "Baixe o app Superar e organize as salas e a agenda da clínica direto do celular.",
  icons: {
    icon: "/logo-superar.svg",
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
