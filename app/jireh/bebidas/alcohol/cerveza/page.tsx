"use client";

import Link from "next/link";

export default function Cervezas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍺 Cervezas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/cervezas/corona"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Corona
        </Link>

        <Link
          href="/bebidas/cervezas/victoria"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Victoria
        </Link>

        <Link
          href="/bebidas/cervezas/modelo"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Modelo
        </Link>

        <Link
          href="/bebidas/cervezas/heineken"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Heineken
        </Link>

        <Link
          href="/bebidas/cervezas/tecate"
          className="bg-white p-5 rounded shadow hover:bg-gray-200 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Tecate
        </Link>

        <Link
          href="/bebidas/cervezas/indio"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Indio
        </Link>

        <Link
          href="/bebidas/cervezas/dos-equis"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Dos Equis XX
        </Link>

        <Link
          href="/bebidas/cervezas/carta-blanca"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Carta Blanca
        </Link>

        <Link
          href="/bebidas/cervezas/miller"
          className="bg-white p-5 rounded shadow hover:bg-amber-100 transition block text-lg font-semibold text-gray-800"
        >
          🍺 Miller
        </Link>

        <Link
          href="/bebidas/cervezas/sol"
          className="bg-white p-5 rounded shadow hover:bg-yellow-200 transition block text-lg font-semibold text-gray-800"
        >
          ☀️ Sol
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