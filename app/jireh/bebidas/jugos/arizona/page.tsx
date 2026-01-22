"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function Arizona() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Arizona Mango 680 ml", precio: 20 },
    { nombre: "Arizona Sandía 680 ml", precio: 20 },
    { nombre: "Arizona Guayaba 680 ml", precio: 20 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🧃 Arizona – 680 ml</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-teal-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-teal-600 text-white px-4 py-1 rounded hover:bg-teal-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/bebidas/jugos" className="text-blue-600 hover:underline">
          ← Regresar a Jugos
        </a>
      </div>
    </main>
  );
}