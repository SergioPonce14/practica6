import { NextResponse } from 'next/server';
import { getJugador } from '@/lib/jugadores';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const jugador = getJugador(slug);

  if (!jugador) {
    return NextResponse.json(
      { error: 'Jugador no encontrado' },
      { status: 404 }
    );
  }

  return NextResponse.json(jugador);
}