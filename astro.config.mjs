// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';

// https://astro.build/config
// Pages stay prerendered; only the consulta Action runs on the server, where the Migala key lives.
export default defineConfig({
  adapter: vercel(),
  env: {
    schema: {
      MIGALA_URL: envField.string({ context: 'server', access: 'secret', url: true, optional: true }),
      MIGALA_CLAVE: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
