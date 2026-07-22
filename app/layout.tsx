import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.envidracekit.com.br"),
  title: "Envidrace | Vidros e Alumínios em Londrina e Região",
  description:
    "Envidraçamento de sacadas, esquadrias de alumínio e guarda-corpo de vidro com projetos sob medida e instalação especializada.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Envidrace | Vidros e Alumínios",
    description:
      "Proteja sua família, amplie seu espaço e valorize seu imóvel com projetos sob medida.",
    url: "https://www.envidracekit.com.br",
    siteName: "Envidrace",
    images: [
      {
        url: "/og.png",
        width: 1732,
        height: 909,
        alt: "Envidrace - Envidraçamento de sacadas",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.variable} antialiased`}>{children}</body>
    </html>
  );
}
