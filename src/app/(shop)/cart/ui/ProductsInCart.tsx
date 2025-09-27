"use client";

import { QuantitySelector } from "@/components";
import { useCartStore } from "@/store";
import { formatPrice } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const ProductsInCart = () => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const updateProductQuantity = useCartStore(
    (state) => state.updateProductQuantity,
  );

  const productsInCart = useCartStore((state) => state.cart);

  const removeProductToCart = useCartStore(
    (state) => state.removeProductToCart,
  );

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p>Loading...</p>;
  }

  if (!productsInCart.length) {
    return router.replace("/");
  }
  return (
    <>
      {productsInCart.map((product) => (
        <div key={`${product.slug}-${product.size}`} className="flex mb-5">
          <Image
            src={`/products/${product.images}`}
            width={100}
            height={100}
            alt={product.title}
            className="mr-5 "
            unoptimized
          />
          <div>
            <Link
              className="hover:underline cursor-pointer"
              href={`/product/${product.slug}`}
            >
              {product.title} - {product.size}
            </Link>
            <p>{formatPrice(product.price)}</p>
            <QuantitySelector
              quantity={product.quantity}
              onQuantitySelected={(quantity) =>
                updateProductQuantity(product, quantity)
              }
            />
            <button
              onClick={() => removeProductToCart(product)}
              className="underline mt-3 cursor-pointer"
            >
              Remover
            </button>
          </div>
        </div>
      ))}
    </>
  );
};
