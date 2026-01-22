"use server";

import { auth } from "@/auth.config";
import prisma from "@/lib/prisma";

export const getOrderById = async (id: string) => {
  const session = await auth();

  if (!session?.user.id) {
    return {
      ok: false,
      message: "Debe estar autenticado",
    };
  }

  try {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        OrderAddress: {
          select: {
            address: true,
            address2: true,
            firstName: true,
            lastName: true,
            city: true,
            postalCode: true,
            phone: true,
            country: {
              select: {
                name: true,
              },
            },
          },
        },
        OrderItem: {
          select: {
            quantity: true,
            size: true,
            price: true,
            product: {
              select: {
                title: true,
                slug: true,
                productImage: {
                  select: {
                    url: true,
                  },
                  take: 1,
                },
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new Error(`El ${id} no existe`);
    }

    if (session.user.role === "user") {
      if (session.user.id !== order.userId) {
        throw new Error(`No tienes permiso para ver esta orden`);
      }
    }

    return {
      ok: true,
      order,
    };
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      message: "Orden no existe",
    };
  }
};
