import { beforeEach, describe, expect, it } from 'vitest';
import {
  anadirJugador,
  getJugador,
  getListaJugadores,
  resetJugadores,
} from './jugadores';

describe('jugadores', () => {
  beforeEach(() => {
    resetJugadores();
  });

  it('encuentra un jugador existente por su slug', () => {
    const primero = getListaJugadores()[0];
    expect(getJugador(primero.slug)).toEqual(primero);
  });

  it('devuelve undefined si el slug no existe', () => {
    expect(getJugador('no-existe')).toBeUndefined();
  });

  it('añade un jugador limpiando espacios y con goles/partidos a 0', () => {
    const nuevo = anadirJugador({
      nombre: '  Lamine Yamal  ',
      dorsal: 19,
      posicion: ' Delantero ',
    });

    expect(nuevo.slug).toBe('lamine-yamal');
    expect(nuevo.goles).toBe(0);
    expect(nuevo.partidos).toBe(0);
    expect(getJugador('lamine-yamal')).toEqual(nuevo);
  });
});