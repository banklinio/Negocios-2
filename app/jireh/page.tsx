'use client';
import Link from 'next/link';
import SearchBar from '../components/SearchBar';

export default function JirehHome() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      {/* 🔎 Barra de búsqueda */}
      <div className="w-full max-w-md mb-8">
        <SearchBar />
      </div>

      {/* Título */}
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-900 drop-shadow-md">
        Abarrotes Jireh 41:10 🛒
      </h1>

      {/* Categorías */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        <LinkButton href="/jireh/bebidas" texto="🥂 Bebidas" />
        <LinkButton href="/jireh/refrescos" texto="🥤 Refrescos" />
        <LinkButton href="/jireh/botanas" texto="🍟 Botanas" />
        <LinkButton href="/jireh/pan" texto="🍞 Pan y Galletas" />
        <LinkButton href="/jireh/lacteos" texto="🥛 Lácteos" />
        <LinkButton href="/jireh/salchichoneria" texto="🥩 Salchichonería" />
        <LinkButton href="/jireh/abarrotes" texto="🛍️ Abarrotes" />
        <LinkButton href="/jireh/dulces" texto="🍬 Dulces" />
        <LinkButton href="/jireh/desechables" texto="🥤 Desechables" />
        <LinkButton href="/jireh/mascotas" texto="🐶 Mascotas" />
        <LinkButton href="/jireh/detergentes" texto="🧴 Detergentes" />
        <LinkButton href="/jireh/higiene" texto="🧼 Higiene" />
      </div>
    </main>
  );
}

function LinkButton({ href, texto }: { href: string; texto: string }) {
  return (
    <Link href={href}>
      <div className="bg-white p-4 text-center rounded shadow cursor-pointer hover:bg-blue-100 transition">
        <span className="text-lg font-semibold text-gray-800">{texto}</span>
      </div>
    </Link>
  );
}
