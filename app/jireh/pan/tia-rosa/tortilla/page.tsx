"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function TiaRosaTortilla() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Tortilla de Harina 15pzas", precio: 18 },
    { nombre: "Tortillas 15pzas", precio: 25 },
    { nombre: "Tortillas 22pzas", precio: 38 },
    { nombre: "Tortillas 30pzas", precio: 50 },
    { nombre: "Tortillas Parrilleras 10pzas", precio: 30 },

    // Tostadas y Totopos
    { nombre: "Tostada Ondulada 30pzas", precio: 37 },
    { nombre: "Tostada Plana 15pzas", precio: 26 },
    { nombre: "Totopos Chilaquiles 280g", precio: 32 },
    { nombre: "Totopos Chilaquiles 500g", precio: 50 },
    { nombre: "Totopos 280g", precio: 30 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🌮 Tía Rosa – Tortilla</h1>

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
        <a href="/pan/tia-rosa" className="text-blue-600 hover:underline">
          ← Regresar a Tía Rosa
        </a>
      </div>
    </main>
  );
}