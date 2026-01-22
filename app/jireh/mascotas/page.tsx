"use client";

import Link from "next/link";

export default function Mascotas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🐾 Mascotas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/mascotas/croquetas"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🍖 Croquetas
        </Link>

        <Link
          href="/mascotas/sobres"
          className="bg-white p-5 rounded shadow hover:bg-orange-200 transition block text-lg font-semibold text-gray-800"
        >
          🥫 Sobres
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Volver al Menú Principal
        </Link>
      </div>
    </main>
  );
}