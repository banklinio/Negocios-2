"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function BimboDulce() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Bimbuñuelos 6 pzas", precio: 22 },
    { nombre: "Colchones 6 pzas", precio: 16 },
    { nombre: "Concha Vainilla", precio: 10 },
    { nombre: "Conchas 2 pzas", precio: 20 },
    { nombre: "Crossantines Choco", precio: 8 },
    { nombre: "Crossantines Choco 3 pzas", precio: 20 },
    { nombre: "Donas Azucaradas 6 pzas", precio: 22 },
    { nombre: "Doners", precio: 25 },
    { nombre: "Donitas Espolvoreadas", precio: 10 },
    { nombre: "Donitas Espolvoreadas 8 pzas", precio: 22 },
    { nombre: "Duo Nito 2 pzas", precio: 28 },
    { nombre: "Hotkis Cajeta", precio: 8 },
    { nombre: "Little Bites Chispas", precio: 15 },
    { nombre: "Madalenas 3 pzas", precio: 22 },
    { nombre: "Mantecadas Vainilla 2 pzas", precio: 12 },
    { nombre: "Mantecadas Chispas de Chocolate", precio: 32 },
    { nombre: "Mantecadas Nuez 6 pzas", precio: 32 },
    { nombre: "Mantecadas Vainilla 6 pzas", precio: 32 },
    { nombre: "Mantechox Hershey’s 2 pzas", precio: 15 },
    { nombre: "Nito", precio: 17 },
    { nombre: "Panqué Mármol", precio: 42 },
    { nombre: "Panqué Pasas", precio: 42 },
    { nombre: "Panqué Nuez", precio: 42 },
    { nombre: "Panquecitos Gota de Chocolate 2 pzas", precio: 22 },
    { nombre: "Rebanadas", precio: 10 },
    { nombre: "Roles Canela 3 pzas", precio: 25 },
    { nombre: "Roles Glass 3 pzas", precio: 25 },
    { nombre: "Roles Canela 6 pzas", precio: 42 },
  ];


  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍩 Bimbo – Pan Dulce</h1>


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
