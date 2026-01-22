"use client";

import Link from "next/link";

export default function TiaRosa() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥐 Tía Rosa</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/pan/tia-rosa/dulce"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍬 Dulce
        </Link>

        <Link
          href="/pan/tia-rosa/galleta"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍪 Galleta
        </Link>

        <Link
          href="/pan/tia-rosa/tortilla"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🌮 Tortilla
        </Link>
      </div>

      <div className="mt-10">
        <Link
          href="/pan"
          className="text-blue-600 hover:underline"
        >
          ← Volver a Pan
        </Link>
      </div>
    </main>
  );
}