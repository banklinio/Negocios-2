"use client";

import Link from "next/link";

export default function CroquetasPerro() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🐶 Croquetas – Perro</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/mascotas/croquetas/perro/pedigree"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🟡 Pedigree
        </Link>

        <Link
          href="/mascotas/croquetas/perro/dog-chow"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🟢 Dog Chow
        </Link>

        <Link
          href="/mascotas/croquetas/perro/ganador"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🔴 Ganador
        </Link>

        <Link
          href="/mascotas/croquetas/perro/pal"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🔵 PAL
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/mascotas/croquetas" className="text-blue-600 hover:underline">
          ← Volver a Croquetas
        </Link>
      </div>
    </main>
  );
}