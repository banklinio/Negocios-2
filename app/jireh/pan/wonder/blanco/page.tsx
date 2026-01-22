"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function WonderBlanco() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Súper Pan Blanco con Ajonjolí", precio: 54 },
    { nombre: "Wonder Integral 100% con Ajonjolí", precio: 56 },
    { nombre: "Hot Dogs 8 pzas", precio: 48 },
    { nombre: "Súper Hot Dogs 8 pzas", precio: 58 },
    { nombre: "Súper Bollos 8 pzas", precio: 65 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍞 Wonder – Blanco</h1>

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
      <div className="text-center mt-6">
        <a href="/pan/wonder" className="text-blue-600 hover:underline">
          ← Regresar a Wonder
        </a>
      </div>
    </main>
  );
}