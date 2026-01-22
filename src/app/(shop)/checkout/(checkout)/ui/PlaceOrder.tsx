"use client";

import { placeOrder } from "@/actions";
import { useAddressStore, useCartStore } from "@/store";
import { formatPrice } from "@/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const PlaceOrder = () => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [inPlacingOrder, setInPlacingOrder] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const address = useAddressStore((state) => state.address);

  const { getSummaryInformation, cart, clearProductsCart } = useCartStore();

  const { itemsInCart, subTotal, tax, total } = getSummaryInformation();

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <p>Cargando...</p>;
  }

  const onPlaceOrder = async () => {
    setInPlacingOrder(true);

    const productsToOrder = cart.map((product) => ({
      productId: product.id,
      quantity: product.quantity,
      size: product.size,
    }));

    // Server Action
    const resp = await placeOrder(productsToOrder, address);
    console.log({ resp });
    if (!resp.ok) {
      setInPlacingOrder(false);
      setErrorMessage(resp.message);
      return;
    }

    // Todo salio bien*
    clearProductsCart();
    router.replace("/orders/" + resp.order);
  };

  return (
    <div className="bg-white  rounded-xl shadow-xl p-7 h-auto">
      <h2 className="font-bold text-2xl mb-2">Direccion de entrega</h2>
      <div className="mb-10 ">
        <p className="text-xl">
          {address.firstName} {address.lastName}
        </p>
        <p>{address.address}</p>
        <p>{address.address2}</p>
        <p>{address.postalCode}</p>
        <p>
          {address.city}, {address.country}
        </p>
        <p>{address.phone}</p>
      </div>

      {/* Divider */}
      <div className="w-full h-[0.5px] rounded bg-gray-200 mb-10"></div>
      <h2 className="text-2xl mb-2">Resumen de la Compra</h2>
      <div className="grid grid-cols-2 ">
        <span>N. Productos</span>
        <span className="text-right">
          {itemsInCart === 1 ? "1 articulo" : `${itemsInCart} articulos`}{" "}
        </span>

        <span>Subtotal</span>
        <span className="text-right">{formatPrice(subTotal)}</span>

        <span>Impuestos 15%</span>
        <span className="text-right">{formatPrice(tax)}</span>

        <span className="mt-5 text-2xl">Total</span>
        <span className=" mt-5 text-2xl">{formatPrice(total)}</span>
      </div>

      <div className="mt-5 mb-2 w-full">
        <p className="mb-5">
          {/* Disclaimer */}
          <span className="text-xs">
            Al hacer clic en &quot;Colocar orden&quot;, acepta nuestros{" "}
            <Link href="#" className="underline">
              términos y condiciones
            </Link>{" "}
            y{" "}
            <Link href="/privacy" className="underline">
              política de privacidad
            </Link>
          </span>
        </p>

        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <button
          onClick={onPlaceOrder}
          className="flex btn-primary justify-center"
          // href="/orders/123"
        >
          Colocar orden
        </button>
      </div>
    </div>
  );
};
