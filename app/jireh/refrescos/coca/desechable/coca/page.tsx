'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function CocaDesechableCoca() {
  const { agregar } = useCarrito();

  const productos = [
    // 🥤 Coca Cola Desechable

    { nombre: 'Coca Cola Lata 355 ml', precio: 22 },
    { nombre: 'Coca Cola Chubi NR', precio: 13 },
    { nombre: 'Coca Cola 400 ml NR', precio: 16 },
    { nombre: 'Coca Cola 600 ml NR', precio: 22 },
    { nombre: 'Coca Cola 1.350 ml NR', precio: 31 },
    { nombre: 'Coca Cola 1.750 ml NR', precio: 35 },
    { nombre: 'Coca Cola 3 lt NR', precio: 44 },

    // ⚪ Coca Cola Light
    { nombre: 'Coca Light Lata 355 ml', precio: 21 },

    // 🔴 Coca Cola Sin Azúcar
    { nombre: 'Coca Sin Azúcar CHUBI', precio: 8 },
    { nombre: 'Coca Sin Azúcar 600 ml NR', precio: 18 },
    { nombre: 'Coca Sin Azúcar 2 lt NR', precio: 25 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🥤 Coca-Cola – Desechable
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
2;
