import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quanto Custa Sua Paz? | Valdeir Ribeiro",
  description: "A jornada do perdão que transforma vidas. Conheça o livro de Valdeir Ribeiro, disponível na Amazon.",
  icons: { icon: [{ url: "/favicon.png", type: "image/png", sizes: "128x128" }], shortcut: "/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
