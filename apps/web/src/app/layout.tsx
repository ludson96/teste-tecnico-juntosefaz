import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/auth-context';
import { CartProvider } from '@/contexts/cart-context';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { RenderNoticeModal } from '@/components/render-notice-modal';

export const metadata: Metadata = {
  title: 'DigitalHub — E-commerce de Produtos Digitais',
  description: 'Adquira e acesse e-books, cursos, templates e recursos digitais com entrega imediata.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="font-sans min-h-screen flex flex-col">
        <AuthProvider>
          <CartProvider>
            <RenderNoticeModal />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
