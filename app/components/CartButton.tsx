"use client";
import { useCarrito } from "@/app/context/CarritoContext";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CartButton() {
  const { carrito } = useCarrito();

  // Cantidad total de piezas
  const cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  // Total en $
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  return (
    <Link href="/carrito">
      <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:bg-green-700 transition">
        <ShoppingCart size={20} />
        <span>{cantidad}</span>
        <span>${total}</span>
      </div>
    </Link>
  );
}