# Iglesia Comunidad de Esperanza — sitio web

Next.js (App Router) · TypeScript estricto · Tailwind CSS v4 · Framer Motion · React Hook Form + Zod · next-themes · Lucide

## Cómo ejecutarlo
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Dónde cambiar cosas
- Fotos del carrusel: copia la imagen a `public/images/` y agrégala en `src/lib/content.ts` (`photos`).
- Foto de fondo del scroll: `public/images/fondo-santuario.jpg` (se usa en `src/components/stage-background.tsx`).
- Logo: `public/brand/` (versiones clara y oscura, SVG vectorial).
- Ministerios e hitos de historia: `src/lib/content.ts`. Historia completa: `src/app/historia/page.tsx`.
- Dirección, pastores y enlaces: `src/lib/site.ts`.

## Base de datos (Supabase)
Proyecto `comunidad-de-esperanza`. La tabla `contact_messages` recibe los mensajes del formulario de contacto.
Con la seguridad por filas (RLS) el sitio público solo puede **insertar**; los mensajes se leen en el panel de Supabase (Table Editor).

## Variables de entorno (`.env.example`)
- `NEXT_PUBLIC_SITE_URL`: dominio final (SEO, sitemap, Open Graph).
- `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`: conexión a Supabase. Sin ellas el formulario responde que aún no está conectado.
