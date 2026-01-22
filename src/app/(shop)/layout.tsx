import { Footer, SideMenu, TopMenu } from "@/components";
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Home",
    template: "%s - Teslo | Shop",
  },
  description: "Encuentra los mejores productos de Teslo aquí.",
};

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen ">
      <TopMenu />
      <SideMenu />
      <div className="px-0 sm:px-10 ">{children}</div>
      <Footer />
    </main>
  );
}
