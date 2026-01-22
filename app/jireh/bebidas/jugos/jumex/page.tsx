"use client";

import Link from "next/link";

export default function Jumex() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍑 Jumex</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/jugos/jumex/cuarto"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍑 1/4
        </Link>

        <Link
          href="/bebidas/jugos/jumex/medio"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🍑 1/2
        </Link>

        <Link
          href="/bebidas/jugos/jumex/litro"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🍑 1 L
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/bebidas/jugos" className="text-blue-600 hover:underline">
          ← Volver a Jugos
        </Link>
      </div>
    </main>
  );
}