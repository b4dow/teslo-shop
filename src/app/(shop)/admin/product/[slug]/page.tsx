import { getCategories, getProductBySlug } from "@/actions";
import { Title } from "@/components";
import { redirect } from "next/navigation";
import { ProductForm } from "./ui/productForm";

interface Props {
  params: Promise<{ slug: string }>;
}

const ProductPage = async ({ params }: Props) => {
  const slug = (await params).slug;

  const [product, categories] = await Promise.all([
    getProductBySlug(slug),
    getCategories(),
  ]);

  const title = slug === "new" ? "Nuevo Producto" : "Editar Producto";

  //TODO: New
  if (!product && slug !== "new") redirect("/admin/products");

  return (
    <>
      <Title title={title} />
      <ProductForm product={product ?? {}} categories={categories ?? []} />
    </>
  );
};

export default ProductPage;
