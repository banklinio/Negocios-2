"use client";

import Link from "next/link";

export default function Electrolitos() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">💧 Electrolitos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/electrolitos/powerade"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 Powerade
        </Link>

        <Link
          href="/bebidas/electrolitos/gatorade"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          ⚡ Gatorade
        </Link>

        <Link
          href="/bebidas/electrolitos/electrolit"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🌈 Electrolit
        </Link>

        <Link
          href="/bebidas/electrolitos/suerox"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🟣 Suerox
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