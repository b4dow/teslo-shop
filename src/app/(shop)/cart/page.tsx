import { QuantitySelector, Title } from "@/components";

import { initialData } from "@/seed/seed";
import { formatPrice } from "@/utils";
import Image from "next/image";
import Link from "next/link";
// import { redirect } from "next/navigation";

const ProductsInCart = [
  initialData.products[0],
  initialData.products[1],
  initialData.products[2],
];

const CartPage = () => {
  // redirect('/empty')

  return (
    <div className="flex  justify-center align-center mb-72 px-10  sm:px-0">
      <div className="flex flex-col  w-[1000px] ">
        <Title title="carrito" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <span className="text-xl ">Agregar mas items</span>
            <Link href="/" className="underline mb-5">
              Continua comprando
            </Link>

            {/* Items */}
            {ProductsInCart.map((product) => (
              <div key={product.slug} className="flex mb-5">
                <Image
                  src={`/products/${product.images[0]}`}
                  width={100}
                  height={100}
                  alt={product.title}
                  className="mr-5 "
                  unoptimized
                />
                <div>
                  <p>{product.title}</p>
                  <p>{formatPrice(product.price)}</p>
                  <QuantitySelector quantity={3} />
                  <button className="underline mt-3">Remover</button>
                </div>
              </div>
            ))}
          </div>
          {/* Resumen de la Compra */}
          <div className="bg-white  rounded-xl shadow-xl p-7 h-fit">
            <h2 className="text-2xl mb-2">Resumen de la Compra</h2>
            <div className="grid grid-cols-2 ">
              <span>N. Productos</span>
              <span className="text-right">3 articulos</span>

              <span>Subtotal</span>
              <span className="text-right">$100</span>

              <span>Impuestos 15%</span>
              <span className="text-right">$100</span>

              <span className="mt-5 text-2xl">Total</span>
              <span className=" mt-5 text-2xl">$100</span>
            </div>

            <div className="mt-5 mb-2 w-full">
              <Link
                className="flex btn-primary justify-center"
                href="/checkout/address"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
