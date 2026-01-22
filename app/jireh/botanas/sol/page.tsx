"use client";

import Link from "next/link";

export default function Sol() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🟢 Sol</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/botanas/sol/papas"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🥔 Papas
        </Link>

        <Link
          href="/botanas/sol/chicharrones"
          className="bg-white p-5 rounded shadow hover:bg-green-200 transition block text-lg font-semibold text-gray-800"
        >
          🐷 Chicharrones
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