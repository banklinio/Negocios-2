"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function BimboSeco() {
  const { agregar } = useCarrito();
  const productos = [
    // 🥖 Tostados
    { nombre: "Tostado Brioche 14p 210g", precio: 36 },
    { nombre: "Tostado Clásico 210g", precio: 34 },
    { nombre: "Tostado Doble Fibra 250g", precio: 36 },
    { nombre: "Tostado Integral 250g", precio: 36 },

    // ☕ Molidos
    { nombre: "Molido Clásico 210g", precio: 28 },
    { nombre: "Molido Clásico 400g", precio: 40 },
    { nombre: "Molido Crujiente 175g", precio: 28 },

    // 🧈 Mini Pan
    { nombre: "Mini Pan Tostado Mantequilla 115g", precio: 25 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍞 Bimbo – Pan Seco</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div key={index} className="bg-white p-4 rounded shadow text-center">
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <a href="/pan/bimbo" className="text-blue-600 hover:underline">
          ← Volver a Bimbo
        </a>
      </div>

    </main>
  );
}
