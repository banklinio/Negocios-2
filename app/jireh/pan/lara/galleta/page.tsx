"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function LaraGalletas() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Animalitos Karamelo", precio: 22 },
    { nombre: "Canapinas 80g", precio: 14 },
    { nombre: "Canapinas 140g", precio: 20 },
    { nombre: "Decanelas Rosquillas", precio: 24 },
    { nombre: "Deliciosas Chocochispas y Vainilla", precio: 10 },
    { nombre: "Deliciosas Chocochispas y Vainilla (grande)", precio: 20 },
    { nombre: "Deliciosas Bombón", precio: 30 },
    { nombre: "Deliciosas Betunadas y Vainilla", precio: 28 },
    { nombre: "Favoritas Nuez y Vainilla", precio: 12 },
    { nombre: "Favoritas Nuez y Vainilla (grande)", precio: 18 },
    { nombre: "Magnas", precio: 25 },
    { nombre: "Marías", precio: 18 },
    { nombre: "Saladas", precio: 20 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍪 Lara – Galletas</h1>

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
        <a href="/pan/lara" className="text-blue-600 hover:underline">
          ← Regresar a Lara
        </a>
      </div>
    </main>
  );
}