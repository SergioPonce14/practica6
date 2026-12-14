'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-red-600">Algo ha fallado</h2>
      <p className="text-slate-600">{error.message}</p>
      <button
        onClick={reset}
        className="rounded bg-blue-900 px-4 py-2 text-white"
      >
        Reintentar
      </button>
    </div>
  );
}