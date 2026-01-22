"use client";
import { useCarrito } from '@/app/context/CarritoContext';

export default function MarinelaGalletas() {
  const { agregar } = useCarrito();

  const productos = [
    // Barritas
    { nombre: "Barritas Fresa", precio: 16 },
    { nombre: "Barritas Mora", precio: 16 },
    { nombre: "Barritas Piña", precio: 16 },

    // Otros
    { nombre: "Barritas Two Pack 2 pzas", precio: 20 },
    { nombre: "Bites Canelitas y Triki Trakes", precio: 15 },
    { nombre: "Bombonete", precio: 15 },
    { nombre: "Canelitas 2 pzas", precio: 22 },
    { nombre: "Galleta Gansito y Pingüino", precio: 10 },
    { nombre: "Galleta Pingüino y Gansito", precio: 34 },
    { nombre: "Fruti Sponch 8 pzas", precio: 24 },
    { nombre: "Lors", precio: 18 },
    { nombre: "Mini Barritas Fresa 8 pzas", precio: 20 },
    { nombre: "Mini Rocko", precio: 4 },
    { nombre: "Mobi", precio: 8 },
    { nombre: "Platívolos", precio: 18 },
    { nombre: "Polvorones 8 pzas", precio: 22 },

    // Príncipe sabores
    { nombre: "Príncipe Chocolate 12 pzas", precio: 22 },
    { nombre: "Príncipe Avellana 12 pzas", precio: 22 },
    { nombre: "Príncipe Choc. Blanco 12 pzas", precio: 22 },
    { nombre: "Príncipe Limón 12 pzas", precio: 22 },

    // Otros
    { nombre: "Rocko", precio: 10 },
    { nombre: "Sponch", precio: 22 },

    // Suavicremas sabores
    { nombre: "Suavicremas Chocolate", precio: 20 },
    { nombre: "Suavicremas Fresa", precio: 20 },
    { nombre: "Suavicremas Vainilla", precio: 20 },

    // Triki Trakes
    { nombre: "Triki Trakes", precio: 20 },
    { nombre: "Triki Trakes Bombon 10 pzas", precio: 20 },

    // MaxiTubos sabores (estos ya representan presentaciones enteras)
    { nombre: "MaxiTubos Príncipe", precio: 32 },
    { nombre: "MaxiTubos Triki Trakes", precio: 32 },
    { nombre: "MaxiTubos Canelitas", precio: 32 },
    { nombre: "MaxiTubos Sponch", precio: 32 },
    { nombre: "MaxiTubos Lors", precio: 32 },
    { nombre: "MaxiTubos Polvorones", precio: 32 },
    { nombre: "MaxiTubos Mini Barritas Fresa y Piña", precio: 32 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🍪 Marinela – Galletas</h1>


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
