"use client";

import Link from "next/link";

export default function Barcel() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🔴 Barcel</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/botanas/barcel/papas"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🥔 Papas
        </Link>

        <Link
          href="/botanas/barcel/takis-y-runners"
          className="bg-white p-5 rounded shadow hover:bg-red-200 transition block text-lg font-semibold text-gray-800"
        >
          🌶 Takis y Runners
        </Link>

        <Link
          href="/botanas/barcel/big-mix"
          className="bg-white p-5 rounded shadow hover:bg-red-300 transition block text-lg font-semibold text-gray-800"
        >
          🥡 Big Mix
        </Link>

        <Link
          href="/botanas/barcel/cacahuates"
          className="bg-white p-5 rounded shadow hover:bg-red-400 transition block text-lg font-semibold text-gray-800"
        >
          🥜 Cacahuates
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/botanas" className="text-blue-600 hover:underline">
          ← Volver a Botanas
        </Link>
      </div>
    </main>
  );
}