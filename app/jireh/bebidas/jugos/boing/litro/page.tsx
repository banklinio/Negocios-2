'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function BoingLitro() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: 'Boing Piña 1 L', precio: 30 },
    { nombre: 'Boing Uva 1 L', precio: 30 },
    { nombre: 'Boing Arándano 1 L', precio: 30 },
    { nombre: 'Boing Naranja 1 L', precio: 30 },
    { nombre: 'Boing Manzana 1 L', precio: 30 },
    { nombre: 'Boing Guayaba 1 L', precio: 30 },
    { nombre: 'Boing Fresa 1 L', precio: 30 },
    { nombre: 'Boing Mango 1 L', precio: 30 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🥤 Boing – 1 L</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-red-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a
          href="/bebidas/jugos/boing"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Boing
        </a>
      </div>
    </main>
  );
}
