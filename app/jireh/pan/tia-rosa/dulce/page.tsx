"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function TiaRosaDulce() {
  const { agregar } = useCarrito();

  const productos = [
    // Bigotes sabores
    { nombre: "Bigotes Cajeta", precio: 16 },
    { nombre: "Bigotes Chocolate", precio: 16 },
    { nombre: "Bigotes Duo Chocolate", precio: 28 },

    // Panes varios
    { nombre: "Conchas 2 pzas", precio: 22 },
    { nombre: "Cuernitos 2 pzas", precio: 20 },
    { nombre: "Doraditas Divididas", precio: 18 },
    { nombre: "Doraditas Nuez", precio: 18 },
    { nombre: "Mini Divididas", precio: 10 },

    // Mantecadas sabores
    { nombre: "Mantecadas Vainilla 3 pzas", precio: 26 },
    { nombre: "Mantecadas Vainilla", precio: 10 },
    { nombre: "Mantecadas Chocolate 3 pzas", precio: 26 },
    { nombre: "Mantecadas Naranja 3 pzas", precio: 26 },

    // Otros
    { nombre: "Madalenas Cuadradas", precio: 10 },
    { nombre: "Muffin Casero", precio: 18 },
    { nombre: "Pachoncitos 2 pzas", precio: 22 },
    { nombre: "Panqué Casero", precio: 35 },
    { nombre: "Semitas 1 pza", precio: 14 },
    { nombre: "Semitas 2 pzas", precio: 25 },
    { nombre: "Julitas", precio: 6 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍞 Tía Rosa – Dulce</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto w-full">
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