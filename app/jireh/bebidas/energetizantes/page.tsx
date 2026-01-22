"use client";

import Link from "next/link";

export default function Energizantes() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">⚡ Energizantes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/energizantes/amper"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          ⚡ Amper
        </Link>

        <Link
          href="/bebidas/energizantes/volt"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🔋 Volt
        </Link>

        <Link
          href="/bebidas/energizantes/monster"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🐂 Monster
        </Link>

        <Link
          href="/bebidas/energizantes/redbull"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🪽 Red Bull
        </Link>

        <Link
          href="/bebidas/energizantes/vive100"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          💥 Vive 100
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