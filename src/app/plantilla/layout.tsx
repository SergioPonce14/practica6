import Link from 'next/link';

export default function PlantillaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between border-b pb-4">
        <div>
          <h2 className="text-xl font-bold text-blue-900">Vestuario del Club</h2>
          <p className="text-sm text-slate-600">Temporada 2026/27</p>
        </div>
        <Link href="/plantilla" className="text-sm text-blue-700 hover:underline">
          Ver todos
        </Link>
      </header>
      {children}
    </section>
  );
}