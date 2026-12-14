import Link from 'next/link';
import FormularioJugador from '@/components/FormularioJugador';
import type { Jugador } from '@/lib/jugadores';

export const dynamic = 'force-dynamic';

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

export default async function PlantillaPage() {
  const res = await fetch(`${baseUrl}/api/jugadores`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('No se pudo cargar la plantilla');
  }

  const jugadores: Jugador[] = await res.json();

  return (
    <div className="space-y-6">
      <FormularioJugador />

      <div>
        <h1 className="mb-4 text-2xl font-bold">
          Plantilla ({jugadores.length})
        </h1>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {jugadores.map((jugador) => (
            <li key={jugador.id} className="rounded bg-white p-4 shadow">
              <Link href={`/plantilla/${jugador.slug}`}>
                #{jugador.dorsal} · {jugador.nombre} ({jugador.posicion})
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}