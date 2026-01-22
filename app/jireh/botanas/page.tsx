"use client";

import Link from "next/link";

export default function Botanas() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍿 Botanas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/botanas/sabritas"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🥔 Sabritas
        </Link>

        <Link
          href="/botanas/barcel"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🌶️ Barcel
        </Link>

        <Link
          href="/botanas/paps"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🥡 Pap’s
        </Link>

        <Link
          href="/botanas/sol"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          ☀️ Sol
        </Link>

        <Link
          href="/botanas/granel"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🍿 Granel
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Volver al Menú Principal
        </Link>
      </div>
    </main>
  );
}