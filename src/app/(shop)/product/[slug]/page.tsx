import { notFound } from "next/navigation";
import { initialData } from "@/seed/seed";
import { titleFont } from "@/config/fonts";
import { formatPrice } from "@/utils";
import {
  ProductMobileSlideShow,
  ProductSlideShow,
  QuantitySelector,
  SizeSelector,
} from "@/components";

interface Props {
  params: {
    slug: string;
  };
}

const ProductPage = ({ params }: Props) => {
  const { slug } = params;
  const product = initialData.products.find((product) => product.slug === slug);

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
        <h1 className={`${titleFont.className} antialiased font-bold text-xl`}>
          {product.title}
        </h1>
        <p className="text-lg mb-5">{formatPrice(product.price)}</p>
        {/* Selector de Tallas */}
        <SizeSelector
          selectedSize={product.sizes[0]}
          availableSizes={product.sizes}
        />
        {/* Selector de Cantidad */}
        <QuantitySelector quantity={2} />
        {/* Boton */}
        <button className="btn-primary my-5">Agregar al carrito</button>
        <h3 className="font-bold mb-3"> Descripcion</h3>
        <p className="text-sm">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductPage;
