import { defineAction } from 'astro:actions';
import { getSecret } from 'astro:env/server';
import { crearManejadorConsulta, MENSAJES_ENVIO, type ResultadoConsulta } from '@migala/landing-kit';

// Built on the first request, not at import: a missing or malformed key fails the request, never the build.
let manejar: ((formData: FormData) => Promise<ResultadoConsulta>) | undefined;

export const server = {
  consulta: defineAction({
    accept: 'form',
    handler: async (formData): Promise<ResultadoConsulta> => {
      try {
        manejar ??= crearManejadorConsulta({
          baseUrl: getSecret('MIGALA_URL') ?? '',
          clave: getSecret('MIGALA_CLAVE') ?? '',
        });
      } catch {
        console.error('consulta: MIGALA_URL / MIGALA_CLAVE missing or malformed');
        return { ok: false, error: 'error', mensaje: MENSAJES_ENVIO.error };
      }
      return manejar(formData);
    },
  }),
};
