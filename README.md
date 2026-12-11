# qr-tools

```
apps/
  web/   Sitio (Astro + React). Cada archivo de src/pages = una URL.
  api/   Reservado para el backend (ver apps/api/README.md)
```

## apps/web/src
- `pages/`       una página por herramienta (SEO propio). Para una nueva: copia una página.
- `components/`  interfaz (React para lo interactivo, .astro para lo estático)
- `lib/`         lógica sin interfaz: `qr/` (payload, render), `download.ts`, `api/client.ts`
- `layouts/`     estructura común (head, SEO, footer)
- `data/`        textos reutilizables (FAQ)
- `styles/`      CSS global

## Comandos (dentro de apps/web, requiere Node 20+)
```
npm install
npm run dev       # desarrollo en http://localhost:4321
npm run build     # genera la carpeta dist/ lista para subir
```
Publicar: Cloudflare Pages -> directorio de salida `dist`, comando `npm run build`, raíz `apps/web`.

## Pendiente al tener dominio
Añadir `site: 'https://tudominio.com'` en astro.config.mjs y el plugin `@astrojs/sitemap`.
