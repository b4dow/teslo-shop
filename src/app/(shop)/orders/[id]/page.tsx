import { Title } from "@/components";
import { initialData } from "@/seed/seed";
import { formatPrice } from "@/utils";
import clsx from "clsx";
import Image from "next/image";
import { IoCardOutline } from "react-icons/io5";

const ProductsInCart = [
  initialData.products[0],
  initialData.products[1],
  initialData.products[2],
];

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const OrderPage = async ({ params }: Props) => {
  const Params = await params;
  const { id } = Params;

  // todo: verificar
  // redirect(/)
  return (
    <div className="flex  justify-center align-center mb-72 px-10  sm:px-0">
      <div className="flex flex-col  w-[1000px] ">
        <Title title={`Orden #${id}`} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <div
              className={clsx(
                "flex items-center rounded-lg py-2  px-3.5 text-xs font-bold text-white mb-5",
                {
                  "bg-red-500": false,
                  "bg-green-700": true,
                },
              )}
            >
              <IoCardOutline size={30} />
              {/* <span className="mx-2 ">Pendiente de Pago</span> */}
              <span className="mx-2 ">Pagada</span>
            </div>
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
                  <p>{formatPrice(product.price)} x 3</p>
                  <p className="font-bold">Subtotal: {product.price * 3} </p>
                  <button className="underline mt-3">Remover</button>
                </div>
              </div>
            ))}
          </div>
          {/* Resumen de la Compra */}
          <div className="bg-white  rounded-xl shadow-xl p-7 h-auto">
            <h2 className="font-bold text-2xl mb-2">Direccion de entrega</h2>
            <div className="mb-10 ">
              <p className="text-xl">Fernando Herrera</p>
              <p>Avenida siempre viva 123</p>
              <p>Col. Centro</p>
              <p>Alcadia Cuahtemoc</p>
              <p>Ciudad de Mexico</p>
              <p>CP 19604</p>
              <p>123.123.123</p>
            </div>

            {/* Divider */}
            <div className="w-full h-[0.5px] rounded bg-gray-200 mb-10"></div>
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
              <div
                className={clsx(
                  "flex items-center rounded-lg py-2  px-3.5 text-xs font-bold text-white mb-5",
                  {
                    "bg-red-500": false,
                    "bg-green-700": true,
                  },
                )}
              >
                <IoCardOutline size={30} />
                {/* <span className="mx-2 ">Pendiente de Pago</span> */}
                <span className="mx-2 ">Pagada</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
