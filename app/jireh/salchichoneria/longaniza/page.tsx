'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function Longaniza() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Longaniza Casera 1/4 kg', precio: 25 },
    { nombre: 'Longaniza Casera 1/2 kg', precio: 50 },
    { nombre: 'Longaniza Casera 1 kg', precio: 100 },
  ];

  return (
    <main className="min-h-screen p-6 bg-red-50">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-900">
        🌭 Longaniza Casera
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-red-100 transition text-center"
          >
            <h3 className="font-semibold text-gray-900">{p.nombre}</h3>
            <p className="text-gray-700">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/salchichoneria" className="text-blue-600 hover:underline">
          ← Regresar a Salchichonería
        </a>
      </div>
    </main>
  );
}
