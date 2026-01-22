'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">
          ¿Qué necesitas hoy?
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LA VID */}
          <BrandCard
            href="/lavid"
            icon="🍇"
            title="LA VID"
            subtitle="Frutas y Verduras"
            accent="hover:bg-green-100 border-green-300"
          />
          {/* JIREH */}+
          <BrandCard
            href="/jireh"
            icon="🛒"
            title="JIREH 41:10"
            subtitle="Abarrotes y Cremería"
            accent="hover:bg-blue-100 border-blue-300"
          />
        </div>
      </div>
    </main>
  );
}

function BrandCard({
  href,
  icon,
  title,
  subtitle,
  accent,
}: {
  href: string;
  icon: string;
  title: string;
  subtitle: string;
  accent: string;
}) {
  return (
    <Link href={href} className="w-full">
      <div
        className={`bg-white border-2 ${accent} rounded-2xl shadow-lg p-10
        flex flex-col items-center justify-center text-center
        cursor-pointer transition transform hover:scale-105`}
      >
        <div className="text-6xl mb-6">{icon}</div>

        <div className="text-3xl font-extrabold tracking-wide text-gray-900 mb-2">
          {title}
        </div>

        <div className="text-lg font-medium text-gray-700">{subtitle}</div>
      </div>
    </Link>
  );
}
