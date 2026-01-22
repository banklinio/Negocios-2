"use client";

import Link from "next/link";

export default function Detergentes() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🧴 Detergentes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/detergentes/jabon"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🧼 Jabón
        </Link>

        <Link
          href="/detergentes/suavizante"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🌸 Suavizante
        </Link>

        <Link
          href="/detergentes/cloro"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🧴 Cloro
        </Link>

        <Link
          href="/detergentes/limpiadores"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          ✨ Limpiadores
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