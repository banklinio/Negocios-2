"use client";

import Link from "next/link";

export default function Sabritas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥔 Sabritas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/botanas/sabritas/papas"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🥔 Papas
        </Link>

        <Link
          href="/botanas/sabritas/bolzaza"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🎉 Bolzaza
        </Link>

        <Link
          href="/botanas/sabritas/paquetaxo"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          📦 Paquetaxo
        </Link>

        <Link
          href="/botanas/sabritas/cacahuates"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🥜 Cacahuates
        </Link>

        <Link
          href="/botanas/sabritas/chetos"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🔥 Chetos
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/botanas" className="text-blue-600 hover:underline">
          ← Volver a Botanas
        </Link>
      </div>
    </main>
  );
}