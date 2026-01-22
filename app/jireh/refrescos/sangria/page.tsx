'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function Sangria() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Sangría Señorial 355 ml', precio: 16 },
    { nombre: 'Sangría Señorial 600 ml', precio: 22 },
    { nombre: 'Sangría Señorial 2.75 L', precio: 44 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🍷 Sangría Señorial
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-purple-100 hover:shadow-lg transition duration-200 cursor-pointer"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/jireh/refrescos" className="text-blue-600 hover:underline">
          ← Regresar a Refrescos
        </a>
      </div>
    </main>
  );
}
