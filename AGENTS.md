## Migala integration (read before touching the contact form)

This landing is a template for salon landings that send their consultas straight into Migala through `@migala/landing-kit` (npm). The integration is done and tested; when adapting the landing to a new client, change content and design, not the integration.

- `src/actions/index.ts`: the `consulta` Astro Action. It runs on the server and reads `MIGALA_URL` / `MIGALA_CLAVE` with `getSecret` from `astro:env/server`, building the kit's handler on the first request. Keep it that way: the key must never reach the browser, never use `PUBLIC_*` or `import.meta.env` for it, and never call the Migala API from client code.
- `src/components/ConsultaForm.astro`: the form. Field `name`s are the kit's contract (`nombre`, `telefono`, `email`, `tipo`, `fechaTentativa`, `adultos`, `ninos`, `mensaje`) plus the honeypot `sitio_web`, which must stay hidden and empty. Fields can be removed (only `nombre` and one of `telefono`/`email` are required) or restyled freely. The client script validates with `@migala/landing-kit/cliente` and shows the per-field errors Migala sends back; keep the `data-error` outputs for the fields you keep.
- `astro.config.mjs`: `@astrojs/vercel` adapter (pages stay prerendered; only the action is a function) and the `env.schema` for the two secrets. Do not remove either.
- `pnpm-workspace.yaml`: `minimumReleaseAgeExclude` for `@migala/landing-kit`, so a fresh kit release installs (pnpm 11 blocks new releases by default; Vercel too).
- The kit's own docs: `node_modules/@migala/landing-kit/README.md` (API, result shape, HTTP contract). Read it before changing how the form sends.
- Client-specific data lives in `src/data/content.ts` (texts, events, FAQs, WhatsApp link), `src/pages/index.astro` (title/description), `src/components/Header.astro`, `Hero.astro`, `Footer.astro` (name), `src/styles/global.css` (palette/fonts) and `public/img`.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
