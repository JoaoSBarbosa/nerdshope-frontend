import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nerd Shope",
  description: "Sistema de e-commerce desenvolvido por João Barbosa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
