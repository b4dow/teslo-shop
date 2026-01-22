import { ReactNode } from "react";
import { Providers } from "@/components";
import type { Metadata } from "next";
import { inter } from "@/config/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s Teslo | Shop",
    default: "home - Teslo | Shop",
  },
  description: "Una tienda de ropa y accesorios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased `}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
