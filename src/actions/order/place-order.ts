"use server";

import { auth } from "@/auth.config";
import type { Address, Size } from "@/interfaces";
import prisma from "@/lib/prisma";

interface ProductToOrder {
  productId: string;
  quantity: number;
  size: Size;
}

export const placeOrder = async (
  productIds: ProductToOrder[],
  address: Address,
) => {
  const session = await auth();

  const userId = session?.user.id;

  // verificar session de usuario
  if (!userId) {
    return {
      ok: false,
      message: "No hay sesion activa",
    };
  }

  // Obtener la informacion de los productos
  // Nota: Recuerden que podemos llevar 2 o mas productos con el mismo id
  const products = await prisma.product.findMany({
    where: {
      id: {
        in: productIds.map((p) => p.productId),
      },
    },
  });

  // Calcular los montos // encabezado
  const itemsInOrder = productIds.reduce((count, p) => count + p.quantity, 0);

  //  tax, subtotal y el total
  const { subTotal, tax, total } = productIds.reduce(
    (totals, item) => {
      const productQuantity = item.quantity;
      const product = products.find((product) => product.id == item.productId);

      if (!product) throw new Error(`${item.productId} no existe - 500`);

      const subTotal = product.price * productQuantity;
      totals.subTotal += subTotal;
      totals.tax += subTotal * 0.15;
      totals.total += subTotal * 1.15;

      return totals;
    },
    {
      subTotal: 0,
      tax: 0,
      total: 0,
    },
  );

  // Crear la transaccion
  //
  try {
    const prismaTX = await prisma.$transaction(async (tx) => {
      //1. Actualizar el stock de los productos

      const updatedProductsPromises = products.map(async (product) => {
        // Acumular los valores
        const productQuantity = productIds
          .filter((p) => p.productId === product.id)
          .reduce((acc, item) => item.quantity + acc, 0);

        if (productQuantity === 0)
          throw new Error(`${product.id}, no tiene cantidad definida.`);

        return tx.product.update({
          where: {
            id: product.id,
          },
          data: {
            // inStock: product.inStock - productQuantity, no hacer esto
            inStock: {
              decrement: productQuantity,
            },
          },
        });
      });

      const updatedProducts = await Promise.all(updatedProductsPromises);

      // verificar valores negativos en la existencia, no hay stock
      updatedProducts.forEach((product) => {
        if (product.inStock < 0) {
          throw new Error(
            `El producto ${product.title} no tiene stock suficiente.`,
          );
        }
      });

      //2. Crear la orden - encabezado - Detalles
      const order = await tx.order.create({
        data: {
          userId: userId,
          itemsInOrder: itemsInOrder,
          subTotal: subTotal,
          tax: tax,
          total: total,

          OrderItem: {
            createMany: {
              data: productIds.map((p) => ({
                quantity: p.quantity,
                size: p.size,
                productId: p.productId,
                price:
                  products.find((product) => product.id === p.productId)
                    ?.price ?? 0,
              })),
            },
          },
        },
      });

      // Validar si el price es  cero, lanzar un error

      //3. Crear la direccion de la orden

      const { country, ...rest } = address;

      const addressOrder = await tx.orderAddress.create({
        data: {
          ...rest,
          countryId: country,
          orderId: order.id,
        },
      });

      return {
        order: order,
        updatedProduct: updatedProducts,
        orderAddress: addressOrder,
      };
    });

    return {
      ok: true,
      order: prismaTX.order.id,
      prismaTx: prismaTX,
    };
  } catch (error) {
    if (error instanceof Error) {
      return {
        ok: false,
        message: error?.message,
      };
    }
  }
};
