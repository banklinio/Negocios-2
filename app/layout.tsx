import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { CarritoProvider } from './context/CarritoContext';
import CartButton from './components/CartButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Abarrotes Jireh',
  description: 'Tu tienda en línea',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <CarritoProvider>
          {children}
          <CartButton />
        </CarritoProvider>
      </body>
    </html>
  );
}
