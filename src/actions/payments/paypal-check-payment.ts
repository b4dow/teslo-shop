"use server";

import { PaypalOrderStatusResponse } from "@/interfaces";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const paypalCheckPayment = async (paypalTransationId: string) => {
  const authToken = await getPaypalBearerToken();

  if (!authToken) {
    return {
      ok: false,
      message: "No se pudo validar el token de confirmacion",
    };
  }

  const resp = await verifyPaypalPayment(paypalTransationId, authToken);
  if (!resp) {
    return {
      ok: false,
      message: "Error al verificar el pago",
    };
  }

  const { status, purchase_units } = resp;

  if (status !== "COMPLETED") {
    return {
      ok: false,
      message: "No se hizo el pago en paypal",
    };
  }

  const { invoice_id: orderId } = purchase_units[0];
  // todo: Realizar actualizacion en nuestra base de datos.
  try {
    await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        isPaid: true,
        paidAt: new Date(),
      },
    });
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      message: "500 - El pago no se pudo realizar",
    };
  }

  //revalidad el Path
  revalidatePath(`orders/${orderId}`);

  return {
    ok: true,
  };
};

const getPaypalBearerToken = async (): Promise<string | null> => {
  const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  const PAYPAL_SECRET = process.env.PAYPAL_SECRET;

  const oAuth2Url = process.env.PAYPAL_OAUTH_URL ?? "";

  const base64Token = Buffer.from(
    `${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`,
  ).toString("base64");

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${base64Token}`,
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
  };

  try {
    const result = await fetch(oAuth2Url, {
      ...options,
      cache: "no-store",
    }).then((res) => res.json());

    return result.access_token;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const verifyPaypalPayment = async (
  paypalTransationId: string,
  bearerToken: string,
): Promise<PaypalOrderStatusResponse | null> => {
  const paypalOrderUrl = `${process.env.PAYPAL_ORDERS_URL}/${paypalTransationId}`;

  const options = {
    method: "GET",
    headers: {
      "User-Agent": "insomnia/11.6.1",
      Authorization: `Bearer ${bearerToken}`,
    },
  };
  try {
    const response = await fetch(paypalOrderUrl, {
      ...options,
      cache: "no-store",
    }).then((r) => r.json());
    return response;
  } catch (error) {
    console.log(error);
    return null;
  }
};
