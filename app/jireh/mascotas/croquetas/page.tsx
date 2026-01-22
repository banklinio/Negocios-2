"use client";

import Link from "next/link";

export default function Croquetas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍖 Croquetas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/mascotas/croquetas/gato"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🐱 Gato
        </Link>

        <Link
          href="/mascotas/croquetas/perro"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🐶 Perro
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/mascotas" className="text-blue-600 hover:underline">
          ← Volver a Mascotas
        </Link>
      </div>
    </main>
  );
}