# Fitness Center · Gym-Pilates

App web (Next.js 15 · React 19 · TypeScript · Tailwind v4) convertida desde el diseño de Figma.

## Correr
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Deploy en Vercel
Importá el repo en Vercel (framework: Next.js, sin variables de entorno) o `npx vercel`.

## Pendiente
- Poné el logo exportado de Figma en `public/logo.png` (144×94). Mientras no esté, se muestra una réplica tipográfica.
- Datos: demo con fecha fija (mié 26 jun 2024) y persistencia en localStorage (`src/lib/store.tsx`). Para producción, reemplazar por Supabase (auth, clases, cuotas, storage de comprobantes).
- Login demo: cualquier correo válido + contraseña de 4+ caracteres.
