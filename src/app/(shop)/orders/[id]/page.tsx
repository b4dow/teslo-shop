import { getOrderById } from "@/actions";
import { Title } from "@/components";
import { formatPrice } from "@/utils";
import clsx from "clsx";
import Image from "next/image";
import { IoCardOutline } from "react-icons/io5";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const OrderPage = async ({ params }: Props) => {
  const id = (await params).id;

  const { order } = await getOrderById(id);

  const address = order!.OrderAddress;
  const isPaid = order!.isPaid;

  // todo: verificar
  // redirect(/)
  return (
    <div className="flex  justify-center align-center mb-72 px-10  sm:px-0">
      <div className="flex flex-col  w-[1000px] ">
        <Title title={`Orden #${id.split("-").at(-1)}`} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <div
              className={clsx(
                "flex items-center rounded-lg py-2  px-3.5 text-xs font-bold text-white mb-5",
                {
                  "bg-red-500": !isPaid,
                  "bg-green-700": isPaid,
                },
              )}
            >
              <IoCardOutline size={30} />
              <span className="mx-2 ">
                {isPaid ? "Pagada" : "Pendiente de Pago"}
              </span>
            </div>
            {/* Items */}
            {order!.OrderItem.map((item) => (
              <div
                key={`${item.product.slug}-${item.size}`}
                className="flex mb-5"
              >
                <Image
                  src={`/products/${item.product.productImage[0].url}`}
                  width={100}
                  height={100}
                  alt={item.product.title}
                  className="mr-5 "
                  unoptimized
                />
                <div>
                  <p>
                    {item.product.title} - {item.size}
                  </p>
                  <p>{`${formatPrice(item.price)} x ${item.quantity}`} </p>
                  <p className="font-bold">
                    Subtotal: {item.price * item.quantity}{" "}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Resumen de la Compra */}
          <div className="bg-white  rounded-xl shadow-xl p-7 h-auto">
            <h2 className="font-bold text-2xl mb-2">Direccion de entrega</h2>
            <div className="mb-10 ">
              <p className="text-xl">{`${address!.firstName} ${address?.lastName}`}</p>
              <p>{address?.address}</p>
              {address?.address2 && <p>{address.address2}</p>}

              <p>{address?.city}</p>
              <p>{address?.country.name}</p>
              <p>{address?.postalCode}</p>
              <p>{address?.phone}</p>
            </div>

            {/* Divider */}
            <div className="w-full h-[0.5px] rounded bg-gray-200 mb-10"></div>
            <h2 className="text-2xl mb-2">Resumen de la Compra</h2>
            <div className="grid grid-cols-2 ">
              <span>N. Productos</span>
              <span className="text-right">
                {order!.itemsInOrder === 1
                  ? `${order!.itemsInOrder} articulo`
                  : `${order!.itemsInOrder} articulos`}
              </span>

              <span>Subtotal</span>
              <span className="text-right">{formatPrice(order!.subTotal)}</span>

              <span>Impuestos 15%</span>
              <span className="text-right">{formatPrice(order!.tax)}</span>

              <span className="mt-5 text-2xl">Total</span>
              <span className=" mt-5 text-2xl">
                {formatPrice(order!.total)}
              </span>
            </div>

            <div className="mt-5 mb-2 w-full">
              <div
                className={clsx(
                  "flex items-center rounded-lg py-2  px-3.5 text-xs font-bold text-white mb-5",
                  {
                    "bg-red-500": !isPaid,
                    "bg-green-700": isPaid,
                  },
                )}
              >
                <IoCardOutline size={30} />
                {/* <span className="mx-2 ">Pendiente de Pago</span> */}
                <span className="mx-2 ">
                  {isPaid ? "Pagada" : " Pendiente de Pago"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
