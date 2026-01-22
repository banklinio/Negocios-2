"use client";
import { useCarrito } from "@/app/context/CarritoContext";

export default function DelValleNectares() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Generosa Durazno 413 ml", precio: 18 },
    { nombre: "Generosa Mango 413 ml", precio: 18 },
    { nombre: "Del Valle Mango 1 L", precio: 31 },
    { nombre: "Del Valle Durazno 1 L", precio: 31 },
    { nombre: "Del Valle Arándano 1 L", precio: 31 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🧃 Del Valle – Néctares</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-purple-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-purple-500 text-white px-4 py-1 rounded hover:bg-purple-600"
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