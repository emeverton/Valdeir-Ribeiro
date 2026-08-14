import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quanto Custa Sua Paz? | Valdeir Ribeiro",
  description: "A jornada do perdão que transforma vidas. Conheça o livro de Valdeir Ribeiro, disponível na Amazon.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
