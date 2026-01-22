"use client";

import {
  IoCloseOutline,
  IoLogInOutline,
  IoLogOutOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoSearchOutline,
  IoShirtOutline,
  IoTicketOutline,
} from "react-icons/io5";
import { MenuLink } from "../menu-link/MenuLink";
import { useUIStore } from "@/store";
import clsx from "clsx";
import { useSession, signOut } from "next-auth/react";
import { useEffect } from "react";

export const SideMenu = () => {
  const isSideMenuOpen = useUIStore((state) => state.isSideMenuOpen);
  const closeMenu = useUIStore((state) => state.closeSideMenu);

  const { data: session, update } = useSession();

  useEffect(() => {
    update();
  }, []);

  const logout = () => {
    closeMenu();
    signOut({ redirect: false });
  };

  const isAuthenticated = !!session?.user;

  const isAdmin = session?.user.role == "admin";
  const isManager = session?.user.role == "manager";

  return (
    <div>
      {/* Black Background */}
      {isSideMenuOpen && (
        <div
          className="
        fixed top-0 left-0 w-screen h-screen z-10 bg-black opacity-40
        "
        ></div>
      )}

      {/* Blur */}
      {isSideMenuOpen && (
        <div
          className="fade-in fixed top-0 left-0 w-screen h-screen z-10  backdrop-blur-xs"
          onClick={() => closeMenu()}
        ></div>
      )}

      {/* SideMenu */}
      <nav
        className={clsx(
          "fixed p-5 right-0 top-0 w-[400px] h-screen bg-white z-20 shadow-2xl transform transition-all duration-300",
          {
            "translate-x-full": !isSideMenuOpen,
          }
        )}
      >
        <IoCloseOutline
          size={30}
          className="absolute top-5 right-5 cursor-pointer"
          onClick={() => closeMenu()}
        />
        {/* Input */}
        <div className="relative mt-14">
          <IoSearchOutline size={20} className="absolute top-2 left-2" />
          <input
            type="text"
            placeholder="Buscar "
            className="w-full bg-gray-50 rounded  pl-10 py-1 pr-10 border-b-2 text-lg border-gray-200 focus:outline-none focus:border-blue-500"
          />
        </div>
        {/* Menu */}

        {isAuthenticated && (
          <>
            <MenuLink
              title="Perfil"
              endpoint="/profile"
              onClick={() => closeMenu()}
            >
              <IoPersonOutline size={20} />
            </MenuLink>
            <MenuLink
              title="Ordenes"
              endpoint="/orders"
              onClick={() => closeMenu()}
            >
              <IoTicketOutline size={20} />
            </MenuLink>
          </>
        )}

        {!isAuthenticated && (
          <MenuLink
            title="Ingresar"
            endpoint="/auth/login"
            onClick={() => closeMenu()}
          >
            <IoLogInOutline size={20} />
          </MenuLink>
        )}
        {isAuthenticated && (
          <button
            className="flex w-full items-center mt-8 p-2 hover:bg-gray-100 rounded transition-all"
            onClick={() => logout()}
          >
            <IoLogOutOutline size={20} />
            <span className="ml-3 text-sm">Cerrar Sesion</span>
          </button>
        )}

        {/* Line Separator */}

        <div className="w-full h-px  bg-gray-200 my-10"></div>

        {(isAdmin || isManager) && (
          <>
            <MenuLink
              title="Productos"
              endpoint="/admin/products"
              onClick={() => closeMenu()}
            >
              <IoShirtOutline size={20} />
            </MenuLink>
            <MenuLink
              title="Ordenes"
              endpoint="/admin/orders"
              onClick={() => closeMenu()}
            >
              <IoTicketOutline size={20} />
            </MenuLink>
          </>
        )}

        {isAdmin && (
          <>
            <MenuLink
              title="Usuarios"
              endpoint="/admin/users"
              onClick={() => closeMenu()}
            >
              <IoPeopleOutline size={20} />
            </MenuLink>
          </>
        )}
      </nav>
    </div>
  );
};
