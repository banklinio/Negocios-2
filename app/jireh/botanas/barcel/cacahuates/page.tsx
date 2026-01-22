"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function CacahuatesBarcel() {
  const { agregar } = useCarrito();

  const productos = [
    // 👇 Golden Nuts
    { nombre: "Golden Nuts Salado 78 g", precio: 17 },
    { nombre: "Golden Nuts Salado 110 g", precio: 25 },
    { nombre: "Golden Nuts Enchilado 78 g", precio: 17 },
    { nombre: "Golden Nuts Enchilado 110 g", precio: 25 },
    { nombre: "Golden Nuts Pepitas 55 g", precio: 20 },

    // 👇 Kiyakis
    { nombre: "Kiyakis 60 g", precio: 10 },
    { nombre: "Kiyakis 120 g", precio: 20 },

    // 👇 Hot Nuts
    { nombre: "Hot Nuts Fuego 75 g", precio: 17 },
    { nombre: "Hot Nuts Fuego 115 g", precio: 25 },
    { nombre: "Hot Nuts Original 75 g", precio: 17 },
    { nombre: "Hot Nuts Original 115 g", precio: 25 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🥜 Barcel – Cacahuates</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-lime-100 hover:shadow-lg transition duration-200 cursor-pointer"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-lime-600 text-white px-4 py-1 rounded hover:bg-lime-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/botanas/barcel" className="text-blue-600 hover:underline">
          ← Regresar a Barcel
        </a>
      </div>
    </main>
  );
}