"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function TiaRosaGalletas() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Galleta con Avena", precio: 12 },
    { nombre: "Galleta con Arándano", precio: 12 },
    { nombre: "Panera Polvoroncitos Caseros 20 pzas", precio: 2 },
    { nombre: "Pastitas Cuadradas", precio: 12 },
    { nombre: "Polvoroncitos 6 pzas", precio: 18 },
    { nombre: "Mini Polvoroncitos 5 pzas", precio: 12 },

    // Tartinas sabores
    { nombre: "Tartinas Fresa 8 pzas", precio: 20 },
    { nombre: "Tartinas Piña 8 pzas", precio: 20 },
    { nombre: "Tartinas Zarzamora 8 pzas", precio: 20 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍪 Tía Rosa – Galletas</h1>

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