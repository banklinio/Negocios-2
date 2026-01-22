"use client"; 
import { useCarrito } from "../context/CarritoContext";
import { MinusCircleIcon, PlusCircleIcon, Trash2 } from "lucide-react";

export default function CarritoPage() {
  const { carrito, agregar, quitar, vaciar } = useCarrito();

  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  const enviarPedido = () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    const mensaje = carrito
      .map((p) => `${p.nombre} - ${p.cantidad} pzas x $${p.precio} = $${p.precio * p.cantidad}`)
      .join("\n");

    const url = `https://wa.me/5570513835?text=🛒 Mi pedido:%0A${encodeURIComponent(
      mensaje
    )}%0A%0ATotal: $${total}`;

    window.open(url, "_blank");
  };

  return (
    <main className="min-h-screen flex justify-center items-center bg-gradient-to-r from-green-100 via-gray-100 to-green-50 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 transition-all">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-green-700 drop-shadow">
          🛒 Tu Carrito
        </h1>

        {carrito.length === 0 ? (
          <p className="text-gray-600 text-center">Tu carrito está vacío.</p>
        ) : (
          <div className="space-y-4">
            {carrito.map((p, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-green-50 p-5 rounded-xl shadow-md hover:scale-[1.01] transition"
              >
                <div className="flex-1">
                  <p className="font-bold text-lg text-gray-800">{p.nombre}</p>
                  <p className="text-gray-600">
                    ${p.precio} c/u | Subtotal: ${p.precio * p.cantidad}
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => quitar(p.nombre)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <MinusCircleIcon size={32} />
                  </button>
                  <span className="text-xl font-extrabold">{p.cantidad}</span>
                  <button
                    onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
                    className="text-green-600 hover:text-green-800 transition"
                  >
                    <PlusCircleIcon size={32} />
                  </button>
                </div>
              </div>
            ))}

            <div className="bg-gray-100 p-5 rounded-xl shadow-inner text-right">
              <h2 className="text-2xl font-bold text-green-700">Total: ${total}</h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={enviarPedido}
                className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-green-700 transition"
              >
                📲 Enviar pedido por WhatsApp
              </button>
              <button
                onClick={vaciar}
                className="flex-1 bg-red-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-red-700 flex items-center justify-center transition"
              >
                <Trash2 size={22} />
                <span className="ml-2">Vaciar carrito</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
