import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  title: string;
  endpoint: string;
  children: ReactNode;
}

export const MenuLink = ({ title, endpoint, children }: Props) => {
  return (
    <Link
      href={endpoint}
      className="flex items-center mt-8 p-2 hover:bg-gray-100 rounded transition-all"
    >
      {children}
      <span className="ml-3 text-sm">{title}</span>
    </Link>
  );
};
