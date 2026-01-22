"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function Frutsi() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Frutsi Uva 250 ml", precio: 10 },
    { nombre: "Frutsi Fresa 250 ml", precio: 10 },
    { nombre: "Frutsi Mango 250 ml", precio: 10 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🧃 Frutsi – 250 ml</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-pink-100 transition text-center"
          >
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-pink-500 text-white px-4 py-1 rounded hover:bg-pink-600"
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