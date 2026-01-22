'use client';
import Link from 'next/link';
import { useCarrito } from '@/app/context/CarritoContext';

export default function CocaRetornable() {
  const { agregar } = useCarrito();

  const productos = [
    // Coca-Cola retornable
    { nombre: 'Coca Cola 500ml Retornable', precio: 16 },
    { nombre: 'Coca Cola 1.25L Retornable', precio: 23 },
    { nombre: 'Coca Cola 3L Retornable', precio: 34 },

    // Sabores retornables
    // (cuando agregues, ponlos como objetos, no comas solas)
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🥤 Coca-Cola – Retornable
      </h1>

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
        <Link
          href="/jireh/refrescos/coca"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Coca-Cola
        </Link>
      </div>
    </main>
  );
}
