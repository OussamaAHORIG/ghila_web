import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghila",
  description: "Ghila - Application marocaine de livraison",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
