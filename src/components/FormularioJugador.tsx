'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FormularioJugador() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [dorsal, setDorsal] = useState('');
  const [posicion, setPosicion] = useState('Delantero');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/jugadores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre,
        dorsal: Number(dorsal),
        posicion,
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? 'Error al añadir jugador');
      return;
    }

    setNombre('');
    setDorsal('');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded border p-4">
      <h2 className="font-bold">Fichar jugador</h2>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="rounded border p-2"
        />
        <input
          type="number"
          placeholder="Dorsal"
          value={dorsal}
          onChange={(e) => setDorsal(e.target.value)}
          className="w-24 rounded border p-2"
        />
        <select
          value={posicion}
          onChange={(e) => setPosicion(e.target.value)}
          className="rounded border p-2"
        >
          <option value="Portero">Portero</option>
          <option value="Defensa">Defensa</option>
          <option value="Centrocampista">Centrocampista</option>
          <option value="Delantero">Delantero</option>
        </select>
        <button
          type="submit"
          className="rounded bg-blue-900 px-4 py-2 text-white"
        >
          Añadir
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}