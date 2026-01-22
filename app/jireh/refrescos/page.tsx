'use client';
import Link from 'next/link';

export default function Refrescos() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gradient-to-b from-green-50 to-green-200 p-6">
      <h1 className="text-4xl font-bold mt-4 mb-8 text-center text-green-800">
        🥤 Refrescos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        <LinkButton href="/jireh/refrescos/coca" texto="🥤 Coca Cola" />
        <LinkButton href="/jireh/refrescos/pepsi" texto="🥤 Pepsi" />
        <LinkButton href="/jireh/refrescos/jarritos" texto="🥤 Jarritos" />
        <LinkButton href="/jireh/refrescos/penafiel" texto="🥤 Peñafiel" />
        <LinkButton
          href="/jireh/refrescos/sangria"
          texto="🍷 Sangría Señorial"
        />
      </div>

      {/* Volver a Jireh */}
      <div className="mt-10">
        <Link href="/jireh" className="text-blue-700 underline hover:text-blue-900">
          ⬅ Volver a JIREH
        </Link>
      </div>
    </main>
  );
}

function LinkButton({ href, texto }: { href: string; texto: string }) {
  return (
    <Link href={href}>
      <div className="bg-white p-4 text-center rounded-xl shadow-md cursor-pointer hover:bg-green-100 transition">
        <span className="text-lg font-semibold">{texto}</span>
      </div>
    </Link>
  );
}