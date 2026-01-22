"use client";

import Link from "next/link";

export default function Salchichoneria() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥩 Salchichonería</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/salchichoneria/jamon"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🥩 Jamón
        </Link>

        <Link
          href="/salchichoneria/salchichas"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🌭 Salchichas
        </Link>

        <Link
          href="/salchichoneria/quesos"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🧀 Quesos
        </Link>

        <Link
          href="/salchichoneria/mortadela"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🍖 Mortadela
        </Link>

        <Link
          href="/salchichoneria/chorizo"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🌶️ Chorizo
        </Link>

        <Link
          href="/salchichoneria/tocino"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🥓 Tocino
        </Link>

        <Link
          href="/salchichoneria/longaniza"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🌭 Longaniza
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