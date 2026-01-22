"use client";
import Link from "next/link";

export default function Pan() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">🍞 Pan y Galletas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        <LinkButton href="/pan/bimbo" texto="🍞 Bimbo" />
        <LinkButton href="/pan/marinela" texto="🍪 Marinela" />
        <LinkButton href="/pan/tia-rosa" texto="🥐 Tía Rosa" />
        <LinkButton href="/pan/wonder" texto="🍞 Wonder" />
        <LinkButton href="/pan/lara" texto="🥯 Lara" />
        <LinkButton href="/pan/gamesa" texto="🍪 Gamesa" />
      </div>

      <div className="mt-8">
      <Link href="/" className="text-blue-600 hover:underline mt-4 block text-center">
  ← Volver al menú principal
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
