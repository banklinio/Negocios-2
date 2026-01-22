"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function PapasBarcel() {
  const { agregar } = useCarrito();

  const productos = [
    // 👇 Chicas
    { nombre: "Chips Sal 52 g", precio: 20 },
    { nombre: "Chips Fuego 52 g", precio: 20 },
    { nombre: "Chips Jalapeño 52 g", precio: 20 },
    { nombre: "Wapas Queso 52 g", precio: 15 },
    { nombre: "Barcel Sal 45 g", precio: 15 },
    { nombre: "Toreadas 45 g", precio: 15 },
    { nombre: "Chicharrón de Cerdo 30 g", precio: 15 },

    // 👇 Grandes
    { nombre: "Chips Sal 170 g", precio: 55 },
    { nombre: "Chips Fuego 170 g", precio: 55 },
    { nombre: "Chips Adobadas 170 g", precio: 55 },
    { nombre: "Toreadas 170 g", precio: 55 },
    { nombre: "Chicharrón de Cerdo 70 g", precio: 30 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🔴 Barcel – Papas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-red-100 hover:shadow-lg transition duration-200 cursor-pointer"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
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