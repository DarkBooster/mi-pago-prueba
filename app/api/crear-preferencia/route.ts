import { NextRequest, NextResponse } from "next/server";
import { MercadoPagoConfig, Preference } from "mercadopago";

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN ?? "",
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validar que lleguen los datos
    if (!body.title || !body.quantity || !body.price) {
      return NextResponse.json(
        { error: "Faltan datos del producto" },
        { status: 400 }
      );
    }

    // Asegurarse de que NEXT_PUBLIC_BASE_URL exista
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl) {
      console.error("NEXT_PUBLIC_BASE_URL no está definido");
      return NextResponse.json(
        { error: "Configuración de URL base faltante" },
        { status: 500 }
      );
    }

    const successUrl = `${baseUrl}/pago`;
    const failureUrl = `${baseUrl}/pago`;
    const pendingUrl = `${baseUrl}/pago`;

    console.log("NEXT_PUBLIC_BASE_URL:", baseUrl);
    console.log("back_urls:", { success: successUrl, failure: failureUrl, pending: pendingUrl });

    const preferenceData = {
      items: [
        {
          id: "item.001",
          title: body.title,
          quantity: Number(body.quantity),
          unit_price: Number(body.price),
          currency_id: "ARS",
        },
      ],
      back_urls: {
        success: successUrl,
        failure: failureUrl,
        pending: pendingUrl,
      },
      // auto_return: "approved",  // coméntalo mientras verificamos las URLs
    };

    const preference = new Preference(client);
    const result = await preference.create({ body: preferenceData });

    return NextResponse.json({ id: result.id });
  } catch (error) {
    console.error("Error al crear la preferencia:", error);
    return NextResponse.json(
      { error: "Error al crear la preferencia" },
      { status: 500 }
    );
  }
}
