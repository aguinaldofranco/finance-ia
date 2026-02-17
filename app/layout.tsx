import type { Metadata } from "next";
import { Nunito, Roboto } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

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
    <ClerkProvider
      appearance={{
        theme: dark,
      }}
    >
      <html lang="pt-BR" className="dark">
        <body
          className={`${nunito.className} ${roboto.className} dark antialiased`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
