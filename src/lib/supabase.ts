import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cliente: SupabaseClient | null | undefined;

/** Cliente de Supabase, o null si faltan las variables de entorno. */
export function getSupabase() {
  if (cliente === undefined) {
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
    cliente = url && key ? createClient(url, key, {
      auth: { persistSession: false },
      // Si la base está pausada o lenta, no se espera más de 4 s: el aviso por correo tiene que salir igual.
      global: { fetch: (r, o) => fetch(r, { ...o, signal: AbortSignal.timeout(4000) }) },
    }) : null;
    if (!cliente) console.error('Faltan SUPABASE_URL o SUPABASE_SECRET_KEY en las variables de entorno.');
  }
  return cliente;
}
