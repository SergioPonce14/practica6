import Menu from '@/components/Enlace';
import './globals.css';

export const metadata = {
  title: 'Mi Club FC',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Menu />
        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}