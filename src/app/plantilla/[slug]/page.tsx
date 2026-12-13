import { notFound } from 'next/navigation';
import { getJugador } from '@/lib/jugadores';

export default async function JugadorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jugador = getJugador(slug);

  if (!jugador) {
    notFound();
  }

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