import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Al comprar el dominio: añade  site: 'https://tudominio.com'  (activa el canonical)
export default defineConfig({ integrations: [react()] });
