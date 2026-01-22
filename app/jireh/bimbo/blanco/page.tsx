"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function BimboBlanco() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Pan Artesano", precio: 52 },
    { nombre: "Pan Blanco Barrilito", precio: 25 },
    { nombre: "Pan Blanco Grande", precio: 49 },
    { nombre: "Pan Cero Cero", precio: 64 },
    { nombre: "Pan Integral Barrilito", precio: 28 },
    { nombre: "Pan Integral Grande", precio: 52 },
    { nombre: "Pan Linaza", precio: 62 },
    { nombre: "Pan Multigrano Cero Cero", precio: 64 },
    { nombre: "Medias Noches 8 pzas", precio: 46 },
    { nombre: "Bimbollos 8 pzas", precio: 52 },
    { nombre: "Bimbollos Brioche 6 pzas", precio: 64 },
    { nombre: "Bimbollos Súper 6 pzas", precio: 54 },
    { nombre: "Bimbollos Parrilleros 6 pzas", precio: 56 },
    { nombre: "Bollos Súper 12 pzas", precio: 90 },
  

  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍞 Bimbo – Pan Blanco</h1>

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
      <div className="mt-6 text-center">
        <a href="/pan/bimbo" className="text-blue-600 hover:underline">
          ← Volver a Bimbo
        </a>
      </div>

    </main>
  );
}
