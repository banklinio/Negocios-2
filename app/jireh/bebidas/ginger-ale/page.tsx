"use client";

import Link from "next/link";

export default function Ginger() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥂 Ginger Ale</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/ginger-ale/canada-dry"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🍃 Canada Dry
        </Link>

        <Link
          href="/bebidas/ginger-ale/schweppes"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍋 Schweppes
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/bebidas" className="text-blue-600 hover:underline">
          ← Volver a Bebidas
        </Link>
      </div>
    </main>
  );
}