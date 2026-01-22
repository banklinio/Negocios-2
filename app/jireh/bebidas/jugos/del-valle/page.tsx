"use client";

import Link from "next/link";

export default function DelValle() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🍊 Del Valle</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/jugos/del-valle/jugos"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🍏 Jugos
        </Link>

        <Link
          href="/bebidas/jugos/del-valle/nectares"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🧃 Néctares
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/bebidas/jugos" className="text-blue-600 hover:underline">
          ← Regresar a Jugos
        </Link>
      </div>
    </main>
  );
}