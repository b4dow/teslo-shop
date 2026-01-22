"use server";

import { Gender } from "@/generated/prisma";
import prisma from "../../lib/prisma";

interface PaginationOptions {
  page?: number;
  take?: number;
  gender?: string;
}

export const getPaginateProductsWithImages = async ({
  page = 1,
  take = 12,
  gender,
}: PaginationOptions) => {
  if (isNaN(Number(page))) page = 1;

  if (page < 1) page = 1;

  try {
    // 1. Obtener los productos
    const products = await prisma.product.findMany({
      orderBy: {
        title: "desc",
      },
      take: take,
      skip: (page - 1) * take,

      include: {
        productImage: {
          take: 2,
          select: {
            url: true,
          },
        },
      },

      where: {
        gender: gender as Gender,
      },
    });
    // 2. Obtener el total de paginas
    // todo:
    const totalCount = await prisma.product.count({
      where: {
        gender: gender as Gender,
      },
    });

    const totalPages = Math.ceil(totalCount / take);

    return {
      currentPage: page,
      totalPages: totalPages,
      products: products.map((product) => ({
        ...product,
        images: product.productImage.map((image) => image.url),
      })),
    };
  } catch (error) {
    console.log(error);
    throw new Error("Error al obtener los productos");
  }
};
