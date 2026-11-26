// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
// Pages stay prerendered; only the consulta Action runs on the server, where the Migala key lives.
export default defineConfig({
  adapter: node({ mode: 'standalone' }),
  env: {
    schema: {
      MIGALA_URL: envField.string({ context: 'server', access: 'secret', url: true, optional: true }),
      MIGALA_CLAVE: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
