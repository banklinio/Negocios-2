'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function BigMix() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Big Mix Queso 80 g', precio: 15 },
    { nombre: 'Big Mix Fuego 80 g', precio: 15 },
    { nombre: 'Big Mix Salsa Inglesa 80 g', precio: 15 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🥡 Barcel – Big Mix
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-orange-100 hover:shadow-lg transition duration-200 cursor-pointer"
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
        <a href="/botanas/barcel" className="text-blue-600 hover:underline">
          ← Regresar a Barcel
        </a>
      </div>
    </main>
  );
}
