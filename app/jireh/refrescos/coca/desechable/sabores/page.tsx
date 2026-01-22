'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function SaboresDesechable() {
  const { agregar } = useCarrito();

  const productos = [
    // Sabores normales
    { nombre: 'Fizz 600ml', precio: 20 },
    { nombre: 'Fanta 600ml', precio: 20 },
    { nombre: 'Sprite 600ml', precio: 20 },
    { nombre: 'Mundet 600ml', precio: 20 },

    // Presentaciones 2 litros
    { nombre: 'Mundet Durazno 2L', precio: 28 },
    { nombre: 'Mundete Pera 2L', precio: 28 },
    { nombre: 'Mundet Mnadarina 2L', precio: 28 },
    { nombre: 'Mundet Piña 2L', precio: 28 },
    { nombre: 'Ameyal Fresa-Kiwi 2L', precio: 25 },
    { nombre: 'Fizz 2L', precio: 28 },
    { nombre: 'Yoli 2L', precio: 28 },
    { nombre: 'Sprite 2L', precio: 28 },
    { nombre: 'Senzao 2L', precio: 28 },
    { nombre: 'Sidral 2L', precio: 28 },
    { nombre: 'Delaware 2L', precio: 28 },

    // Sabores de 3 litros
    { nombre: 'Mundet 3L', precio: 40 },
    { nombre: 'Fanta 3L', precio: 40 },
    { nombre: 'Sprite 3L', precio: 40 },
    { nombre: 'Delaware 3L', precio: 40 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🥤 Sabores Desechables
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
        <a
          href="/jireh/refrescos/coca/desechable"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Coca Desechable
        </a>
      </div>
    </main>
  );
}
