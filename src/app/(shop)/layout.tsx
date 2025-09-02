import { Footer, SideMenu, TopMenu } from "@/components";
import { ReactNode } from "react";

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
