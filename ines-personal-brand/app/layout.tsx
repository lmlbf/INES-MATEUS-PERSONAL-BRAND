import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inés Mateus Lombardo | Diseño industrial",
  description:
    "Portfolio personal de Inés Mateus Lombardo, ingeniería de diseño industrial y desarrollo de producto.",
  openGraph: {
    title: "Inés Mateus Lombardo | Diseño industrial",
    description:
      "Producto, sostenibilidad, modelado 3D, packaging y experiencias digitales.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
