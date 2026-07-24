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
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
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
