'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function Jarritos() {
  const { agregar } = useCarrito();

  const productos = [
    // 600 ml
    { nombre: 'Jarritos Manzana 600 ml', precio: 15 },
    { nombre: 'Jarritos Limón 600 ml', precio: 15 },
    { nombre: 'Jarritos Uva 600 ml', precio: 15 },
    { nombre: 'Jarritos Piña 600 ml', precio: 15 },
    { nombre: 'Jarritos Mandarina 600 ml', precio: 15 },
    { nombre: 'Jarritos Tamarindo 600 ml', precio: 15 },
    { nombre: 'Jarritos Toronja 600 ml', precio: 15 },
    { nombre: 'Jarritos Tutti Frutti 600 ml', precio: 15 },

    // 2 L
    { nombre: 'Jarritos Manzana 2 L', precio: 25 },
    { nombre: 'Jarritos Limón 2 L', precio: 25 },
    { nombre: 'Jarritos Uva 2 L', precio: 25 },
    { nombre: 'Jarritos Piña 2 L', precio: 25 },
    { nombre: 'Jarritos Mandarina 2 L', precio: 25 },
    { nombre: 'Jarritos Tamarindo 2 L', precio: 25 },
    { nombre: 'Jarritos Toronja 2 L', precio: 25 },
    { nombre: 'Jarritos Tutti Frutti 2 L', precio: 25 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🧃 Jarritos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow text-center hover:bg-yellow-100 hover:shadow-lg transition duration-200 cursor-pointer"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a
          href="/jireh/refrescos/jarritos"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Jarritos
        </a>
      </div>
    </main>
  );
}
