import ProductCard from '@/app/components/ProductCard';

export default function Page() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ProductCard
        nombre="Cerveza Corona"
        precio={18}
        marca="Corona"
        categoria="Bebidas"
      />
    </div>
  );
}
