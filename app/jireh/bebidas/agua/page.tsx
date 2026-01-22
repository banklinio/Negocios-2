'use client';

import Link from 'next/link';

export default function Agua() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">💧 Agua</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/agua/bonafont"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 Bonafont
        </Link>

        <Link
          href="/bebidas/agua/epura"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 E-pura
        </Link>

        <Link
          href="/bebidas/agua/ciel"
          className="bg-white p-5 rounded shadow hover:bg-cyan-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 Ciel
        </Link>

        <Link
          href="/bebidas/agua/skarch"
          className="bg-white p-5 rounded shadow hover:bg-gray-200 transition block text-lg font-semibold text-gray-800"
        >
          💧 Skarch
        </Link>

        <Link
          href="/bebidas/agua/levite"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🍋 Levité
        </Link>

        <Link
          href="/bebidas/agua/juzzi"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍊 Juzzi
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
