import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DAITO NIKKEI | The Art of Nikkei",
  description:
    "Descubre Daito Nikkei. Una experiencia gastronómica donde la inspiración japonesa encuentra el alma peruana.",
  applicationName: "Daito Nikkei",
  openGraph: {
    title: "DAITO NIKKEI | The Art of Nikkei",
    description:
      "Tradición japonesa. Alma peruana. Descubre la experiencia Daito.",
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
