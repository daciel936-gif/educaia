import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDUCAIA — Intelligence for Education",
  description: "Herramientas inteligentes para acompañar la enseñanza y el aprendizaje.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className="antialiased">{children}</body></html>;
}
