import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Jugador no encontrado</h2>
      <p className="text-slate-600">Ese jugador no forma parte de la plantilla.</p>
      <Link href="/plantilla" className="inline-block text-blue-700 hover:underline">
        Volver a la plantilla
      </Link>
    </div>
  );
}