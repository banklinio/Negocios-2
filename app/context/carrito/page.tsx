"use client";

import { useCarrito } from "../CarritoContext";

export default function CarritoPage() {
  const { carrito, vaciar } = useCarrito();

  const enviarPorWhatsApp = () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    let mensaje = "🛒 Hola, quiero pedir:\n\n";
    let total = 0;

    carrito.forEach((p) => {
      mensaje += `• ${p.nombre} - $${p.precio}\n`;
      total += p.precio;
    });

    mensaje += `\nTotal: $${total}`;

    const url = `https://wa.me/525570513835?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <main className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🛒 Carrito</h1>

      {carrito.length === 0 ? (
        <p className="text-gray-600">No has agregado productos.</p>
      ) : (
        <ul className="mb-4">
          {carrito.map((p, i) => (
            <li key={i}>• {p.nombre} - ${p.precio}</li>
          ))}
        </ul>
      )}

      <button
        onClick={enviarPorWhatsApp}
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
      >
        Enviar pedido por WhatsApp
      </button>

      <button
        onClick={vaciar}
        className="ml-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
      >
        Vaciar carrito
      </button>
    </main>
  );
}
