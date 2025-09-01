import { ProductGrid, Title } from "@/components";
import { initialData } from "@/seed/seed";

const products = initialData.products;

export default function Home() {
  return (
    <>
      <Title title="Tienda" subtitle="Todos los Productos" className="pb-1" />
      <ProductGrid products={products} />
    </>
  );
}
