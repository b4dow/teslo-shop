export const revalidate = 60;

import { getPaginateProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@/interfaces";
import { Metadata } from "next";

interface Props {
  params: Promise<{
    gender: Gender;
  }>;
  searchParams: Promise<{
    page: number;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const gender = (await params).gender;

  return {
    title: `${gender}`,
    description: `Encuentra los mejores productos de ${gender}`,
  };
}

const CategoryPage = async ({ params, searchParams }: Props) => {
  const Params = await params;
  const { gender } = Params;
  const SearchParams = await searchParams;
  const { page } = SearchParams;

  const { products, totalPages } = await getPaginateProductsWithImages({
    gender,
    page,
  });

  // if (id === "kids") {
  //   notFound();
  // }

  const labels: Record<Gender, string> = {
    men: "para Hombres",
    women: "para Mujeres",
    kid: "para Niños",
    unisex: "para Todos",
  };

  return (
    <>
      <Title title={`Articulos ${labels[gender]}`} />
      <ProductGrid products={products} />
      <Pagination totalPages={totalPages} />
    </>
  );
};

export default CategoryPage;
