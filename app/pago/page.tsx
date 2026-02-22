"use client";

import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";
import { useState } from "react";

// Inicializa el SDK con tu clave pública de prueba
initMercadoPago(process.env.NEXT_PUBLIC_MP_PUBLIC_KEY ?? "", {
  locale: "es-AR",
});

export default function PagoPage() {
  const [preferenceId, setPreferenceId] = useState<string | null>(null);

  const handlePagar = async () => {
    const res = await fetch("/api/crear-preferencia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Producto de prueba",
        price: 1000,
        quantity: 1,
      }),
    });

    const data = await res.json();
    setPreferenceId(data.id);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Prueba de pago con Mercado Pago (Checkout Pro)</h1>
      {!preferenceId ? (
        <button
          onClick={handlePagar}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            backgroundColor: "#009ee3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Pagar ahora
        </button>
      ) : (
        <div>
          <h2>Redirigiendo al checkout...</h2>
          <Wallet
            initialization={{
              preferenceId,
              redirectMode: "self", // abre en la misma pestaña
            }}
          />
        </div>
      )}
    </div>
  );
}
