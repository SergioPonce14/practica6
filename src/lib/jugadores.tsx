import db from '@/data/db.json';

export interface Jugador {
  id: number;
  slug: string;
  nombre: string;
  dorsal: number;
  posicion: string;
  goles: number;
  partidos: number;
}

const globalStore = globalThis as typeof globalThis & {
  jugadores?: Jugador[];
};

function getJugadores(): Jugador[] {
  if (!globalStore.jugadores) {
    globalStore.jugadores = [...db.jugadores];
  }
  return globalStore.jugadores;
}

export function getListaJugadores(): Jugador[] {
  return [...getJugadores()];
}

export function getJugador(slug: string): Jugador | undefined {
  return getJugadores().find((jugador) => jugador.slug === slug);
}

export function anadirJugador(datos: {
  nombre: string;
  dorsal: number;
  posicion: string;
  goles?: number;
  partidos?: number;
}): Jugador {
  const listaJugadores = getJugadores();
  const nuevoJugador: Jugador = {
    id: listaJugadores.length + 1,
    slug: datos.nombre.trim().toLowerCase().replace(/\s+/g, '-'),
    nombre: datos.nombre.trim(),
    dorsal: Number(datos.dorsal),
    posicion: datos.posicion.trim(),
    goles: datos.goles ?? 0,
    partidos: datos.partidos ?? 0,
  };
  listaJugadores.push(nuevoJugador);
  return nuevoJugador;
}

export function resetJugadores() {
  globalStore.jugadores = undefined;
}