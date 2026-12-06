# Mi Reino

Next.js: inscripción, calendario por prioridad, equipos de batalla y panel admin. Español e inglés.

## Personalizar para tu reino
Edita `lib/config.ts` y cambia el nombre ("Reino 0000" -> el tuyo).
Textos e idiomas: `lib/i18n.ts` (para añadir un idioma, copia el bloque `en`, tradúcelo y añádelo a `LANGS` y `dicts`).
Colores: variables al inicio de `app/globals.css`.

## Probar en local (sin configurar nada)
    npm install
    npm run dev

Abre http://localhost:3000. No hace falta .env:
- Los datos se guardan en `.data/db.json` y se crean 3 turnos de ejemplo.
- Contraseña de /admin en local: `admin`.

## Prioridad
Orden: recursos (mayor primero) y, en empate, orden de inscripción.
En /admin, "Asignar por prioridad" reparte respetando turno preferido y cupo.
Los recursos los declara el jugador: el admin puede corregirlos antes de asignar.

## Producción en Vercel
Vercel no permite escribir archivos, así que necesita Redis:
1. Sube el repo a GitHub e impórtalo en vercel.com.
2. Storage / Marketplace -> Upstash Redis -> conectar (crea las variables solas).
3. Settings -> Environment Variables -> ADMIN_PASSWORD (obligatoria en producción).
4. Deploy.
