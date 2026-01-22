"use client";

import { useCartStore } from "@/store";
import { formatPrice } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ProductsInCart = () => {
  const [loaded, setLoaded] = useState(false);

  const productsInCart = useCartStore((state) => state.cart);

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p>Loading...</p>;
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
            <span>
              {product.title} - {product.size} ({product.quantity})
            </span>
            <p className="font-bold">
              {formatPrice(product.price * product.quantity)}
            </p>
          </div>
        </div>
      ))}
    </>
  );
};
