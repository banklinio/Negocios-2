'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function PepsiSabores() {
  const { agregar } = useCarrito();

  const productos = [
    // Sabores de 600
    { nombre: 'Squirt 600 ml', precio: 17 },
    { nombre: 'Manzanita Sol 600 ml', precio: 17 },
    { nombre: '7Up 600 ml', precio: 17 },
    { nombre: 'Mirinda 600 ml', precio: 17 },

    // Sabores de 1.75
    { nombre: 'Squirt 1.75 L', precio: 25 },
    { nombre: '7Up 1.75 L', precio: 25 },
    { nombre: 'Manzanita Sol 1.75 L', precio: 25 },
    { nombre: 'Mirinda 1.75 L', precio: 25 },

    // Sabores de 3 litro
    { nombre: 'Mirinda 3 L', precio: 39 },
    { nombre: 'Squirt 3 L', precio: 39 },
    { nombre: 'Manzanita Sol 3 L', precio: 39 },
    { nombre: '7Up 3 L', precio: 39 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🍹 Pepsi – Sabores
      </h1>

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
        <a
          href="/jireh/refrescos/pepsi"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Pepsi
        </a>
      </div>
    </main>
  );
}
