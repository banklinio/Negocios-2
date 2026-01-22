"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Producto = { nombre: string; precio: number; cantidad: number };

type CarritoContextType = {
  carrito: Producto[];
  agregar: (producto: { nombre: string; precio: number }) => void;
  quitar: (nombre: string) => void;
  vaciar: () => void;
};

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [carrito, setCarrito] = useState<Producto[]>([]);

  // 🟢 Leer carrito desde localStorage al iniciar
  useEffect(() => {
    const data = localStorage.getItem("carrito");
    if (data) {
      setCarrito(JSON.parse(data));
    }
  }, []);

  // 🟢 Guardar carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregar = (producto: { nombre: string; precio: number }) => {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.nombre === producto.nombre);
      if (existe) {
        return prev.map((p) =>
          p.nombre === producto.nombre
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      } else {
        return [...prev, { ...producto, cantidad: 1 }];
      }
    });
  };

  const quitar = (nombre: string) => {
    setCarrito((prev) =>
      prev
        .map((p) =>
          p.nombre === nombre
            ? { ...p, cantidad: p.cantidad - 1 }
            : p
        )
        .filter((p) => p.cantidad > 0)
    );
  };

  const vaciar = () => setCarrito([]);

  return (
    <CarritoContext.Provider value={{ carrito, agregar, quitar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  const context = useContext(CarritoContext);
  if (!context)
    throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return context;
}
