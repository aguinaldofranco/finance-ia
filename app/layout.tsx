import type { Metadata } from "next";
import { Nunito, Roboto } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
});

const roboto = Roboto({
 subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finance IA",
  description: "Create your own financial assistant with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${nunito.className} ${roboto.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
