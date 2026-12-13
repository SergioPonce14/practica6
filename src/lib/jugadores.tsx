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
function getJugadores(): Jugador[] {
    return db.jugadores;
}
export function getListaJugadores() {
    return getJugadores().map((jugador) => ({
        id: jugador.id,
        slug: jugador.slug,
        nombre: jugador.nombre,
        dorsal: jugador.dorsal,
        posicion: jugador.posicion,
        goles: jugador.goles,
        partidos: jugador.partidos,
    }));
}

export function getJugador(slug: string): Jugador | undefined {
    return getJugadores().find((jugador) => jugador.slug === slug);
}