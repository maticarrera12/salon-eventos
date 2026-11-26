# Salon landing template (Migala)

A one-page landing for an event salon whose contact form sends consultas straight into [Migala](https://github.com/maticarrera12/migala). Astro, deployed on Vercel. The live sample is Salón Alba.

## New client, step by step

1. **Create the repo** from this one (GitHub: *Use this template*), clone it and run `pnpm install`.
2. **Make it theirs**: texts, events, FAQs and WhatsApp link in `src/data/content.ts`; title and description in `src/pages/index.astro`; the name in `Header.astro`, `Hero.astro` and `Footer.astro`; palette and fonts in `src/styles/global.css`; photos in `public/img`. The form fields can be trimmed (see `AGENTS.md`).
3. **Get the key**: the salon owner creates it in Migala under **Ajustes › Landings › Nueva clave**. It is shown once: copy it then.
4. **Deploy on Vercel**: import the repo and set two environment variables (server-only, never `PUBLIC_`):
   ```sh
   MIGALA_URL=https://<migala-domain>
   MIGALA_CLAVE=mig_...
   ```
   Redeploy after setting them.
5. **Test**: send a consulta from the live form and check it in Migala › Consultas (canal Web). Delete it afterwards.

Without the variables the page works and the form shows a generic error when sent.

## Local development

```sh
cp .env.example .env   # point MIGALA_URL at a local Migala (http://localhost:3000) and use a local key
pnpm dev
```

`pnpm build` checks everything compiles. Plain `http` is only accepted for localhost; production needs `https`.

## Updating the kit

`pnpm up @migala/landing-kit` picks up new releases. Its docs are in `node_modules/@migala/landing-kit/README.md`.
