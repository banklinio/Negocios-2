'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function RedCola() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Red Cola 600 ml', precio: 16 },
    { nombre: 'Red Cola 2 L', precio: 27 },
    { nombre: 'Red Cola 3 L', precio: 35 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🔴 Red Cola</h1>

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
        <a href="/jireh/refrescos/" className="text-blue-600 hover:underline">
          ← Regresar a Jarritos
        </a>
      </div>
    </main>
  );
}
