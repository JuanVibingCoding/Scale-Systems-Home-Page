import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cliente: SupabaseClient | null | undefined;

/** Cliente de Supabase, o null si faltan las variables de entorno. */
export function getSupabase() {
  if (cliente === undefined) {
    const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
    cliente = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
    if (!cliente) console.error('Faltan SUPABASE_URL o SUPABASE_SECRET_KEY en las variables de entorno.');
  }
  return cliente;
}
