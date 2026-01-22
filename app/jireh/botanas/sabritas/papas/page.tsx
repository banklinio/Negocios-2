"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function SabritasPapas() {
  const { agregar } = useCarrito();

  const productos = [
    // Sabritas
    { nombre: "Sabritas Originales 42g", precio: 20 },
    { nombre: "Sabritas Limón 42g", precio: 20 },
    { nombre: "Sabritas Adobadas 42g", precio: 20 },
    { nombre: "Sabritas Receta Crujiente Flamin Hot 57g", precio: 20 },
    { nombre: "Sabritas Flamin Hot 42g", precio: 20 },
    { nombre: "Sabritas Crema y Especias 42g", precio: 20 },

    // Ruffles
    { nombre: "Ruffles Original 48g", precio: 20 },
    { nombre: "Ruffles Mega Crunch 48g", precio: 20 },
    { nombre: "Ruffles Queso 48g", precio: 20 },

    // Doritos
    { nombre: "Doritos Nacho 58g", precio: 20 },
    { nombre: "Doritos Incógnita 58g", precio: 20 },
    { nombre: "Doritos Flamin Hot 58g", precio: 20 },
    { nombre: "Doritos Diablo 58g", precio: 20 },
    { nombre: "Doritos Dinamita Chile y Limón 70g", precio: 20 },
    { nombre: "Doritos Dinamita Flamin Hot 70g", precio: 20 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🥔 Sabritas – Papas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:bg-yellow-100 transition text-center"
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
        <a href="/botanas/sabritas" className="text-blue-600 hover:underline">
          ← Regresar a Sabritas
        </a>
      </div>
    </main>
  );
}