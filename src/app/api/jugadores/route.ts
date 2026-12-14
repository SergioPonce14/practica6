import { NextResponse } from 'next/server';
import { anadirJugador, getListaJugadores } from '@/lib/jugadores';

export async function GET() {
  return NextResponse.json(getListaJugadores());
}

export async function POST(request: Request) {
  const body = await request.json();
  const dorsal = Number(body.dorsal);

  if (!body.nombre || !body.posicion || isNaN(dorsal)) {
    return NextResponse.json(
      { error: 'Nombre, posición y dorsal son obligatorios' },
      { status: 400 }
    );
  }

  const nuevo = anadirJugador({
    nombre: body.nombre,
    dorsal,
    posicion: body.posicion,
    goles: body.goles,
    partidos: body.partidos,
  });

  return NextResponse.json(nuevo, { status: 201 });
}