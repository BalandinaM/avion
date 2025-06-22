import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
