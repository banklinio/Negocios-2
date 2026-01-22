'use client';

type ProductCardProps = {
  sku?: string;
  nombre: string;
  precio: number;
  marca?: string;
  categoria?: string;
};

export default function ProductCard({
  nombre,
  precio,
  marca,
  categoria,
}: ProductCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold text-lg">{nombre}</h3>
      <p className="text-gray-800">${precio}</p>
      <p className="text-sm text-gray-500">{marca ?? 'Genérica'}</p>
      <p className="text-sm text-gray-500">{categoria ?? 'Sin categoría'}</p>
    </div>
  );
}
