"use client";

import Link from "next/link";

export default function Desechables() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥡 Desechables</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/desechables/servilletas"
          className="bg-white p-5 rounded shadow hover:bg-gray-100 transition block text-lg font-semibold text-gray-800"
        >
          🧻 Servilletas
        </Link>

        <Link
          href="/desechables/vasos"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Vasos
        </Link>

        <Link
          href="/desechables/platos"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍽️ Platos
        </Link>

        <Link
          href="/desechables/cubiertos"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🍴 Cubiertos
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