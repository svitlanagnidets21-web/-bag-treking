import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Баг трекінг",
  description: "Система відстеження багів у стилі Jira",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
