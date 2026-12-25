import 'expo-sqlite/localStorage/install'
import { randomUUID } from 'expo-crypto'
import type { SupabaseClientOptions } from '@supabase/supabase-js'

/* La versión móvil de web/src/shared/entorno.ts. El teléfono no trae localStorage ni crypto como el navegador: aquí se ponen. */
const global = globalThis as unknown as { crypto?: { randomUUID?: () => string }; sessionStorage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> }
global.crypto ??= {}
global.crypto.randomUUID ??= randomUUID
if (!global.sessionStorage) {
  const guardado = new Map<string, string>()
  global.sessionStorage = { getItem: k => guardado.get(k) ?? null, setItem: (k, v) => { guardado.set(k, v) }, removeItem: k => { guardado.delete(k) } }
}

export const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? ''
export const clave = process.env.EXPO_PUBLIC_SUPABASE_KEY ?? ''
export const dominio = process.env.EXPO_PUBLIC_DOMINIO_USUARIOS ?? ''
/* La sesión se guarda en el teléfono: no hay que entrar cada vez. */
export const opciones: SupabaseClientOptions<'public'> = { auth: { storage: localStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } }
