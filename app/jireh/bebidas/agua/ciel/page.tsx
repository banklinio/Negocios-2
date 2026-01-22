"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function Ciel() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Ciel 600 ml", precio: 10 },
    { nombre: "Ciel 1 L", precio: 13 },
    { nombre: "Ciel 2 L", precio: 20 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gradient-to-b from-sky-50 to-sky-100">
      <h1 className="text-3xl font-extrabold mb-8 text-center text-sky-700">
        💧 Ciel
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg hover:bg-sky-50 transition text-center border border-sky-200"
          >
            <h3 className="font-semibold text-lg text-sky-800">{p.nombre}</h3>
            <p className="text-gray-700 text-base mb-3">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700 transition font-medium"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <a href="/bebidas/agua" className="text-sky-700 hover:underline">
          ← Regresar a Agua
        </a>
      </div>
    </main>
  );
}