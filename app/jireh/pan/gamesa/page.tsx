"use client";

import Link from "next/link";

export default function Gamesa() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍪 Gamesa</h1>

      <div className="grid grid-cols-1 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/pan/gamesa/galleta"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍪 Galleta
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