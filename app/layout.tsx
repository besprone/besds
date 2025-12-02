import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Besprone Design System',
  description: 'Sistema de diseño para Besprone Book',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

