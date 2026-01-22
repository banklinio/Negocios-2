"use client";
import { useCarrito } from "@/app/context/CarritoContext";

export default function DelValleJugos() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Valle Frut Naranja 355 ml", precio: 12 },
    { nombre: "Valle Frut Guayaba 355 ml", precio: 12 },
    { nombre: "Valle Frut Naranja 600 ml", precio: 19 },
    { nombre: "Valle Frut Guayaba 600 ml", precio: 19 },
    { nombre: "Valle Frut Naranja 2 L", precio: 29 },
    { nombre: "Valle Frut Guayaba 2 L", precio: 29 },
    { nombre: "Valle Frut Naranja 3 L", precio: 39 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍊 Del Valle – Jugos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-orange-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/bebidas/jugos/del-valle" className="text-blue-600 hover:underline">
          ← Regresar a Del Valle
        </a>
      </div>
    </main>
  );
}