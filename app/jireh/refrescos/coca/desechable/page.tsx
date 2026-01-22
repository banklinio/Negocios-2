'use client';

import Link from 'next/link';

export default function CocaDesechable() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥤 Coca-Cola – Desechable</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/jireh/refrescos/coca/desechable/coca"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Coca
        </Link>

        <Link
          href="/jireh/refrescos/coca/desechable/sabores"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍹 Sabores
        </Link>
      </div>

      <div className="mt-10">
        <Link
          href="/jireh/refrescos/coca/"
          className="text-blue-600 hover:underline"
        >
          ← Volver a Coca-Cola
        </Link>
      </div>
    </main>
  );
}
