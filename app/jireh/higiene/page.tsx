"use client";

import Link from "next/link";

export default function Higiene() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🧼 Higiene</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/higiene/papel"
          className="bg-white p-5 rounded shadow hover:bg-gray-100 transition block text-lg font-semibold text-gray-800"
        >
          🧻 Papel
        </Link>

        <Link
          href="/higiene/jabon"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🧼 Jabón
        </Link>

        <Link
          href="/higiene/shampoo"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🧴 Shampoo
        </Link>

        <Link
          href="/higiene/dental"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🦷 Dental
        </Link>

        <Link
          href="/higiene/bebe"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          👶 Bebé
        </Link>

        <Link
          href="/higiene/femenino"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🩸 Femenino
        </Link>

        <Link
          href="/higiene/masculino"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          👨 Masculino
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