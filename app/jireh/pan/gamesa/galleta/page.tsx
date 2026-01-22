'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function GamesaGalletas() {
  const { agregar } = useCarrito();

  const productos = [
    // Marías
    { nombre: 'Marías', precio: 18 },
    { nombre: 'Marías de chocolate', precio: 22 },
    { nombre: 'Marías azucaradas', precio: 18 },

    // Saladas
    { nombre: 'Galletas saladas', precio: 22 },

    // Bombitos
    { nombre: 'Bombitos', precio: 16 },

    // Fruits & Arcoiris
    { nombre: 'Fruits', precio: 25 },
    { nombre: 'Arcoiris', precio: 25 },

    // Cremax
    { nombre: 'Cremax Vainilla', precio: 18 },
    { nombre: 'Cremax Chocolate', precio: 18 },
    { nombre: 'Cremax Fresa', precio: 18 },

    // Chokis
    { nombre: 'Chokis Originales', precio: 18 },
    { nombre: 'Chokis Chocolate', precio: 18 },
    { nombre: 'Chokis Rellenas', precio: 18 },

    // Emperador
    { nombre: 'Emperador Chocolate', precio: 18 },
    { nombre: 'Emperador Vainilla', precio: 18 },
    { nombre: 'Emperador Limón', precio: 18 },
    { nombre: 'Emperador Combinado', precio: 18 },
    { nombre: 'Emperador Senso', precio: 18 },
    { nombre: 'Emperador de Nuez', precio: 18 },

    // Crackets
    { nombre: 'Crackets chicas', precio: 14 },
    { nombre: 'Crackets grandes', precio: 18 },

    // Tubos
    { nombre: 'Marías Doradas Tubo', precio: 30 },
    { nombre: 'Cremax Vainilla Grandes', precio: 30 },
    { nombre: 'Cremax Chocolate Grande', precio: 30 },
    { nombre: 'Cremax Fresa Grande', precio: 30 },
    { nombre: 'Emperador Tubo Chocolate', precio: 30 },
    { nombre: 'Emperador Tubo Vainilla', precio: 30 },
    { nombre: 'Emperador Tubo Limón', precio: 30 },
    { nombre: 'Emperador Tubo Combinado', precio: 30 },
    { nombre: 'Emperador Tubo Nuez', precio: 30 },
    { nombre: 'Chokis Tubo', precio: 30 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🍪 Gamesa – Galletas
      </h1>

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
        <a href="/pan/gamesa" className="text-blue-600 hover:underline">
          ← Regresar a Gamesa
        </a>
      </div>
    </main>
  );
}
