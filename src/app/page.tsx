import Link from 'next/link';
import type { Jugador } from '@/lib/jugadores';

export const dynamic = 'force-dynamic';

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

export default async function InicioPage() {
  const res = await fetch(`${baseUrl}/api/jugadores`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('No se pudieron cargar los datos del club');
  }

  const jugadores: Jugador[] = await res.json();
  const totalGoles = jugadores.reduce((acc, j) => acc + j.goles, 0);
  const totalPartidos = jugadores.reduce((acc, j) => acc + j.partidos, 0);

  return (
    <section className="space-y-8">
      <div className="rounded-lg bg-blue-900 p-8 text-white">
        <h1 className="text-3xl font-bold">Mi Club FC</h1>
        <p className="mt-2 text-blue-100">
          Panel de gestión de plantilla y estadísticas de la temporada 2026/27.
        </p>
        <Link
          href="/plantilla"
          className="mt-4 inline-block rounded bg-white px-4 py-2 font-semibold text-blue-900 hover:bg-blue-50"
        >
          Ver plantilla completa
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded border p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-blue-900">{jugadores.length}</p>
          <p className="text-sm text-slate-600">Jugadores en plantilla</p>
        </div>
        <div className="rounded border p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-blue-900">{totalGoles}</p>
          <p className="text-sm text-slate-600">Goles totales</p>
        </div>
        <div className="rounded border p-4 text-center shadow-sm">
          <p className="text-3xl font-bold text-blue-900">{totalPartidos}</p>
          <p className="text-sm text-slate-600">Partidos acumulados</p>
        </div>
      </div>
    </section>
  );
}