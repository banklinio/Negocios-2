"use client";

import Link from "next/link";

export default function Sobres() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥫 Sobres</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/mascotas/sobres/pedigree"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🐶 Pedigree
        </Link>

        <Link
          href="/mascotas/sobres/dog-chow"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🐾 Dog Chow
        </Link>

        <Link
          href="/mascotas/sobres/whiskas"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🐱 Whiskas
        </Link>

        <Link
          href="/mascotas/sobres/cat-chow"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🐈 Cat Chow
        </Link>
      </div>

      <div className="mt-10">
        <Link href="/mascotas" className="text-blue-600 hover:underline">
          ← Volver a Mascotas
        </Link>
      </div>
    </main>
  );
}