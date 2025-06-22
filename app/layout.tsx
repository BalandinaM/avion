import type { Metadata } from "next";
import "./globals.css";
import { manrope } from './ui/fonts';

export const metadata: Metadata = {
  title: "Avion",
  description: "Online store of interior items",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
