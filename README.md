# Mi Club FC · Gestión de Plantilla

Misión M6 · Boss Final (Next.js App Router) — Web Development I.

## Cómo probarlo

Ejecuta npm install y arranca el proyecto con npm run dev .
En la portada  se muestran las estadísticas globales del club obtenidas desde la API propia. Desde el menú superior puedes entrar en plantilla para ver el listado de jugadores y el formulario para fichar nuevos jugadores: si lo envías vacío devuelve un error 400 y si metes nombre, dorsal y posición lo crea (201) y refresca la lista al momento. Pinchando en cualquier jugador entras a su ficha  si escribes una ruta inventada como  muestra la página not-found.tsx con estado 404 .

## Uso de IA

Usé Gemini como pareja de programación para resolver dudas  de Next.js 16 (cómo separar Server y Client , globalThis y la estructura de los Route Handlers ). A mano organicé el proyecto paso a paso, definí los datos de db.json, la lógica de jugadores.ts, . Ejemplos de prompts : "En plantilla cómo muestro los jugadores del db.json" y "POST /api/jugadores me devuelve 405 (Method Not Allowed), ¿dónde puede estar el error?". Verifiqué cada cambio probando las rutas en el navegador

## Autopsia

1. En src/app/layout.tsx saqué la barra de navegación al componente src/components/Menu.tsx con 'use client' para usar usePathname, dejando el layout raíz y las páginas como Server Components. Descarté poner 'use client' directamente en layout.tsx porque convierte la app en cliente.
2. En src/lib/jugadores.ts guardé la lista en memoria en globalThis  en lugar de modificar directamente el array importado de db.json.

link vercel: https://practica6-sable.vercel.app 
