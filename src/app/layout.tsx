import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dónde estamos parados hoy",
  description: "Relevamiento interno de capacidades — Digital Factory",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
