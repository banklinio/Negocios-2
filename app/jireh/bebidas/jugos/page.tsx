"use client";

import Link from "next/link";

export default function Jugos() {
  return (
    <main className="min-h-screen p-6 bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-10">🥤 Jugos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mx-auto">
        <Link
          href="/bebidas/jugos/boing"
          className="bg-white p-5 rounded shadow hover:bg-green-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Boing
        </Link>

        <Link
          href="/bebidas/jugos/jumex"
          className="bg-white p-5 rounded shadow hover:bg-blue-100 transition block text-lg font-semibold text-gray-800"
        >
          🥭 Jumex
        </Link>

        <Link
          href="/bebidas/jugos/del-valle"
          className="bg-white p-5 rounded shadow hover:bg-red-100 transition block text-lg font-semibold text-gray-800"
        >
          🍎 Del Valle
        </Link>

        <Link
          href="/bebidas/jugos/ades"
          className="bg-white p-5 rounded shadow hover:bg-yellow-100 transition block text-lg font-semibold text-gray-800"
        >
          🌱 Ades
        </Link>

        <Link
          href="/bebidas/jugos/bonafina"
          className="bg-white p-5 rounded shadow hover:bg-teal-100 transition block text-lg font-semibold text-gray-800"
        >
          💧 Bonafina
        </Link>

        <Link
          href="/bebidas/jugos/arizona"
          className="bg-white p-5 rounded shadow hover:bg-purple-100 transition block text-lg font-semibold text-gray-800"
        >
          🥤 Arizona
        </Link>

        <Link
          href="/bebidas/jugos/clamato"
          className="bg-white p-5 rounded shadow hover:bg-orange-100 transition block text-lg font-semibold text-gray-800"
        >
          🍅 Clamato
        </Link>

        <Link
          href="/bebidas/jugos/frutsi"
          className="bg-white p-5 rounded shadow hover:bg-pink-100 transition block text-lg font-semibold text-gray-800"
        >
          🍓 Frutsi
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