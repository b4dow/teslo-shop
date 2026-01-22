"use client";

import { useCartStore } from "@/store";
import { formatPrice } from "@/utils";
import { useEffect, useState } from "react";

export const OrderSummary = () => {
  const [loaded, setLoaded] = useState(false);
  const { getSummaryInformation } = useCartStore();
  const { itemsInCart, subTotal, tax, total } = getSummaryInformation();

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="grid grid-cols-2 ">
      <span>N. Productos</span>
      <span className="text-right">
        {itemsInCart === 1 ? "1 articulo" : `${itemsInCart} articulos`}
      </span>

      <span>Subtotal</span>
      <span className="text-right">{formatPrice(subTotal)}</span>

      <span>Impuestos 15%</span>
      <span className="text-right">{tax}</span>

      <span className="mt-5 text-2xl">Total</span>
      <span className=" mt-5 text-2xl">{formatPrice(total)}</span>
    </div>
  );
};
