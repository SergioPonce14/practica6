import { notFound } from 'next/navigation';
import type { Jugador } from '@/lib/jugadores';

export const dynamic = 'force-dynamic';

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

export default async function JugadorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await fetch(`${baseUrl}/api/jugadores/${slug}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('No se pudo cargar el jugador');
  }

  const jugador: Jugador = await res.json();

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">
        #{jugador.dorsal} · {jugador.nombre}
      </h1>
      <p>Posición: {jugador.posicion}</p>
      <p>
        Partidos: {jugador.partidos} · Goles: {jugador.goles}
      </p>
    </div>
  );
}