'use client';

import Link from 'next/link';

export default function Bebidas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥤 Bebidas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/jireh/bebidas/alcohol"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Alcohol
        </Link>

        <Link
          href="/jireh/bebidas/ginger-ale"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🫚 Ginger Ale
        </Link>

        <Link
          href="/jireh/bebidas/agua"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 Agua
        </Link>

        <Link
          href="/jireh/bebidas/jugos"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🧃 Jugos
        </Link>

        <Link
          href="/jireh/bebidas/energetizantes"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          ⚡ Energéticas
        </Link>

        <Link
          href="/jireh/bebidas/electrolitos"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Electrolitos
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/jireh" className="text-blue-600 hover:underline">
          ← Volver a JIREH
        </Link>
      </div>
    </main>
  );
}
