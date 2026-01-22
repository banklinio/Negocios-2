"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function MarinelaPastelito() {
  const { agregar } = useCarrito();

  const productos = [
    { nombre: "Choco Roles", precio: 22 },
    { nombre: "Dona Gansito", precio: 15 },
    { nombre: "Dúo Mini Pay Piña", precio: 25 },
    { nombre: "Dúo Mini Pay Nuez", precio: 25 },
    { nombre: "Dúo Napolitano", precio: 25 },
    { nombre: "Gansito", precio: 18 },
    { nombre: "Mini Choco Roles", precio: 8 },
    { nombre: "Mini Gansito", precio: 8 },
    { nombre: "Mini Pingüino", precio: 8 },
    { nombre: "Pastelito Hershey's", precio: 14 },
    { nombre: "Pastelito Bocadin", precio: 8 },
    { nombre: "Pingüinos 2pzas", precio: 22 },
    { nombre: "Pingüinos 3pzas", precio: 28 },
    { nombre: "Pingüinos Hershey's 2pzas", precio: 22 },
    { nombre: "Rollo Fresa", precio: 18 },
    { nombre: "Submarino Chocolate", precio: 20 },
    { nombre: "Submarino Fresa", precio: 20 },
    { nombre: "Submarino Vainilla", precio: 20 }
  ];
  
  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🧁 Marinela – Pastelito</h1>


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
  <a href="/pan/marinela" className="text-blue-600 hover:underline">
    ← Regresar a Marinela
  </a>
</div>

    </main>
  );
}
