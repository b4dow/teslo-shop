import { ProductGrid, Title } from "@/components";
import { Gender } from "@/interfaces";
import { initialData } from "@/seed/seed";

interface Props {
  params: {
    id: Gender;
  };
}

const seedProducts = initialData.products;
const CategoryPage = ({ params }: Props) => {
  const { id } = params;

  const products = seedProducts.filter((product) => product.gender === id);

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
      <Title title={`Articulos ${labels[id]}`} />
      <ProductGrid products={products} />
    </>
  );
};

export default CategoryPage;
