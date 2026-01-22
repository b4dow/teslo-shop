import { Title } from "@/components";
import { ProductsInCart } from "./ui/ProductsInCart";
import Link from "next/link";
import { PlaceOrder } from "./ui/PlaceOrder";

const CheckoutPage = () => {
  return (
    <div className="flex  justify-center align-center mb-72 px-10  sm:px-0">
      <div className="flex flex-col  w-[1000px] ">
        <Title title="Verificar orden" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <span className="text-xl ">Ajustar elementos</span>
            <Link href="/" className="underline mb-5">
              Editar Carrito{" "}
            </Link>

            {/* Items */}
            <ProductsInCart />
          </div>

          {/* Resumen de la Compra */}
          <PlaceOrder />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
