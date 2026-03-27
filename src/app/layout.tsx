import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tax Group CRM",
  description: "CRM de prospecção para Tax Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
