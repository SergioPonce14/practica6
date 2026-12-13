import Link from 'next/link';
import { getListaJugadores } from '@/lib/jugadores';


export default function PlantillaPage() {
    const jugadores = getListaJugadores();
    return (
        <div>   
            <h1 className="text-2xl font-bold mb-4">Plantilla ({jugadores.length})</h1>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {jugadores.map((jugador) => (
                    <li key={jugador.id} className="bg-white p-4 rounded shadow">
                        <Link href={`/plantilla/${jugador.slug}`}>
                            {jugador.nombre} ({jugador.posicion})
                        </Link>
                    </li>
                ))}
            </ul>       
        </div>
    )  
}