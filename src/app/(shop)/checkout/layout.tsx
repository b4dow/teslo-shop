import { auth } from "@/auth.config";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const LayoutCheckout = async ({ children }: Props) => {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/login?redirectTo=/checkout/address");
  }

  return <>{children}</>;
};

export default LayoutCheckout;
