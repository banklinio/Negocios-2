'use client';

import Link from 'next/link';

export default function Jarritos() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🧃 Jarritos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/jireh/refrescos/jarritos/jarritos"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Jarritos
        </Link>

        <Link
          href="/jireh/refrescos/jarritos/red-cola"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🔴 Red Cola
        </Link>
      </div>

      <div className="mt-10">
        <Link
          href="/jireh/refrescos/"
          className="text-blue-600 hover:underline"
        >
          ← Volver a Refrescos
        </Link>
      </div>
    </main>
  );
}
