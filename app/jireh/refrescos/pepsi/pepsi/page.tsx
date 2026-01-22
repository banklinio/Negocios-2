'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function PepsiPage() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Pepsi 600 ml', precio: 17 },
    { nombre: 'Pepsi 1.75 L', precio: 27 },
    { nombre: 'Pepsi 3 L', precio: 32 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🔵 Pepsi</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-blue-100 hover:shadow-lg transition duration-200 cursor-pointer"
          >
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
          href="/jireh/refrescos/pepsi"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Pepsi
        </a>
      </div>
    </main>
  );
}
