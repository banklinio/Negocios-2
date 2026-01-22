'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function PenafielSabores() {
  const { agregar } = useCarrito();

  const productos = [
    // 600 ml
    { nombre: 'Peñafiel LimonAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel NaranjAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel PiñAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel FresAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel ToronjAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel MangAda 600 ml', precio: 21 },
    { nombre: 'Peñafiel ManzAda 600 ml', precio: 21 },

    // 2 L
    { nombre: 'Peñafiel LimonAda 2 L', precio: 38 },
    { nombre: 'Peñafiel NaranjAda 2 L', precio: 38 },
    { nombre: 'Peñafiel PiñAda 2 L', precio: 38 },
    { nombre: 'Peñafiel FresAda 2 L', precio: 38 },
    { nombre: 'Peñafiel ToronjAda 2 L', precio: 38 },
    { nombre: 'Peñafiel MangAda 2 L', precio: 38 },
    { nombre: 'Peñafiel ManzAda 2 L', precio: 38 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🍓 Peñafiel – Sabores
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-green-100 hover:shadow-lg transition duration-200 cursor-pointer"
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
        <a
          href="/jireh//refrescos/penafiel/"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Peñafiel
        </a>
      </div>
    </main>
  );
}
