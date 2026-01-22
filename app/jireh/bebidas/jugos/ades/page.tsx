'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function Ades() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Ades Natural 946 ml', precio: 34 },
    { nombre: 'Ades Almendra 946 ml', precio: 42 },
    { nombre: 'Ades Mango 946 ml', precio: 29 },
    { nombre: 'Ades Durazno 946 ml', precio: 29 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🥛 Ades – 946 ml</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-green-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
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
        <a href="/bebidas/jugos" className="text-blue-600 hover:underline">
          ← Regresar a Jugos
        </a>
      </div>
    </main>
  );
}
