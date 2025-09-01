import { ReactNode } from "react";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <main className="bg-red-500 h-screen">{children}</main>;
}
