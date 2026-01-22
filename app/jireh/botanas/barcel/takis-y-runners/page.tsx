"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function TakisRunners() {
  const { agregar } = useCarrito();

  const productos = [
    // 👇 Takis 70 g
    { nombre: "Takis Fuego 70 g", precio: 20 },
    { nombre: "Takis Intense Nacho 70 g", precio: 20 },
    { nombre: "Takis Chile y Limón 70 g", precio: 20 },
    { nombre: "Takis Original 70 g", precio: 20 },
    { nombre: "Takis Salsa Brava 70 g", precio: 20 },
    { nombre: "Takis Huakamoles 70 g", precio: 20 },
    { nombre: "Takis Blue Heat 70 g", precio: 20 },

    // 👇 Runners
    { nombre: "Runners Fuego 72 g", precio: 16 },
    { nombre: "Runners Chile y Limón 72 g", precio: 16 },
    { nombre: "Runners Sal y Limón 72 g", precio: 16 },
    { nombre: "Runners Blue Heat 72 g", precio: 16 },
    { nombre: "Runners Chipotles 65 g", precio: 16 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🟣 Takis & Runners</h1>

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
        <a href="/botanas/barcel" className="text-blue-600 hover:underline">
          ← Regresar a Barcel
        </a>
      </div>
    </main>
  );
}