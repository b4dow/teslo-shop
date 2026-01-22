import { notFound } from "next/navigation";
import { titleFont } from "@/config/fonts";
import { formatPrice } from "@/utils";
import {
  ProductMobileSlideShow,
  ProductSlideShow,
  StockLabel,
} from "@/components";
import { getProductBySlug } from "@/actions";
import { Metadata } from "next";
import { AddToCart } from "./ui";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;

  const product = await getProductBySlug(slug);

  return {
    title: product?.title,
    description: product?.description,
    openGraph: {
      title: product?.title,
      description: product?.description,
      images: [`/products/${product?.images[1]}`],
    },
  };
}

const ProductPage = async ({ params }: Props) => {
  const Params = await params;
  const { slug } = Params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mt-5  mb-20  grid md:grid-cols-3 gap-3">
      {/* SlideShow */}
      <div className="col-span-1 md:col-span-2">
        {/* Mobile SlideShow */}
        <ProductMobileSlideShow
          title={product.title}
          className="block md:hidden"
          images={product.images}
        />

        {/* Desktop SlideShow */}
        <ProductSlideShow
          title={product.title}
          className="hidden md:block"
          images={product.images}
        />
      </div>
      {/* Detalles del producto */}
      <div className="col-span-1 px-5 ">
        <StockLabel slug={product.slug} />
        <h1 className={`${titleFont.className} antialiased font-bold text-xl`}>
          {product.title}
        </h1>
        <p className="text-lg mb-5">{formatPrice(product.price)}</p>
        <AddToCart product={product} />
        <h3 className="font-bold mb-3"> Descripcion</h3>
        <p className="text-sm">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductPage;
