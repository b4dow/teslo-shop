export const revalidate = 60;

import { getPaginateProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { Gender } from "@/interfaces";

interface Props {
  params: {
    gender: Gender;
  };
  searchParams: Promise<{
    page: number;
  }>;
}

const CategoryPage = async ({ params, searchParams }: Props) => {
  const { gender } = params;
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
