"use client";

import Link from "next/link";

export default function Dulces() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍭 Dulces</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/dulces/ricolino"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍬 Ricolino
        </Link>

        <Link
          href="/dulces/chocolates"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍫 Chocolates
        </Link>

        <Link
          href="/dulces/gomitas"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🫙 Gomitas
        </Link>

        <Link
          href="/dulces/paletas"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🍭 Paletas
        </Link>

        <Link
          href="/dulces/chicles"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🍬 Chicles
        </Link>

        <Link
          href="/dulces/tradicionales"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🎉 Tradicionales
        </Link>

        <Link
          href="/dulces/malvaviscos"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          ☁️ Malvaviscos
        </Link>

        <Link
          href="/dulces/granel"
          className="bg-white p-5 rounded shadow hover:bg-teal-100 transition block text-lg font-semibold text-gray-800"
        >
          📦 A granel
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