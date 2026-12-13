'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Menu() {
  const ruta = usePathname();

  function clase(href: string) {
    if (ruta === href) {
      return 'underline decoration-red-500 decoration-2';
    }
    return 'hover:underline';
  }

  return (
    <nav className="flex gap-6 bg-blue-900 p-4 text-white">
      <Link href="/" className={clase('/')}>Inicio</Link>
      <Link href="/plantilla" className={clase('/plantilla')}>Plantilla</Link>
    </nav>
  );
}