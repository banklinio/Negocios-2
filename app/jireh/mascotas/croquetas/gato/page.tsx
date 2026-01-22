'use client';

import Link from 'next/link';

export default function CroquetasGato() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🐱 Croquetas – Gato</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/mascotas/croquetas/gato/whiskas"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🟣 Whiskas
        </Link>

        <Link
          href="/mascotas/croquetas/gato/cat-chow"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🔵 Cat Chow
        </Link>

        <Link
          href="/mascotas/croquetas/gato/minino"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          💖 Minino
        </Link>

        <Link
          href="/mascotas/croquetas/gato/gatina"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🟡 Gatina
        </Link>
      </div>

      <div className="mt-10">
        <Link
          href="/mascotas/croquetas"
          className="text-blue-600 hover:underline"
        >
          ← Volver a Croquetas
        </Link>
      </div>
    </main>
  );
}
