"use client";
import Link from "next/link";

export default function Bimbo() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">🍞 Bimbo</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        <LinkButton href="/pan/bimbo/blanco" texto="🍞 Blanco" />
        <LinkButton href="/pan/bimbo/dulce" texto="🍩 Dulce" />
        <LinkButton href="/pan/bimbo/seco" texto="🥖 Seco" />
      </div>

      <div className="mt-8">
        <Link href="/pan" className="text-blue-600 underline">
          ⬅ Volver a Pan y Galletas
        </Link>
      </div>
    </main>
  );
}

function LinkButton({ href, texto }: { href: string; texto: string }) {
  return (
    <Link href={href}>
      <div className="bg-white p-4 text-center rounded shadow cursor-pointer hover:bg-yellow-100 transition">
        <span className="text-lg font-semibold">{texto}</span>
      </div>
    </Link>
  );
}
