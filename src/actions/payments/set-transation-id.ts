"use server";

import prisma from "@/lib/prisma";

interface Props {
  orderId: string;
  transationId: string;
}

export const setTransationId = async ({ orderId, transationId }: Props) => {
  try {
    const order = await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        transationId,
      },
    });

    if (!order) {
      return {
        ok: false,
        message: `No se encontro una order con el id ${orderId}`,
      };
    }

    return {
      ok: true,
    };
  } catch (error) {
    console.log(error);

    return {
      ok: false,
      message: "no se pudo actualizar la transacion del id",
    };
  }
};
