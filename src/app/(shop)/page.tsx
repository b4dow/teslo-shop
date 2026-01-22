export const revalidate = 60;

import { getPaginateProductsWithImages } from "@/actions";
import { Pagination, ProductGrid, Title } from "@/components";
import { redirect } from "next/navigation";

interface Props {
  searchParams: Promise<{ page: string }>;
}

export default async function Home({ searchParams }: Props) {
  const SearchParams = await searchParams;
  const page = SearchParams.page ? parseInt(SearchParams.page) : 1;

  const { products, totalPages } = await getPaginateProductsWithImages({
    page,
  });

  if (products.length === 0) {
    redirect("/");
  }

  return (
    <>
      <Title title="Tienda" subtitle="Todos los Productos" className="pb-1" />
      <ProductGrid products={products} />
      <Pagination totalPages={totalPages} />
    </>
  );
}
