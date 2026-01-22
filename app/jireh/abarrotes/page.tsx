"use client";

import Link from "next/link";

export default function Abarrotes() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🛒 Abarrotes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/abarrotes/huevo"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🥚 Huevo
        </Link>

        <Link
          href="/abarrotes/aceites"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🛢️ Aceites
        </Link>

        <Link
          href="/abarrotes/azucar-sal"
          className="bg-white p-5 rounded shadow hover:bg-gray-100 transition block text-lg font-semibold text-gray-800"
        >
          🍬 Azúcar & Sal
        </Link>

        <Link
          href="/abarrotes/arroz-frijol"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🌾 Arroz & Frijol
        </Link>

        <Link
          href="/abarrotes/pastas"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍝 Pastas
        </Link>

        <Link
          href="/abarrotes/sopas"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🍜 Sopas
        </Link>

        <Link
          href="/abarrotes/enlatados"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🥫 Enlatados
        </Link>

        <Link
          href="/abarrotes/harinas"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🌾 Harinas
        </Link>

        <Link
          href="/abarrotes/cereales"
          className="bg-white p-5 rounded shadow hover:bg-yellow-200 transition block text-lg font-semibold text-gray-800"
        >
          🥣 Cereales
        </Link>

        <Link
          href="/abarrotes/condimentos"
          className="bg-white p-5 rounded shadow hover:bg-lime-100 transition block text-lg font-semibold text-gray-800"
        >
          🧂 Condimentos
        </Link>

        <Link
          href="/abarrotes/chiles"
          className="bg-white p-5 rounded shadow hover:bg-red-200 transition block text-lg font-semibold text-gray-800"
        >
          🌶️ Chiles
        </Link>

        <Link
          href="/abarrotes/aderezos"
          className="bg-white p-5 rounded shadow hover:bg-pink-200 transition block text-lg font-semibold text-gray-800"
        >
          🥫 Aderezos
        </Link>

        <Link
          href="/abarrotes/salsas"
          className="bg-white p-5 rounded shadow hover:bg-orange-200 transition block text-lg font-semibold text-gray-800"
        >
          🌶️ Salsas
        </Link>

        <Link
          href="/abarrotes/frascos"
          className="bg-white p-5 rounded shadow hover:bg-brown-100 transition block text-lg font-semibold text-gray-800"
        >
           🫙Frascos
        </Link>

        <Link
          href="/abarrotes/sobres"
          className="bg-white p-5 rounded shadow hover:bg-teal-100 transition block text-lg font-semibold text-gray-800"
        >
          📦 Sobres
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